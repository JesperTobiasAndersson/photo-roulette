-- MemeMatch: close the loopholes found in review of the previous change.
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

create or replace function public.memematch_player_room(p_player uuid) returns uuid
language sql stable security definer set search_path = '' as $$
  select room_id from public.players where id = p_player;
$$;
revoke execute on function public.memematch_player_room(uuid) from public, anon;
grant execute on function public.memematch_player_room(uuid) to authenticated;

drop policy if exists "vote as self" on public.votes;
create policy "vote as self" on public.votes for insert to authenticated
  with check (public.memematch_is_my_player(voter_player_id)
    and public.memematch_submission_owner(submission_id) <> voter_player_id
    and public.memematch_submission_round(submission_id) = round_id
    and public.memematch_player_room(voter_player_id) = public.memematch_round_room(round_id)
    and public.memematch_played_in_round(round_id, voter_player_id)
    and public.memematch_round_status(round_id) = 'voting'
    and public.memematch_is_member(public.memematch_round_room(round_id)));

drop policy if exists "change own vote" on public.votes;
create policy "change own vote" on public.votes for update to authenticated
  using (public.memematch_is_my_player(voter_player_id) and public.memematch_round_status(round_id) = 'voting')
  with check (public.memematch_is_my_player(voter_player_id)
    and public.memematch_submission_owner(submission_id) <> voter_player_id
    and public.memematch_submission_round(submission_id) = round_id
    and public.memematch_player_room(voter_player_id) = public.memematch_round_room(round_id)
    and public.memematch_played_in_round(round_id, voter_player_id)
    and public.memematch_round_status(round_id) = 'voting'
    and public.memematch_is_member(public.memematch_round_room(round_id)));

-- A player row from another room cannot be used to play or vote in this one.
drop policy if exists "submit as self" on public.submissions;
create policy "submit as self" on public.submissions for insert to authenticated
  with check (public.memematch_is_my_player(player_id)
    and public.memematch_player_room(player_id) = public.memematch_round_room(round_id)
    and public.memematch_round_status(round_id) = 'collecting'
    and public.memematch_is_member(public.memematch_round_room(round_id)));

-- A vote keeps its round and its voter: only the choice and the guess can change.
create or replace function public.votes_keep_round_and_voter()
returns trigger
language plpgsql
as $$
begin
  if new.round_id is distinct from old.round_id or new.voter_player_id is distinct from old.voter_player_id then
    raise exception 'A vote cannot be moved' using errcode = '42501';
  end if;
  return new;
end;
$$;
drop trigger if exists votes_keep_round_and_voter on public.votes;
create trigger votes_keep_round_and_voter before update on public.votes
for each row execute function public.votes_keep_round_and_voter();

-- The "scored" mark is what stops a round from being counted twice: players cannot clear it.
create or replace function public.rounds_keep_scored()
returns trigger
language plpgsql
as $$
begin
  if current_user in ('authenticated', 'anon') and (tg_op = 'INSERT' and new.scored or tg_op = 'UPDATE' and new.scored is distinct from old.scored) then
    raise exception 'scored cannot be changed directly' using errcode = '42501';
  end if;
  return new;
end;
$$;
drop trigger if exists rounds_keep_scored on public.rounds;
create trigger rounds_keep_scored before insert or update of scored on public.rounds
for each row execute function public.rounds_keep_scored();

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
  v_subs integer;
  v_votes integer;
begin
  select * into v_round from public.rounds where id = p_round_id for update;
  if not found then return; end if;
  if not public.memematch_is_member(v_round.room_id) then
    raise exception 'NOT_A_MEMBER' using errcode = '42501';
  end if;
  if v_round.scored then return; end if;

  -- Only a round whose vote is over is scored: everyone who played has voted, or time is up.
  -- (advance_round_if_ready calls this at that moment; a player calling it early changes nothing.)
  select count(*) into v_subs from public.submissions where round_id = p_round_id;
  select count(*) into v_votes from public.votes v
   where v.round_id = p_round_id
     and exists (select 1 from public.submissions s where s.round_id = p_round_id and s.player_id = v.voter_player_id);
  if v_round.status = 'collecting'
     or (v_round.status = 'voting' and v_votes < v_subs and not (v_round.ends_at is not null and now() > v_round.ends_at)) then
    return;
  end if;

  v_points := case when v_round.round_number >= 5 then 2 else 1 end;

  -- Votes count when both the voter and the photo belong to this round.
  select max(c) into v_max from (
    select count(*) as c
      from public.votes v join public.submissions s on s.id = v.submission_id and s.round_id = p_round_id
     where v.round_id = p_round_id
       and exists (select 1 from public.submissions mine where mine.round_id = p_round_id and mine.player_id = v.voter_player_id)
     group by v.submission_id
  ) counts;

  if coalesce(v_max, 0) > 0 then
    insert into public.room_scores (room_id, player_id, points)
    select v_round.room_id, s.player_id, v_points
    from public.submissions s
    where s.round_id = p_round_id
      and (select count(*) from public.votes v where v.submission_id = s.id and v.round_id = p_round_id
             and exists (select 1 from public.submissions mine where mine.round_id = p_round_id and mine.player_id = v.voter_player_id)) = v_max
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

-- 5. A seat stays in its room and with its owner, and players cannot delete rounds
--    (the app never does either; "play again" clears rounds as the database owner).
create or replace function public.players_keep_swap_used()
returns trigger
language plpgsql
as $$
begin
  if current_user in ('authenticated', 'anon') and (
       new.swap_used is distinct from old.swap_used
       or new.room_id is distinct from old.room_id
       or new.auth_user_id is distinct from old.auth_user_id) then
    raise exception 'This part of a player cannot be changed directly' using errcode = '42501';
  end if;
  return new;
end;
$$;
drop trigger if exists players_keep_swap_used on public.players;
create trigger players_keep_swap_used before update on public.players
for each row execute function public.players_keep_swap_used();

drop policy if exists "members delete" on public.rounds;
