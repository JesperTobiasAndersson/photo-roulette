-- MemeMatch: close four small loopholes found in review of the previous change.
-- None of them reach outside a room; they stop a player in the room from bending the rules.

-- 1. The "swap used" mark can only be set by the swap itself and cleared by "play again"
--    (both run as the database owner), never by a player's own update.
create or replace function public.players_keep_swap_used()
returns trigger
language plpgsql
as $$
begin
  if new.swap_used is distinct from old.swap_used and current_user in ('authenticated', 'anon') then
    raise exception 'swap_used cannot be changed directly' using errcode = '42501';
  end if;
  return new;
end;
$$;
drop trigger if exists players_keep_swap_used on public.players;
create trigger players_keep_swap_used before update of swap_used on public.players
for each row execute function public.players_keep_swap_used();

-- 2. A vote must be for a photo (or caption) in the same round, and only such votes can
--    earn the guess bonus.
create or replace function public.memematch_submission_round(p_submission uuid) returns uuid
language sql stable security definer set search_path = '' as $$
  select round_id from public.submissions where id = p_submission;
$$;
revoke execute on function public.memematch_submission_round(uuid) from public, anon;
grant execute on function public.memematch_submission_round(uuid) to authenticated;

drop policy if exists "vote as self" on public.votes;
create policy "vote as self" on public.votes for insert to authenticated
  with check (public.memematch_is_my_player(voter_player_id)
    and public.memematch_submission_owner(submission_id) <> voter_player_id
    and public.memematch_submission_round(submission_id) = round_id
    and public.memematch_played_in_round(round_id, voter_player_id)
    and public.memematch_round_status(round_id) = 'voting'
    and public.memematch_is_member(public.memematch_round_room(round_id)));

drop policy if exists "change own vote" on public.votes;
create policy "change own vote" on public.votes for update to authenticated
  using (public.memematch_is_my_player(voter_player_id) and public.memematch_round_status(round_id) = 'voting')
  with check (public.memematch_is_my_player(voter_player_id)
    and public.memematch_submission_owner(submission_id) <> voter_player_id
    and public.memematch_submission_round(submission_id) = round_id
    and public.memematch_round_status(round_id) = 'voting');

create or replace function public.finalize_round(p_round_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_round public.rounds%rowtype;
  v_max integer;
  v_points integer;
begin
  select * into v_round from public.rounds where id = p_round_id for update;
  if not found then return; end if;
  if not public.memematch_is_member(v_round.room_id) then
    raise exception 'NOT_A_MEMBER' using errcode = '42501';
  end if;
  if v_round.scored then return; end if;

  v_points := case when v_round.round_number >= 5 then 2 else 1 end;

  select max(c) into v_max from (
    select count(*) as c
      from public.votes v join public.submissions s on s.id = v.submission_id and s.round_id = p_round_id
     where v.round_id = p_round_id group by v.submission_id
  ) counts;

  if coalesce(v_max, 0) > 0 then
    insert into public.room_scores (room_id, player_id, points)
    select v_round.room_id, s.player_id, v_points
    from public.submissions s
    where s.round_id = p_round_id
      and (select count(*) from public.votes v where v.submission_id = s.id and v.round_id = p_round_id) = v_max
    on conflict (room_id, player_id) do update set points = public.room_scores.points + excluded.points;
  end if;

  -- Guessed who played the photo you voted for: one bonus point.
  insert into public.room_scores (room_id, player_id, points)
  select v_round.room_id, v.voter_player_id, 1
  from public.votes v
  join public.submissions s on s.id = v.submission_id and s.round_id = p_round_id
  where v.round_id = p_round_id
    and v.guess_player_id is not null
    and v.guess_player_id = s.player_id
    and exists (select 1 from public.submissions mine where mine.round_id = p_round_id and mine.player_id = v.voter_player_id)
  on conflict (room_id, player_id) do update set points = public.room_scores.points + 1;

  update public.rounds set scored = true where id = p_round_id;
end;
$$;
revoke execute on function public.finalize_round(uuid) from public, anon;
grant execute on function public.finalize_round(uuid) to authenticated;

-- 3. A round can only name a player as the author of its statement if that player really
--    wrote that statement in this room.
create or replace function public.rounds_check_statement_author()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if new.statement_author is not null and not exists (
    select 1 from public.memematch_statements m
     where m.room_id = new.room_id and m.player_id = new.statement_author and m.text = new.statement
  ) then
    raise exception 'That player did not write this statement' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
drop trigger if exists rounds_check_statement_author on public.rounds;
create trigger rounds_check_statement_author before insert or update of statement, statement_author on public.rounds
for each row execute function public.rounds_check_statement_author();

-- 4. The limit of three own statements also holds when several are sent at the same moment.
create or replace function public.memematch_statements_limit()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  perform 1 from public.players where id = new.player_id for update;
  if (select count(*) from public.memematch_statements where room_id = new.room_id and player_id = new.player_id) >= 3 then
    raise exception 'At most three own statements per player' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
drop trigger if exists memematch_statements_limit on public.memematch_statements;
create trigger memematch_statements_limit before insert on public.memematch_statements
for each row execute function public.memematch_statements_limit();
