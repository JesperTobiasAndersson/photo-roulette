-- Play counter: how many games are started per day, per game and per way of playing
-- (room on everyone's phones, room shown on the TV, one shared phone). Nothing about the
-- visitor is stored. Read it in the Supabase dashboard: Table editor -> picklo_play_summary.
-- Safe to run more than once.

create table if not exists public.picklo_play_counts (
  day date not null default current_date,
  game text not null,
  kind text not null check (kind in ('room', 'tv', 'local')),
  plays integer not null default 0,
  primary key (day, game, kind)
);
alter table public.picklo_play_counts enable row level security;
revoke all on public.picklo_play_counts from anon, authenticated;

create or replace function public.picklo_count(p_game text, p_kind text)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_kind not in ('room', 'tv', 'local') then return; end if;
  if p_game not in ('picklo', 'mafia', 'imposter', 'chicago', 'music-quiz', 'trivia', 'most-likely',
                    'closest-wins', 'charades', 'quiz-2026', 'copycat') then return; end if;
  insert into public.picklo_play_counts (day, game, kind, plays) values (current_date, p_game, p_kind, 1)
  on conflict (day, game, kind) do update set plays = public.picklo_play_counts.plays + 1;
end;
$$;
revoke execute on function public.picklo_count(text, text) from public;
grant execute on function public.picklo_count(text, text) to anon, authenticated;

-- One row per game: started games the last 7 and 30 days and in total.
create or replace view public.picklo_play_summary with (security_invoker = true) as
select game,
       coalesce(sum(plays) filter (where day > current_date - 7), 0)::int as last_7_days,
       coalesce(sum(plays) filter (where day > current_date - 30), 0)::int as last_30_days,
       sum(plays)::int as total,
       coalesce(sum(plays) filter (where kind = 'room'), 0)::int as rooms,
       coalesce(sum(plays) filter (where kind = 'tv'), 0)::int as tv,
       coalesce(sum(plays) filter (where kind = 'local'), 0)::int as one_phone
  from public.picklo_play_counts
 group by game
 order by last_30_days desc;
revoke all on public.picklo_play_summary from anon, authenticated;
