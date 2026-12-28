-- A push to the owner's phone when a MemeMatch game starts (via ntfy.sh).
-- What is sent: the game's name and how many players there are. No names, no photos, no room code.
-- The channel name is a secret kept in picklo_private (set by hand in the SQL editor, never in
-- the repository). Without it, or without the pg_net extension, nothing is sent.

create table if not exists public.picklo_private (
  key text primary key,
  value text not null
);
alter table public.picklo_private enable row level security;
revoke all on public.picklo_private from anon, authenticated;

do $$
begin
  create extension if not exists pg_net;
exception when others then
  raise notice 'pg_net is not available here: no notifications will be sent';
end
$$;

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
      if v_topic is not null and exists (
        select 1 from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace
         where n.nspname = 'net' and p.proname = 'http_post'
      ) then
        select count(*) into v_players from public.players where room_id = new.id;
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

drop trigger if exists memematch_notify_started on public.rooms;
create trigger memematch_notify_started after update of phase on public.rooms
for each row execute function public.memematch_notify_started();
