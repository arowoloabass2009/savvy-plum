-- Profiles table for Savvy Plumb users
-- Run this in the Supabase SQL editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text unique,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and policyname = 'Public read profiles'
  ) then
    create policy "Public read profiles"
      on public.profiles
      for select
      using ( true );
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and policyname = 'Users manage their own profile'
  ) then
    create policy "Users manage their own profile"
      on public.profiles
      for all
      using ( auth.uid() = id );
  end if;
end
$$;

