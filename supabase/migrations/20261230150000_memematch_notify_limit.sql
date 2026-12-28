-- The MemeMatch push cannot be used to flood the owner's phone: at most one push per room
-- every ten minutes and twenty per hour in total, and only for games with at least two players.
-- The log holds only a room id and a time, and players cannot read or write it.

create table if not exists public.picklo_push_log (
  id bigint generated always as identity primary key,
  room_id uuid,
  sent_at timestamptz not null default now()
);
create index if not exists picklo_push_log_sent_at on public.picklo_push_log (sent_at);
alter table public.picklo_push_log enable row level security;
revoke all on public.picklo_push_log from anon, authenticated;

create or replace function public.memematch_notify_started()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_topic text;
  v_players integer;
begin
  if new.phase = 'playing' and old.phase is distinct from 'playing' then
    begin
      select value into v_topic from public.picklo_private where key = 'ntfy_topic';
      select count(*) into v_players from public.players where room_id = new.id;
      -- One start at a time looks at the log, so starts at the same moment cannot slip past the limits.
      perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('picklo_memematch_push'));
      if v_topic is not null and v_players >= 2
         and not exists (select 1 from public.picklo_push_log where room_id = new.id and sent_at > now() - interval '10 minutes')
         and (select count(*) from public.picklo_push_log where sent_at > now() - interval '1 hour') < 20
         and exists (
           select 1 from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'net' and p.proname = 'http_post') then
        delete from public.picklo_push_log where sent_at < now() - interval '2 days';
        insert into public.picklo_push_log (room_id) values (new.id);
        execute 'select net.http_post(url := $1, body := $2)'
          using 'https://ntfy.sh/',
                jsonb_build_object(
                  'topic', v_topic,
                  'title', 'MemeMatch',
                  'message', format('Ett spel har startat med %s spelare.', v_players),
                  'tags', jsonb_build_array('camera_flash'));
      end if;
    exception when others then
      null; -- a notification must never stop a game
    end;
  end if;
  return new;
end;
$$;
