-- Two rules that only the phones enforced are now checked by the database too:
--   * MemeMatch rooms hold at most 12 players (the game is made for 3-12).
--   * Chicago: from 46 points a player may not exchange cards (the "buy stop").
-- Both functions are otherwise unchanged. Safe to run more than once.

create or replace function public.join_room(p_game text, p_code text, p_name text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_code text := upper(trim(coalesce(p_code, '')));
  v_name text := left(trim(coalesce(p_name, '')), 40);
  v_room_id uuid;
  v_state text;
  v_count integer;
  v_seat integer;
  v_player_id uuid;
begin
  if v_uid is null then
    raise exception 'NOT_SIGNED_IN' using errcode = '28000';
  end if;
  if v_name = '' then
    raise exception 'NAME_REQUIRED' using errcode = '22023';
  end if;

  if p_game = 'memematch' then
    select id, phase into v_room_id, v_state from public.rooms where code = v_code for update;
    if v_room_id is null then raise exception 'ROOM_NOT_FOUND' using errcode = 'P0002'; end if;
    select id into v_player_id from public.players where room_id = v_room_id and auth_user_id = v_uid;
    if v_player_id is null then
      if v_state = 'finished' then raise exception 'GAME_ALREADY_ENDED' using errcode = 'P0001'; end if;
      select count(*) into v_count from public.players where room_id = v_room_id;
      if v_count >= 12 then raise exception 'ROOM_FULL' using errcode = 'P0001'; end if;
      insert into public.players (room_id, name, auth_user_id) values (v_room_id, v_name, v_uid) returning id into v_player_id;
    end if;

  elsif p_game = 'mafia' then
    select id, state::text into v_room_id, v_state from public.mafia_rooms where code = v_code for update;
    if v_room_id is null then raise exception 'ROOM_NOT_FOUND' using errcode = 'P0002'; end if;
    select id into v_player_id from public.mafia_room_players where room_id = v_room_id and auth_user_id = v_uid;
    if v_player_id is null then
      if v_state <> 'lobby' then raise exception 'GAME_ALREADY_STARTED' using errcode = 'P0001'; end if;
      select count(*), coalesce(max(seat_order), 0) + 1 into v_count, v_seat from public.mafia_room_players where room_id = v_room_id;
      if v_count >= 20 then raise exception 'ROOM_FULL' using errcode = 'P0001'; end if;
      insert into public.mafia_room_players (room_id, display_name, seat_order, auth_user_id)
      values (v_room_id, v_name, v_seat, v_uid) returning id into v_player_id;
    end if;

  elsif p_game = 'imposter' then
    select id, state::text into v_room_id, v_state from public.imposter_rooms where code = v_code for update;
    if v_room_id is null then raise exception 'ROOM_NOT_FOUND' using errcode = 'P0002'; end if;
    select id into v_player_id from public.imposter_room_players where room_id = v_room_id and auth_user_id = v_uid;
    if v_player_id is null then
      if v_state <> 'lobby' then raise exception 'GAME_ALREADY_STARTED' using errcode = 'P0001'; end if;
      select count(*), coalesce(max(seat_order), 0) + 1 into v_count, v_seat from public.imposter_room_players where room_id = v_room_id;
      if v_count >= 12 then raise exception 'ROOM_FULL' using errcode = 'P0001'; end if;
      insert into public.imposter_room_players (room_id, display_name, seat_order, auth_user_id)
      values (v_room_id, v_name, v_seat, v_uid) returning id into v_player_id;
    end if;

  elsif p_game = 'chicago' then
    select id, state::text into v_room_id, v_state from public.chicago_rooms where code = v_code for update;
    if v_room_id is null then raise exception 'ROOM_NOT_FOUND' using errcode = 'P0002'; end if;
    select id into v_player_id from public.chicago_room_players where room_id = v_room_id and auth_user_id = v_uid;
    if v_player_id is null then
      if v_state = 'game_over' then raise exception 'GAME_ALREADY_ENDED' using errcode = 'P0001'; end if;
      select count(*), coalesce(max(seat_order), 0) + 1 into v_count, v_seat from public.chicago_room_players where room_id = v_room_id;
      if v_count >= 6 then raise exception 'ROOM_FULL' using errcode = 'P0001'; end if;
      insert into public.chicago_room_players (room_id, display_name, seat_order, auth_user_id)
      values (v_room_id, v_name, v_seat, v_uid) returning id into v_player_id;
    end if;

  elsif p_game = 'musicQuiz' then
    select id, state into v_room_id, v_state from public.music_quiz_rooms where code = v_code for update;
    if v_room_id is null then raise exception 'ROOM_NOT_FOUND' using errcode = 'P0002'; end if;
    select id into v_player_id from public.music_quiz_players where room_id = v_room_id and auth_user_id = v_uid;
    if v_player_id is null then
      select count(*), coalesce(max(seat_order), 0) + 1 into v_count, v_seat from public.music_quiz_players where room_id = v_room_id;
      if v_count >= 20 then raise exception 'ROOM_FULL' using errcode = 'P0001'; end if;
      insert into public.music_quiz_players (room_id, display_name, seat_order, auth_user_id)
      values (v_room_id, v_name, v_seat, v_uid) returning id into v_player_id;
    end if;

  elsif p_game = 'trivia' then
    select id, state into v_room_id, v_state from public.trivia_rooms where code = v_code for update;
    if v_room_id is null then raise exception 'ROOM_NOT_FOUND' using errcode = 'P0002'; end if;
    select id into v_player_id from public.trivia_players where room_id = v_room_id and auth_user_id = v_uid;
    if v_player_id is null then
      if v_state <> 'lobby' then raise exception 'GAME_ALREADY_STARTED' using errcode = 'P0001'; end if;
      select count(*), coalesce(max(seat_order), 0) + 1 into v_count, v_seat from public.trivia_players where room_id = v_room_id;
      if v_count >= 12 then raise exception 'ROOM_FULL' using errcode = 'P0001'; end if;
      insert into public.trivia_players (room_id, display_name, seat_order, auth_user_id)
      values (v_room_id, v_name, v_seat, v_uid) returning id into v_player_id;
    end if;

  else
    raise exception 'UNKNOWN_GAME' using errcode = '22023';
  end if;

  return jsonb_build_object('room_id', v_room_id, 'player_id', v_player_id, 'code', v_code);
end;
$$;

create or replace function public.chicago_submit_draw(p_room uuid, p_discards jsonb)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_room public.chicago_rooms%rowtype;
  v_round public.chicago_rounds%rowtype;
  v_me public.chicago_room_players%rowtype;
  v_hand jsonb;
  v_keep jsonb;
  v_count integer := jsonb_array_length(coalesce(p_discards, '[]'::jsonb));
  v_deck jsonb;
  v_new jsonb;
  v_lead uuid;
begin
  -- Locking the room queues simultaneous exchanges, so two phones never draw the same card.
  select * into v_room from public.chicago_rooms where id = p_room for update;
  select * into v_me from public.chicago_room_players where room_id = p_room and auth_user_id = auth.uid();
  if v_room.id is null or v_me.id is null then raise exception 'NOT_A_MEMBER' using errcode = '42501'; end if;
  if v_room.state not in ('draw_phase_1', 'draw_phase_2', 'draw_phase_3') then
    raise exception 'Draw phase is not active' using errcode = 'P0001';
  end if;
  if v_me.draw_ready then raise exception 'You already exchanged cards this time' using errcode = 'P0001'; end if;
  -- Buy stop: from 46 points you play the cards you are dealt.
  if v_me.score >= 46 and v_count > 0 then
    raise exception 'Buy stop: from 46 points you cannot exchange cards' using errcode = 'P0001';
  end if;
  select * into v_round from public.chicago_rounds where room_id = p_room order by round_number desc limit 1;
  select cards into v_hand from public.chicago_player_hands where player_id = v_me.id;

  v_keep := public.chicago_without(v_hand, coalesce(p_discards, '[]'::jsonb));
  if jsonb_array_length(v_hand) - jsonb_array_length(v_keep) <> v_count then
    raise exception 'Choose cards that are actually in your hand' using errcode = 'P0001';
  end if;

  select cards into v_deck from public.chicago_decks where round_id = v_round.id for update;
  -- A round dealt by the old phone-side code keeps its deck on the round until the lockdown moves it.
  v_deck := coalesce(v_deck, v_round.deck, '[]'::jsonb);
  if jsonb_array_length(v_deck) < v_count then
    -- The stock ran out: shuffle the cards thrown earlier this round back in, except any that
    -- are in a hand again (including the ones being thrown now).
    select v_deck || coalesce(jsonb_agg(c order by random()), '[]'::jsonb) into v_deck from (
      select distinct c from public.chicago_draw_actions a, jsonb_array_elements(a.discarded_cards) c
       where a.round_id = v_round.id
         and not exists (select 1 from public.chicago_player_hands h, jsonb_array_elements(h.cards) hc
                          where h.room_id = p_room and hc = c)
         and not exists (select 1 from jsonb_array_elements(v_deck) dc where dc = c)
    ) pile;
  end if;
  if jsonb_array_length(v_deck) < v_count then
    raise exception 'Not enough cards left in the deck' using errcode = 'P0001';
  end if;

  select coalesce(jsonb_agg(c order by o), '[]'::jsonb) into v_new from jsonb_array_elements(v_deck) with ordinality d(c, o) where o <= v_count;
  select coalesce(jsonb_agg(c order by o), '[]'::jsonb) into v_deck from jsonb_array_elements(v_deck) with ordinality d(c, o) where o > v_count;
  update public.chicago_player_hands set cards = v_keep || v_new where player_id = v_me.id;
  insert into public.chicago_draw_actions (player_id, round_id, draw_number, discarded_cards)
  values (v_me.id, v_round.id, v_round.draw_number, coalesce(p_discards, '[]'::jsonb))
  on conflict (player_id, round_id, draw_number) do update set discarded_cards = excluded.discarded_cards;
  insert into public.chicago_decks (round_id, cards) values (v_round.id, v_deck)
  on conflict (round_id) do update set cards = excluded.cards;

  perform public.picklo_trust();
  update public.chicago_room_players set draw_ready = true where id = v_me.id;
  if exists (select 1 from public.chicago_room_players where room_id = p_room and status = 'active' and not draw_ready) then
    return;
  end if;

  update public.chicago_room_players set draw_ready = false where room_id = p_room and status = 'active';
  if v_room.state = 'draw_phase_1' then
    update public.chicago_rooms set state = 'poker_score_1', phase_number = phase_number + 1,
           public_message = 'All draws submitted. Score the first poker hand.' where id = p_room;
    update public.chicago_rounds set active_phase = 'poker_score_1' where id = v_round.id;
  elsif v_room.state = 'draw_phase_2' then
    update public.chicago_rooms set state = 'poker_score_2', phase_number = phase_number + 1,
           public_message = 'All draws submitted. Score the second poker hand.' where id = p_room;
    update public.chicago_rounds set active_phase = 'poker_score_2' where id = v_round.id;
  else
    insert into public.chicago_tricks (round_id, trick_number) values (v_round.id, 1) on conflict do nothing;
    update public.chicago_rounds set active_phase = 'trick_phase', trick_number = 1 where id = v_round.id;
    v_lead := coalesce(v_room.lead_player_id,
      (select id from public.chicago_room_players where room_id = p_room and status = 'active' order by seat_order limit 1));
    update public.chicago_rooms set state = 'trick_phase', current_turn_player_id = v_lead, phase_number = phase_number + 1,
           public_message = 'Final draw complete. Play tricks and fight for the last one.' where id = p_room;
  end if;
end;
$$;
