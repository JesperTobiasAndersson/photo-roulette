-- "Quiz 2026": a multiple-choice quiz on the party_* tables. A prompt carries three options
-- (A, B, C) per language and the index (0-2) of the right one in `answer`; a pick is stored in
-- party_answers.number_value. One point per right answer; the right option is only copied
-- onto the round when it is revealed.
--
-- TV mode: a room can be created by a "screen" (a spectator player that hosts the game on a
-- TV or laptop). It shows the questions and runs the game but never answers, and the round
-- does not wait for it; the teams answer on their phones.

alter table public.party_rooms drop constraint if exists party_rooms_game_check;
alter table public.party_rooms add constraint party_rooms_game_check check (game in ('most_likely', 'estimate', 'year_quiz'));
alter table public.party_prompts drop constraint if exists party_prompts_game_check;
alter table public.party_prompts add constraint party_prompts_game_check check (game in ('most_likely', 'estimate', 'year_quiz'));

alter table public.party_prompts add column if not exists options_sv jsonb null;
alter table public.party_prompts add column if not exists options_en jsonb null;
alter table public.party_rounds add column if not exists options_sv jsonb null;
alter table public.party_rounds add column if not exists options_en jsonb null;
alter table public.party_players add column if not exists spectator boolean not null default false;

create or replace function public.party_create_screen_room(p_game text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_room public.party_rooms%rowtype;
  v_player uuid;
begin
  if v_uid is null then raise exception 'NOT_SIGNED_IN' using errcode = '28000'; end if;
  if p_game not in ('most_likely', 'estimate', 'year_quiz') then raise exception 'UNKNOWN_GAME' using errcode = '22023'; end if;

  insert into public.party_rooms (game, code)
  values (p_game, (select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::int, 1), '') from generate_series(1, 4)))
  returning * into v_room;
  insert into public.party_players (room_id, auth_user_id, display_name, seat_order, spectator)
  values (v_room.id, v_uid, 'TV', 0, true) returning id into v_player;
  update public.party_rooms set host_player_id = v_player where id = v_room.id;
  return jsonb_build_object('room_id', v_room.id, 'player_id', v_player, 'code', v_room.code);
end;
$$;
revoke execute on function public.party_create_screen_room(text) from public, anon;
grant execute on function public.party_create_screen_room(text) to authenticated;

create or replace function public.party_create_room(p_game text, p_name text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_name text := left(trim(coalesce(p_name, '')), 40);
  v_room public.party_rooms%rowtype;
  v_player uuid;
begin
  if v_uid is null then raise exception 'NOT_SIGNED_IN' using errcode = '28000'; end if;
  if v_name = '' then raise exception 'NAME_REQUIRED' using errcode = '22023'; end if;
  if p_game not in ('most_likely', 'estimate', 'year_quiz') then raise exception 'UNKNOWN_GAME' using errcode = '22023'; end if;

  insert into public.party_rooms (game, code)
  values (p_game, (select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::int, 1), '') from generate_series(1, 4)))
  returning * into v_room;
  insert into public.party_players (room_id, auth_user_id, display_name, seat_order)
  values (v_room.id, v_uid, v_name, 1) returning id into v_player;
  update public.party_rooms set host_player_id = v_player where id = v_room.id;
  return jsonb_build_object('room_id', v_room.id, 'player_id', v_player, 'code', v_room.code);
end;
$$;

create or replace function public.party_start(p_room uuid, p_rounds integer)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_room public.party_rooms%rowtype := public.party_require_host(p_room);
  v_rounds integer := greatest(3, least(coalesce(p_rounds, 10), 30));
  v_min integer := case when v_room.game = 'most_likely' then 3 else 2 end;
begin
  if v_room.state <> 'lobby' then raise exception 'The game has already started' using errcode = 'P0001'; end if;
  if (select count(*) from public.party_players where room_id = p_room and not spectator) < v_min then
    raise exception 'At least % players are required', v_min using errcode = 'P0001';
  end if;

  delete from public.party_rounds where room_id = p_room;
  insert into public.party_rounds (room_id, round_number, prompt_id, text_sv, text_en, unit_sv, unit_en, options_sv, options_en)
  select p_room, row_number() over (), id, text_sv, text_en, unit_sv, unit_en, options_sv, options_en
    from (select * from public.party_prompts where game = v_room.game order by random() limit v_rounds) picked;
  update public.party_players set score = 0, titles = 0, answered_round = 0 where room_id = p_room;
  update public.party_rooms
     set state = 'question', current_round = 1, total_rounds = (select count(*) from public.party_rounds where room_id = p_room)
   where id = p_room;
end;
$$;

create or replace function public.party_do_reveal(p_room uuid)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_room public.party_rooms%rowtype;
  v_round public.party_rounds%rowtype;
  v_answer numeric;
  v_top integer;
begin
  select * into v_room from public.party_rooms where id = p_room;
  select * into v_round from public.party_rounds where room_id = p_room and round_number = v_room.current_round for update;
  if v_round.id is null or v_round.revealed then return; end if;

  if v_room.game = 'most_likely' then
    -- Whoever got the most votes earns the "title"; everyone who voted for them scores a point.
    select max(n) into v_top from (
      select count(*)::int n from public.party_answers where round_id = v_round.id and target_player_id is not null group by target_player_id
    ) t;
    if v_top is not null then
      with top as (
        select target_player_id from public.party_answers where round_id = v_round.id and target_player_id is not null
         group by target_player_id having count(*) = v_top
      )
      update public.party_answers a set points = 1 where a.round_id = v_round.id and a.target_player_id in (select target_player_id from top);
      update public.party_players p set titles = titles + 1
       where p.room_id = p_room and p.id in (
         select target_player_id from public.party_answers where round_id = v_round.id and target_player_id is not null
          group by target_player_id having count(*) = v_top);
    end if;
  elsif v_room.game = 'year_quiz' then
    -- Multiple choice: one point for the right option.
    select answer into v_answer from public.party_prompts where id = v_round.prompt_id;
    update public.party_answers set points = 1 where round_id = v_round.id and number_value = v_answer;
    update public.party_rounds set answer = v_answer where id = v_round.id;
  else
    -- Closest guesses: 3, 2 and 1 points for the three closest distances (ties share).
    select answer into v_answer from public.party_prompts where id = v_round.prompt_id;
    with ranked as (
      select player_id, dense_rank() over (order by abs(number_value - v_answer)) r
        from public.party_answers where round_id = v_round.id and number_value is not null
    )
    update public.party_answers a set points = greatest(0, 4 - ranked.r)
      from ranked where a.round_id = v_round.id and a.player_id = ranked.player_id;
    update public.party_rounds set answer = v_answer where id = v_round.id;
  end if;

  update public.party_players p set score = score + a.points
    from public.party_answers a where a.round_id = v_round.id and a.player_id = p.id and a.points > 0;
  update public.party_rounds set revealed = true where id = v_round.id;
  update public.party_rooms set state = 'reveal' where id = p_room;
end;
$$;
revoke execute on function public.party_do_reveal(uuid) from public, anon, authenticated;

create or replace function public.party_answer(p_room uuid, p_target uuid, p_number numeric)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_room public.party_rooms%rowtype;
  v_me uuid := public.party_my_player(p_room);
  v_round uuid;
begin
  select * into v_room from public.party_rooms where id = p_room for update;
  if v_me is null or v_room.id is null then raise exception 'NOT_A_MEMBER' using errcode = '42501'; end if;
  if v_room.state <> 'question' then raise exception 'Answers are closed' using errcode = 'P0001'; end if;
  if v_room.game = 'most_likely' and not exists (select 1 from public.party_players where id = p_target and room_id = p_room) then
    raise exception 'Pick a player' using errcode = 'P0001';
  end if;
  if v_room.game = 'estimate' and (p_number is null or abs(p_number) > 1e15) then
    raise exception 'Enter a number' using errcode = 'P0001';
  end if;
  if exists (select 1 from public.party_players where id = v_me and spectator) then
    raise exception 'The screen does not answer' using errcode = 'P0001';
  end if;
  if v_room.game = 'year_quiz' and (p_number is null or p_number not in (0, 1, 2)) then
    raise exception 'Pick an answer' using errcode = 'P0001';
  end if;

  select id into v_round from public.party_rounds where room_id = p_room and round_number = v_room.current_round;
  insert into public.party_answers (round_id, player_id, target_player_id, number_value)
  values (v_round, v_me,
          case when v_room.game = 'most_likely' then p_target end,
          case when v_room.game in ('estimate', 'year_quiz') then p_number end)
  on conflict (round_id, player_id) do update
    set target_player_id = excluded.target_player_id, number_value = excluded.number_value, updated_at = now();
  update public.party_players set answered_round = v_room.current_round where id = v_me;

  -- Everyone has answered: show the result straight away.
  if not exists (select 1 from public.party_players where room_id = p_room and not spectator and answered_round < v_room.current_round) then
    perform public.party_do_reveal(p_room);
  end if;
end;
$$;

create or replace function public.party_leave(p_room uuid)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_me uuid := public.party_my_player(p_room);
begin
  if v_me is null then return; end if;
  delete from public.party_players where id = v_me;
  update public.party_rooms
     set host_player_id = (select id from public.party_players where room_id = p_room order by seat_order limit 1)
   where id = p_room and host_player_id is null;
  -- A player leaving may be the last one the round was waiting for.
  if exists (select 1 from public.party_rooms where id = p_room and state = 'question')
     and exists (select 1 from public.party_players where room_id = p_room and not spectator)
     and not exists (select 1 from public.party_players p join public.party_rooms r on r.id = p.room_id
                      where p.room_id = p_room and not p.spectator and p.answered_round < r.current_round) then
    perform public.party_do_reveal(p_room);
  end if;
end;
$$;

-- Question bank (same list as src/games/year-quiz/data.ts).
insert into public.party_prompts (id, game, text_sv, text_en, answer, options_sv, options_en) values
  ('yq26-001', 'year_quiz', 'Vilket land vann fotbolls-VM för herrar 2026?', 'Which country won the 2026 men''s football World Cup?', 0, '["Spanien","Argentina","Frankrike"]'::jsonb, '["Spain","Argentina","France"]'::jsonb),
  ('yq26-002', 'year_quiz', 'Vilket land slog ut Sverige ur fotbolls-VM med 3–0 i utslagsspelet?', 'Which country knocked Sweden out of the football World Cup with a 3–0 win in the knockout stage?', 1, '["Spanien","Frankrike","England"]'::jsonb, '["Spain","France","England"]'::jsonb),
  ('yq26-003', 'year_quiz', 'Vilket land vann medaljligan vid vinter-OS i Milano Cortina, med 18 guld?', 'Which country topped the medal table at the Milano Cortina Winter Olympics, with 18 golds?', 0, '["Norge","USA","Tyskland"]'::jsonb, '["Norway","USA","Germany"]'::jsonb),
  ('yq26-004', 'year_quiz', 'Vilken svenska vann OS-guld när damerna för första gången åkte femmil i ett OS?', 'Which Swedish skier won gold when women raced 50 km at the Olympics for the first time?', 0, '["Ebba Andersson","Frida Karlsson","Jonna Sundling"]'::jsonb, '["Ebba Andersson","Frida Karlsson","Jonna Sundling"]'::jsonb),
  ('yq26-005', 'year_quiz', 'I vilken sport tog lag Hasselborg och syskonen Wranå var sitt OS-guld åt Sverige?', 'In which sport did Team Hasselborg and the Wranå siblings each win an Olympic gold for Sweden?', 1, '["Skidskytte","Curling","Freestyle"]'::jsonb, '["Biathlon","Curling","Freestyle skiing"]'::jsonb),
  ('yq26-006', 'year_quiz', 'Vilket land vann herrarnas ishockeyturnering i OS, efter förlängning i finalen?', 'Which country won the men''s Olympic ice hockey tournament, after overtime in the final?', 2, '["Kanada","Sverige","USA"]'::jsonb, '["Canada","Sweden","USA"]'::jsonb),
  ('yq26-007', 'year_quiz', 'Vem vann herrarnas Ballon d''Or 2026?', 'Who won the men''s Ballon d''Or in 2026?', 0, '["Harry Kane","Kylian Mbappé","Lamine Yamal"]'::jsonb, '["Harry Kane","Kylian Mbappé","Lamine Yamal"]'::jsonb),
  ('yq26-008', 'year_quiz', 'Vem vann Tour de France 2026 – och tog därmed sin femte seger i loppet?', 'Who won the 2026 Tour de France, taking his fifth victory in the race?', 0, '["Tadej Pogačar","Jonas Vingegaard","Remco Evenepoel"]'::jsonb, '["Tadej Pogačar","Jonas Vingegaard","Remco Evenepoel"]'::jsonb),
  ('yq26-009', 'year_quiz', 'Vem blev världsmästare i Formel 1 år 2026 – den yngsta någonsin?', 'Who became Formula 1 world champion in 2026, the youngest ever?', 0, '["Kimi Antonelli","Max Verstappen","Lando Norris"]'::jsonb, '["Kimi Antonelli","Max Verstappen","Lando Norris"]'::jsonb),
  ('yq26-010', 'year_quiz', 'Vilken svensk vann New York Marathon i november – i sin maratondebut?', 'Which Swede won the New York City Marathon in November, in his first ever marathon?', 2, '["Kalle Berglund","Andreas Kramer","Andreas Almgren"]'::jsonb, '["Kalle Berglund","Andreas Kramer","Andreas Almgren"]'::jsonb),
  ('yq26-011', 'year_quiz', 'Vilken höjd klarade Armand Duplantis när han satte världsrekord i Uppsala i mars 2026?', 'What height did Armand Duplantis clear when he set a world record in Uppsala in March 2026?', 0, '["6,31 m","6,29 m","6,30 m"]'::jsonb, '["6.31 m","6.29 m","6.30 m"]'::jsonb),
  ('yq26-012', 'year_quiz', 'Vilket land vann ishockey-VM för herrar 2026?', 'Which country won the 2026 men''s Ice Hockey World Championship?', 2, '["Schweiz","Sverige","Finland"]'::jsonb, '["Switzerland","Sweden","Finland"]'::jsonb),
  ('yq26-013', 'year_quiz', 'Vilket land vann Eurovision Song Contest 2026?', 'Which country won the Eurovision Song Contest 2026?', 1, '["Israel","Bulgarien","Rumänien"]'::jsonb, '["Israel","Bulgaria","Romania"]'::jsonb),
  ('yq26-014', 'year_quiz', 'I vilken stad hölls Eurovision Song Contest 2026?', 'In which city was the Eurovision Song Contest 2026 held?', 2, '["Basel","Malmö","Wien"]'::jsonb, '["Basel","Malmö","Vienna"]'::jsonb),
  ('yq26-015', 'year_quiz', 'Vem vann Melodifestivalen 2026?', 'Who won Melodifestivalen 2026?', 2, '["Greczula","A-Teens","Felicia"]'::jsonb, '["Greczula","A-Teens","Felicia"]'::jsonb),
  ('yq26-016', 'year_quiz', 'På vilken plats slutade Sverige i finalen av Eurovision Song Contest 2026?', 'Where did Sweden finish in the final of the Eurovision Song Contest 2026?', 2, '["4:a","9:a","20:e"]'::jsonb, '["4th","9th","20th"]'::jsonb),
  ('yq26-017', 'year_quiz', 'Vilken film vann en Oscar för bästa film på galan i mars 2026?', 'Which film won the Oscar for Best Picture at the ceremony in March 2026?', 0, '["One Battle After Another","Sinners","Hamnet"]'::jsonb, '["One Battle After Another","Sinners","Hamnet"]'::jsonb),
  ('yq26-018', 'year_quiz', 'Vem vann en Oscar för bästa kvinnliga huvudroll 2026, för filmen ”Hamnet”?', 'Who won the 2026 Oscar for Best Actress, for the film "Hamnet"?', 0, '["Jessie Buckley","Emma Stone","Renate Reinsve"]'::jsonb, '["Jessie Buckley","Emma Stone","Renate Reinsve"]'::jsonb),
  ('yq26-019', 'year_quiz', 'Vilken film vann en Oscar för bästa animerade film 2026 – och för bästa sång med ”Golden”?', 'Which film won the 2026 Oscar for Best Animated Feature, and Best Original Song with "Golden"?', 1, '["Zootropolis 2","KPop Demon Hunters","Elio"]'::jsonb, '["Zootopia 2","KPop Demon Hunters","Elio"]'::jsonb),
  ('yq26-020', 'year_quiz', 'Vilken film vann Guldbaggen för bästa film på galan i januari 2026?', 'Which film won the Guldbagge award for Best Film at the ceremony in January 2026?', 0, '["Eagles of the Republic","Hemmet","Kevlarsjäl"]'::jsonb, '["Eagles of the Republic","Hemmet","Kevlarsjäl"]'::jsonb),
  ('yq26-021', 'year_quiz', 'Vilken artist vann en Grammy för årets album på galan i februari 2026?', 'Which artist won the Grammy for Album of the Year at the ceremony in February 2026?', 1, '["Kendrick Lamar","Bad Bunny","Lady Gaga"]'::jsonb, '["Kendrick Lamar","Bad Bunny","Lady Gaga"]'::jsonb),
  ('yq26-022', 'year_quiz', 'Vilken serie vann en Emmy för bästa dramaserie i september 2026?', 'Which show won the Emmy for Outstanding Drama Series in September 2026?', 1, '["Pluribus","The Pitt","Paradise"]'::jsonb, '["Pluribus","The Pitt","Paradise"]'::jsonb),
  ('yq26-023', 'year_quiz', 'För vilken film vann Michael B. Jordan en Oscar för bästa manliga huvudroll 2026?', 'For which film did Michael B. Jordan win the 2026 Oscar for Best Actor?', 0, '["Sinners","One Battle After Another","Marty Supreme"]'::jsonb, '["Sinners","One Battle After Another","Marty Supreme"]'::jsonb),
  ('yq26-024', 'year_quiz', 'Vem är SVT:s julvärd 2026?', 'Who is the Christmas Eve host on Swedish television (SVT) in 2026?', 2, '["Petra Mede","David Sundin","Carina Bergfeldt"]'::jsonb, '["Petra Mede","David Sundin","Carina Bergfeldt"]'::jsonb),
  ('yq26-025', 'year_quiz', 'Vilket parti blev störst i riksdagsvalet 2026?', 'Which party became the largest in Sweden''s 2026 general election?', 1, '["Moderaterna","Socialdemokraterna","Sverigedemokraterna"]'::jsonb, '["The Moderates","The Social Democrats","The Sweden Democrats"]'::jsonb),
  ('yq26-026', 'year_quiz', 'Hur högt var valdeltagandet i riksdagsvalet 2026?', 'What was the turnout in Sweden''s 2026 general election?', 2, '["79,9 %","82,4 %","84,9 %"]'::jsonb, '["79.9%","82.4%","84.9%"]'::jsonb),
  ('yq26-027', 'year_quiz', 'Vilket datum hölls riksdagsvalet 2026?', 'On what date was Sweden''s 2026 general election held?', 0, '["13 september","6 september","20 september"]'::jsonb, '["13 September","6 September","20 September"]'::jsonb),
  ('yq26-028', 'year_quiz', 'Vem valdes till statsminister av riksdagen den 30 november 2026?', 'Who did the Swedish parliament elect as prime minister on 30 November 2026?', 0, '["Ulf Kristersson","Magdalena Andersson","Elisabeth Thand Ringqvist"]'::jsonb, '["Ulf Kristersson","Magdalena Andersson","Elisabeth Thand Ringqvist"]'::jsonb),
  ('yq26-029', 'year_quiz', 'Vilken ny regel började gälla i alla svenska grundskolor den 1 augusti 2026?', 'Which new rule came into force in all Swedish compulsory schools on 1 August 2026?', 0, '["Mobilförbud","Skoluniform","Lördagsskola"]'::jsonb, '["A mobile phone ban","School uniforms","School on Saturdays"]'::jsonb),
  ('yq26-030', 'year_quiz', 'Hur många år fyllde kung Carl XVI Gustaf den 30 april 2026?', 'How old did King Carl XVI Gustaf turn on 30 April 2026?', 2, '["70","75","80"]'::jsonb, '["70","75","80"]'::jsonb),
  ('yq26-031', 'year_quiz', 'Vad firade kungen och drottning Silvia i juni 2026?', 'What did the King and Queen Silvia celebrate in June 2026?', 2, '["Silverbröllop","Diamantbröllop","Guldbröllop"]'::jsonb, '["Their silver wedding (25 years)","Their diamond wedding (60 years)","Their golden wedding (50 years)"]'::jsonb),
  ('yq26-032', 'year_quiz', 'Vilket svenskt hantverk fick i november 2026 skyddad geografisk beteckning i EU?', 'Which Swedish craft product was given protected geographical indication in the EU in November 2026?', 0, '["Dalahästen","Orreforsglaset","Höganäskeramiken"]'::jsonb, '["The Dala horse","Orrefors glass","Höganäs ceramics"]'::jsonb),
  ('yq26-033', 'year_quiz', 'Vad toppade Googles lista över årets söktrender i Sverige 2026?', 'What topped Google''s list of the year''s trending searches in Sweden in 2026?', 1, '["Vinter-OS","Fotbolls-VM","Riksdagsvalet"]'::jsonb, '["The Winter Olympics","The football World Cup","The general election"]'::jsonb),
  ('yq26-034', 'year_quiz', 'Vad utsåg HUI Research till årets julklapp 2026?', 'What did HUI Research name Sweden''s Christmas gift of the year 2026?', 2, '["Vuxenleksaken","AI-assistenten","Startnumret till ett motionslopp"]'::jsonb, '["The toy for grown-ups","The AI assistant","A race bib for a fun run"]'::jsonb),
  ('yq26-035', 'year_quiz', 'Vilket lag vann fotbollsallsvenskan 2026 och tog sitt första SM-guld?', 'Which team won Allsvenskan in 2026, its first Swedish football championship?', 1, '["Hammarby","IK Sirius","Mjällby AIF"]'::jsonb, '["Hammarby","IK Sirius","Mjällby AIF"]'::jsonb),
  ('yq26-036', 'year_quiz', 'I vilken sport vann Sverige JVM-guld i januari 2026 – det första sedan 2012?', 'In which sport did Sweden win the World Junior Championship in January 2026, its first since 2012?', 1, '["Handboll","Ishockey","Innebandy"]'::jsonb, '["Handball","Ice hockey","Floorball"]'::jsonb),
  ('yq26-037', 'year_quiz', 'Vart flög NASA:s Artemis II med fyra astronauter i april 2026?', 'Where did NASA''s Artemis II fly its four astronauts in April 2026?', 1, '["Runt Mars","Runt månen","Runt Venus"]'::jsonb, '["Around Mars","Around the Moon","Around Venus"]'::jsonb),
  ('yq26-038', 'year_quiz', 'Artemis II slog rekordet för hur långt från jorden människor har färdats. Vilken färd hade rekordet sedan 1970?', 'Artemis II broke the record for the farthest humans have travelled from Earth. Which mission had held it since 1970?', 1, '["Apollo 8","Apollo 13","Apollo 11"]'::jsonb, '["Apollo 8","Apollo 13","Apollo 11"]'::jsonb),
  ('yq26-039', 'year_quiz', 'Jeremy Hansen i Artemis II blev den första icke-amerikanen att flyga runt månen. Vilket land kommer han från?', 'Jeremy Hansen of Artemis II became the first non-American to fly around the Moon. Which country is he from?', 1, '["Japan","Kanada","Tyskland"]'::jsonb, '["Japan","Canada","Germany"]'::jsonb),
  ('yq26-040', 'year_quiz', 'Vilken rymdsond blev i november 2026 den första att befinna sig en ljusdag från jorden?', 'Which space probe became the first to be one light-day from Earth, in November 2026?', 1, '["Voyager 2","Voyager 1","Pioneer 10"]'::jsonb, '["Voyager 2","Voyager 1","Pioneer 10"]'::jsonb),
  ('yq26-041', 'year_quiz', 'I vilket land samlades miljontals människor för att se den totala solförmörkelsen den 12 augusti 2026?', 'In which country did millions of people gather to watch the total solar eclipse on 12 August 2026?', 0, '["Spanien","Italien","Frankrike"]'::jsonb, '["Spain","Italy","France"]'::jsonb),
  ('yq26-042', 'year_quiz', 'Vilket företags börsnotering i juni 2026 gjorde Elon Musk till världens första dollarbiljonär?', 'Which company''s stock market debut in June 2026 made Elon Musk the world''s first dollar trillionaire?', 2, '["Tesla","OpenAI","SpaceX"]'::jsonb, '["Tesla","OpenAI","SpaceX"]'::jsonb),
  ('yq26-043', 'year_quiz', 'Vilket efterlängtat spel släpptes den 19 november 2026 och slog försäljningsrekord?', 'Which long-awaited video game was released on 19 November 2026 and broke sales records?', 2, '["The Elder Scrolls VI","Half-Life 3","Grand Theft Auto VI"]'::jsonb, '["The Elder Scrolls VI","Half-Life 3","Grand Theft Auto VI"]'::jsonb),
  ('yq26-044', 'year_quiz', 'Nobelpriset i fysik 2026 gick till Francis Halzen för neutrinoteleskopet IceCube. Var ligger det?', 'The 2026 Nobel Prize in Physics went to Francis Halzen for the IceCube neutrino telescope. Where is it?', 1, '["På Grönland","Vid Sydpolen","På Svalbard"]'::jsonb, '["In Greenland","At the South Pole","On Svalbard"]'::jsonb),
  ('yq26-045', 'year_quiz', 'Nobelpriset i medicin 2026 gick till optogenetiken. Vad använder man där för att styra nervceller?', 'The 2026 Nobel Prize in Medicine went to optogenetics. What does it use to control nerve cells?', 2, '["Ljud","Magnetfält","Ljus"]'::jsonb, '["Sound","Magnetic fields","Light"]'::jsonb),
  ('yq26-046', 'year_quiz', 'Vad heter NASA:s nya rymdteleskop som sköts upp den 30 augusti 2026?', 'What is the name of NASA''s new space telescope that was launched on 30 August 2026?', 2, '["Vera Rubin","Carl Sagan","Nancy Grace Roman"]'::jsonb, '["Vera Rubin","Carl Sagan","Nancy Grace Roman"]'::jsonb),
  ('yq26-047', 'year_quiz', 'Vad heter Apples första vikbara iPhone, som presenterades i september 2026?', 'What is the name of Apple''s first foldable iPhone, unveiled in September 2026?', 2, '["iPhone Fold","iPhone Flip","iPhone Duo"]'::jsonb, '["iPhone Fold","iPhone Flip","iPhone Duo"]'::jsonb),
  ('yq26-048', 'year_quiz', 'Vilken AI-chef utsåg tidningen Time till Person of the Year 2026?', 'Which AI boss did Time magazine name Person of the Year 2026?', 0, '["Dario Amodei","Sam Altman","Elon Musk"]'::jsonb, '["Dario Amodei","Sam Altman","Elon Musk"]'::jsonb),
  ('yq26-049', 'year_quiz', 'Vem fick Nobels fredspris 2026?', 'Who was awarded the 2026 Nobel Peace Prize?', 2, '["António Guterres","Julia Navalnaja","Navi Pillay"]'::jsonb, '["António Guterres","Yulia Navalnaya","Navi Pillay"]'::jsonb),
  ('yq26-050', 'year_quiz', 'Vem fick Nobelpriset i litteratur 2026?', 'Who was awarded the 2026 Nobel Prize in Literature?', 2, '["Margaret Atwood","Haruki Murakami","Anne Carson"]'::jsonb, '["Margaret Atwood","Haruki Murakami","Anne Carson"]'::jsonb),
  ('yq26-051', 'year_quiz', 'Vilket land införde euron den 1 januari 2026?', 'Which country adopted the euro on 1 January 2026?', 1, '["Rumänien","Bulgarien","Polen"]'::jsonb, '["Romania","Bulgaria","Poland"]'::jsonb),
  ('yq26-052', 'year_quiz', 'Vem tillträdde som ny chef för USA:s centralbank Federal Reserve i maj 2026?', 'Who took over as the new chair of the US Federal Reserve in May 2026?', 2, '["Jerome Powell","Kevin Hassett","Kevin Warsh"]'::jsonb, '["Jerome Powell","Kevin Hassett","Kevin Warsh"]'::jsonb),
  ('yq26-053', 'year_quiz', 'Hur gick mellanårsvalet till USA:s kongress i november 2026?', 'What was the result of the US midterm elections to Congress in November 2026?', 0, '["Demokraterna vann båda kamrarna","Republikanerna behöll båda kamrarna","Demokraterna vann bara representanthuset"]'::jsonb, '["The Democrats won both chambers","The Republicans kept both chambers","The Democrats won only the House"]'::jsonb),
  ('yq26-054', 'year_quiz', 'Vem efterträdde Keir Starmer som Storbritanniens premiärminister i juli 2026?', 'Who succeeded Keir Starmer as UK prime minister in July 2026?', 0, '["Andy Burnham","Wes Streeting","Angela Rayner"]'::jsonb, '["Andy Burnham","Wes Streeting","Angela Rayner"]'::jsonb),
  ('yq26-055', 'year_quiz', 'Vem blev Ungerns premiärminister i maj 2026, efter Viktor Orbáns 16 år vid makten?', 'Who became Hungary''s prime minister in May 2026, after Viktor Orbán''s 16 years in power?', 1, '["Gergely Karácsony","Péter Magyar","Klára Dobrev"]'::jsonb, '["Gergely Karácsony","Péter Magyar","Klára Dobrev"]'::jsonb),
  ('yq26-056', 'year_quiz', 'Vilken kyrka blev världens högsta när dess mittersta torn stod klart i februari 2026?', 'Which church became the tallest in the world when its central tower was completed in February 2026?', 1, '["Kölnerdomen","Sagrada Família i Barcelona","Notre-Dame i Paris"]'::jsonb, '["Cologne Cathedral","Sagrada Família in Barcelona","Notre-Dame in Paris"]'::jsonb),
  ('yq26-057', 'year_quiz', 'I vilket land hölls FN:s klimatmöte COP31 i november 2026?', 'In which country was the UN climate conference COP31 held in November 2026?', 2, '["Brasilien","Azerbajdzjan","Turkiet"]'::jsonb, '["Brazil","Azerbaijan","Turkey"]'::jsonb),
  ('yq26-058', 'year_quiz', 'Hur många år sedan självständighetsförklaringen firade USA den 4 juli 2026?', 'How many years since the Declaration of Independence did the USA celebrate on 4 July 2026?', 1, '["200","250","225"]'::jsonb, '["200","250","225"]'::jsonb),
  ('yq26-059', 'year_quiz', 'Vem fortsatte som Danmarks statsminister när landet fick ny regering i juni 2026?', 'Who stayed on as Denmark''s prime minister when the country got a new government in June 2026?', 1, '["Lars Løkke Rasmussen","Mette Frederiksen","Troels Lund Poulsen"]'::jsonb, '["Lars Løkke Rasmussen","Mette Frederiksen","Troels Lund Poulsen"]'::jsonb),
  ('yq26-060', 'year_quiz', 'Fotbolls-VM 2026 spelades i tre länder. Vilket av de här var inte värdland?', 'The 2026 football World Cup was played in three countries. Which of these was not a host?', 2, '["USA","Kanada","Brasilien"]'::jsonb, '["USA","Canada","Brazil"]'::jsonb)
on conflict (id) do update
  set text_sv = excluded.text_sv, text_en = excluded.text_en, answer = excluded.answer,
      options_sv = excluded.options_sv, options_en = excluded.options_en;
