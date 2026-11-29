-- Usage stats kept for good: counts only, no phone or connection IDs.
-- Applied to the live project on 29.11.26 (usage_stats + usage_stats_recipes_made).
create table if not exists public.stats_daily (day date not null, what text not null, n integer not null default 0, primary key (day, what));
create table if not exists public.stats_people (day date primary key, phones integer not null default 0);
alter table public.stats_daily enable row level security;
alter table public.stats_people enable row level security;
-- log_stat(p_what, p_n) adds to a daily count; log_recipe(p_mode, p_new) counts a recipe go,
-- a first-time phone, and today's distinct phones from the short-lived goes table.
-- stats_summary is one row per day. See the live database for the full definitions.
