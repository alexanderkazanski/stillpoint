-- Stillpoint sessions table. Run once in the project's SQL editor.
create table if not exists public.breath_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  technique text not null,
  cycles int not null,
  target_cycles int not null,
  seconds int not null,
  calm_before smallint,
  calm_after smallint,
  completed boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.breath_sessions enable row level security;

create policy "breath_sessions_select_own" on public.breath_sessions
  for select to authenticated using (auth.uid() = user_id);
create policy "breath_sessions_insert_own" on public.breath_sessions
  for insert to authenticated with check (auth.uid() = user_id);
create policy "breath_sessions_delete_own" on public.breath_sessions
  for delete to authenticated using (auth.uid() = user_id);

create index if not exists breath_sessions_user_time
  on public.breath_sessions (user_id, created_at desc);
