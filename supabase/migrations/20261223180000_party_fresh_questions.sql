-- Rooms for Most Likely, Closest Wins and Quiz 2026:
--   * "Play again" in the same room picks questions the room has not had yet. Earlier ones
--     only come back when the bank runs out.
--   * The TV in "play in teams on the TV" no longer takes one of the 20 seats.
-- Safe to run more than once.

alter table public.party_rooms add column if not exists used_prompts text[] not null default '{}';

create or replace function public.party_start(p_room uuid, p_rounds integer)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_room public.party_rooms%rowtype := public.party_require_host(p_room);
  v_rounds integer := greatest(3, least(coalesce(p_rounds, 10), 30));
  v_min integer := case when v_room.game = 'most_likely' then 3 else 2 end;
  v_bank integer;
begin
  if v_room.state <> 'lobby' then raise exception 'The game has already started' using errcode = 'P0001'; end if;
  if (select count(*) from public.party_players where room_id = p_room and not spectator) < v_min then
    raise exception 'At least % players are required', v_min using errcode = 'P0001';
  end if;

  delete from public.party_rounds where room_id = p_room;
  -- Questions this room has not had come first; the rest fill up if there are too few left.
  insert into public.party_rounds (room_id, round_number, prompt_id, text_sv, text_en, unit_sv, unit_en, options_sv, options_en)
  select p_room, row_number() over (), id, text_sv, text_en, unit_sv, unit_en, options_sv, options_en
    from (
      select * from public.party_prompts
       where game = v_room.game
       order by (id = any(v_room.used_prompts)), random()
       limit v_rounds
    ) picked;

  -- Remember what has been asked. When the whole bank has been used, start over from this game.
  select count(*) into v_bank from public.party_prompts where game = v_room.game;
  update public.party_rooms r
     set used_prompts = case
           when (select count(distinct u) from unnest(r.used_prompts || array(select prompt_id from public.party_rounds where room_id = p_room)) u) >= v_bank
             then array(select prompt_id from public.party_rounds where room_id = p_room)
           else r.used_prompts || array(select prompt_id from public.party_rounds where room_id = p_room)
         end
   where r.id = p_room;

  update public.party_players set score = 0, titles = 0, answered_round = 0 where room_id = p_room;
  update public.party_rooms
     set state = 'question', current_round = 1, total_rounds = (select count(*) from public.party_rounds where room_id = p_room)
   where id = p_room;
end;
$$;

create or replace function public.party_join_room(p_game text, p_code text, p_name text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_code text := upper(trim(coalesce(p_code, '')));
  v_name text := left(trim(coalesce(p_name, '')), 40);
  v_room public.party_rooms%rowtype;
  v_player uuid;
  v_count integer;
  v_seat integer;
begin
  if v_uid is null then raise exception 'NOT_SIGNED_IN' using errcode = '28000'; end if;
  if v_name = '' then raise exception 'NAME_REQUIRED' using errcode = '22023'; end if;
  select * into v_room from public.party_rooms where code = v_code and game = p_game for update;
  if not found then raise exception 'ROOM_NOT_FOUND' using errcode = 'P0002'; end if;

  -- A phone that is already in the room gets its seat back.
  select id into v_player from public.party_players where room_id = v_room.id and auth_user_id = v_uid;
  if v_player is null then
    if v_room.state <> 'lobby' then raise exception 'GAME_ALREADY_STARTED' using errcode = 'P0001'; end if;
    -- 20 players or teams; the TV screen does not take a seat.
    select count(*) filter (where not spectator), coalesce(max(seat_order), 0) + 1 into v_count, v_seat
      from public.party_players where room_id = v_room.id;
    if v_count >= 20 then raise exception 'ROOM_FULL' using errcode = 'P0001'; end if;
    insert into public.party_players (room_id, auth_user_id, display_name, seat_order)
    values (v_room.id, v_uid, v_name, v_seat) returning id into v_player;
  end if;
  return jsonb_build_object('room_id', v_room.id, 'player_id', v_player, 'code', v_room.code);
end;
$$;
