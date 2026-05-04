-- Plumbing jobs table for Savvy Plumb
-- Run this in the Supabase SQL editor.

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'pending',
  created_at timestamptz default now()
);

alter table public.jobs enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'jobs'
      and policyname = 'Users see their jobs'
  ) then
    create policy "Users see their jobs"
      on public.jobs
      for select
      using ( auth.uid() = user_id );
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'jobs'
      and policyname = 'Users manage their jobs'
  ) then
    create policy "Users manage their jobs"
      on public.jobs
      for all
      using ( auth.uid() = user_id );
  end if;
end
$$;

