-- MemeMatch: more to do the second time around.
--
--  * Statements never repeat in a room, also after "play again" (rooms.used_statements).
--  * Players can write their own statements (memematch_statements).
--  * More statement categories, and a photo theme the host picks for the hands.
--  * "Play again" asks for new photos: the ones that were played are removed from the hands.
--  * Once per game a player may swap one photo for a random photo from someone else's hand.
--  * Round 3 can be a caption round: one photo is shown and everyone writes a caption for it.
--  * The last round is worth double.
--  * When voting, a player may guess who played the photo; a right guess is a bonus point.
--
-- Everything is additive, so phones still running the previous version keep working.

-- Rooms -----------------------------------------------------------------------
alter table public.rooms add column if not exists photo_theme text not null default 'free';
alter table public.rooms add column if not exists caption_round boolean not null default true;
alter table public.rooms add column if not exists used_statements text[] not null default '{}';

-- The category check may have any name in older databases: drop whichever one it is.
do $$
declare
  con record;
begin
  for con in
    select c.conname from pg_constraint c
     where c.conrelid = 'public.rooms'::regclass and c.contype = 'c'
       and (pg_get_constraintdef(c.oid) ilike '%statement_category%' or pg_get_constraintdef(c.oid) ilike '%photo_theme%')
  loop
    execute format('alter table public.rooms drop constraint %I', con.conname);
  end loop;
end
$$;
alter table public.rooms add constraint rooms_statement_category_check
  check (statement_category in ('innocent', 'adult', 'gross', 'work', 'family', 'love', 'newyear'));
alter table public.rooms add constraint rooms_photo_theme_check
  check (photo_theme in ('free', 'screenshots', 'this_year', 'people', 'oldest', 'animals'));

-- Players, rounds, submissions, votes -------------------------------------------
alter table public.players add column if not exists swap_used boolean not null default false;

alter table public.rounds add column if not exists kind text not null default 'photo';
alter table public.rounds add column if not exists image_path text null;
alter table public.rounds add column if not exists statement_author uuid null;
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'rounds_kind_check') then
    alter table public.rounds add constraint rounds_kind_check check (kind in ('photo', 'caption'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'rounds_statement_author_fkey') then
    alter table public.rounds add constraint rounds_statement_author_fkey
      foreign key (statement_author) references public.players(id) on delete set null;
  end if;
end
$$;

alter table public.submissions add column if not exists caption text null;
alter table public.votes add column if not exists guess_player_id uuid null;
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'submissions_caption_length') then
    alter table public.submissions add constraint submissions_caption_length check (caption is null or char_length(caption) <= 140);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'votes_guess_player_id_fkey') then
    alter table public.votes add constraint votes_guess_player_id_fkey
      foreign key (guess_player_id) references public.players(id) on delete set null;
  end if;
end
$$;

-- Statements written by the players ---------------------------------------------
create table if not exists public.memematch_statements (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete cascade,
  text text not null check (char_length(btrim(text)) between 3 and 140),
  created_at timestamptz not null default now()
);
create index if not exists memematch_statements_room_idx on public.memematch_statements(room_id);

create or replace function public.memematch_statement_count(p_room uuid, p_player uuid) returns integer
language sql stable security definer set search_path = '' as $$
  select count(*)::int from public.memematch_statements where room_id = p_room and player_id = p_player;
$$;

alter table public.memematch_statements enable row level security;
drop policy if exists "members read statements" on public.memematch_statements;
create policy "members read statements" on public.memematch_statements for select to authenticated
  using (public.memematch_is_member(room_id));
drop policy if exists "write own statements" on public.memematch_statements;
create policy "write own statements" on public.memematch_statements for insert to authenticated
  with check (public.memematch_is_my_player(player_id)
    and public.memematch_is_member(room_id)
    and public.memematch_statement_count(room_id, player_id) < 3);
drop policy if exists "remove own statements" on public.memematch_statements;
create policy "remove own statements" on public.memematch_statements for delete to authenticated
  using (public.memematch_is_my_player(player_id));
grant select, insert, delete on public.memematch_statements to authenticated;

-- Scoring: double points in the last round, and a bonus point for a right guess --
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
    select count(*) as c from public.votes where round_id = p_round_id group by submission_id
  ) counts;

  if coalesce(v_max, 0) > 0 then
    insert into public.room_scores (room_id, player_id, points)
    select v_round.room_id, s.player_id, v_points
    from public.submissions s
    where s.round_id = p_round_id
      and (select count(*) from public.votes v where v.submission_id = s.id) = v_max
    on conflict (room_id, player_id) do update set points = public.room_scores.points + excluded.points;
  end if;

  -- Guessed who played the photo you voted for: one bonus point.
  insert into public.room_scores (room_id, player_id, points)
  select v_round.room_id, v.voter_player_id, 1
  from public.votes v
  join public.submissions s on s.id = v.submission_id
  where v.round_id = p_round_id
    and v.guess_player_id is not null
    and v.guess_player_id = s.player_id
    and exists (select 1 from public.submissions mine where mine.round_id = p_round_id and mine.player_id = v.voter_player_id)
  on conflict (room_id, player_id) do update set points = public.room_scores.points + 1;

  update public.rounds set scored = true where id = p_round_id;
end;
$$;

-- Voting gets 60 seconds (was 45): there is now a guess to make as well.
create or replace function public.advance_round_if_ready(p_round_id uuid)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_round public.rounds%rowtype;
  v_expected integer;
  v_players integer;
  v_subs integer;
  v_votes integer;
begin
  select * into v_round from public.rounds where id = p_round_id for update;
  if not found then return 'missing'; end if;
  if not public.memematch_is_member(v_round.room_id) then
    raise exception 'NOT_A_MEMBER' using errcode = '42501';
  end if;

  select count(*) into v_players from public.players where room_id = v_round.room_id;
  select least(coalesce(expected_players, v_players), v_players) into v_expected
  from public.rooms where id = v_round.room_id;
  select count(*) into v_subs from public.submissions where round_id = p_round_id;

  if v_round.status = 'collecting' then
    if v_subs >= greatest(v_expected, 2)
       or (v_round.ends_at is not null and now() > v_round.ends_at and v_subs >= 2) then
      update public.rounds set status = 'voting', ends_at = now() + interval '60 seconds' where id = p_round_id;
      return 'voting';
    end if;
  elsif v_round.status = 'voting' then
    -- Only votes from players who played this round count.
    select count(*) into v_votes
    from public.votes v
    where v.round_id = p_round_id
      and exists (select 1 from public.submissions s where s.round_id = p_round_id and s.player_id = v.voter_player_id);
    if v_votes >= v_subs or (v_round.ends_at is not null and now() > v_round.ends_at) then
      perform public.finalize_round(p_round_id);
      update public.rounds set status = 'done' where id = p_round_id;
      return 'done';
    end if;
  end if;

  return v_round.status;
end;
$$;

-- Play again: remember the statements, and take the played photos out of the hands
-- so everyone brings new ones. (The files stay until the room itself is cleaned up.)
create or replace function public.memematch_play_again(p_room_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.rooms r
    join public.players p on p.id = r.host_player_id
    where r.id = p_room_id and p.auth_user_id = auth.uid()
  ) then
    raise exception 'ONLY_HOST' using errcode = '42501';
  end if;

  update public.rooms r
     set used_statements = (
       select coalesce(array_agg(distinct s), '{}')
         from unnest(r.used_statements || array(
           select statement from public.rounds where room_id = p_room_id and statement <> ''
         )) s
     )
   where r.id = p_room_id;

  delete from public.player_images where room_id = p_room_id and used_in_round_id is not null;
  -- Submissions and votes cascade.
  delete from public.rounds where room_id = p_room_id;
  delete from public.room_scores where room_id = p_room_id;
  update public.players set swap_used = false where room_id = p_room_id;
  update public.rooms set phase = 'picking', expected_players = null where id = p_room_id;
end;
$$;

-- Swap: give one of your unplayed photos away and get a random unplayed photo from
-- another player's hand. Once per game.
create or replace function public.memematch_swap_photo(p_room uuid, p_image uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_me uuid;
  v_theirs public.player_images%rowtype;
begin
  select id into v_me from public.players where room_id = p_room and auth_user_id = auth.uid() for update;
  if v_me is null then raise exception 'NOT_A_MEMBER' using errcode = '42501'; end if;
  if (select swap_used from public.players where id = v_me) then
    raise exception 'You have already swapped a photo this game' using errcode = 'P0001';
  end if;
  if not exists (select 1 from public.rooms where id = p_room and phase = 'playing') then
    raise exception 'The game is not running' using errcode = 'P0001';
  end if;
  if not exists (select 1 from public.player_images where id = p_image and room_id = p_room and player_id = v_me and used_in_round_id is null) then
    raise exception 'Pick one of your own unplayed photos' using errcode = 'P0001';
  end if;

  select * into v_theirs from public.player_images
   where room_id = p_room and player_id <> v_me and used_in_round_id is null
   order by random() limit 1 for update;
  if v_theirs.id is null then raise exception 'Nobody has a photo to swap' using errcode = 'P0001'; end if;

  update public.player_images set player_id = v_theirs.player_id where id = p_image;
  update public.player_images set player_id = v_me where id = v_theirs.id;
  update public.players set swap_used = true where id = v_me;
end;
$$;

-- Caption round: the server picks an unplayed photo from someone's hand (nobody else can
-- see the hands) and shows it to everyone. Returns the round, also if it already exists.
create or replace function public.memematch_start_caption_round(p_room uuid, p_number integer)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_round uuid;
  v_room public.rooms%rowtype;
  v_image public.player_images%rowtype;
  v_path text;
begin
  if not public.memematch_is_member(p_room) then raise exception 'NOT_A_MEMBER' using errcode = '42501'; end if;
  select * into v_room from public.rooms where id = p_room for update;

  select id into v_round from public.rounds where room_id = p_room and round_number = p_number;
  if v_round is not null then return v_round; end if;

  -- This shows a photo from someone's hand, so it only happens when the game calls for it:
  -- a running game with the caption round switched on, round 3, right after round 2 has finished.
  if v_room.phase is distinct from 'playing' or not v_room.caption_round or p_number is distinct from 3 then
    raise exception 'A caption round is not allowed now' using errcode = 'P0001';
  end if;
  if not exists (select 1 from public.rounds where room_id = p_room and round_number = p_number - 1 and status = 'done') then
    raise exception 'The previous round is not finished' using errcode = 'P0001';
  end if;

  -- Take it from whoever has the most photos left, so nobody runs out.
  select i.* into v_image
    from public.player_images i
   where i.room_id = p_room and i.used_in_round_id is null
   order by (select count(*) from public.player_images o where o.room_id = p_room and o.player_id = i.player_id and o.used_in_round_id is null) desc, random()
   limit 1;
  v_path := v_image.image_path;
  if v_path is null then
    select s.image_path into v_path
      from public.submissions s join public.rounds r on r.id = s.round_id
     where r.room_id = p_room order by random() limit 1;
  end if;
  if v_path is null then raise exception 'There is no photo for a caption round' using errcode = 'P0001'; end if;

  insert into public.rounds (room_id, round_number, statement, status, ends_at, kind, image_path)
  values (p_room, p_number, '', 'collecting', now() + interval '90 seconds', 'caption', v_path)
  returning id into v_round;
  if v_image.id is not null then
    update public.player_images set used_in_round_id = v_round where id = v_image.id;
  end if;
  return v_round;
end;
$$;

revoke execute on function public.finalize_round(uuid) from public, anon;
revoke execute on function public.advance_round_if_ready(uuid) from public, anon;
revoke execute on function public.memematch_play_again(uuid) from public, anon;
revoke execute on function public.memematch_swap_photo(uuid, uuid) from public, anon;
revoke execute on function public.memematch_start_caption_round(uuid, integer) from public, anon;
revoke execute on function public.memematch_statement_count(uuid, uuid) from public, anon;
grant execute on function public.finalize_round(uuid) to authenticated;
grant execute on function public.advance_round_if_ready(uuid) to authenticated;
grant execute on function public.memematch_play_again(uuid) to authenticated;
grant execute on function public.memematch_swap_photo(uuid, uuid) to authenticated;
grant execute on function public.memematch_start_caption_round(uuid, integer) to authenticated;
grant execute on function public.memematch_statement_count(uuid, uuid) to authenticated;
