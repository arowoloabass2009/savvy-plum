# Savvy Plumb

Professional plumbing solutions web app built with React, TypeScript, and Vite.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Pages

- **Splash** (`/`) – Landing page with Sign In and Create Account buttons
- **Login** (`/login`) – User authentication
- **Sign Up** (`/signup`) – New user registration

## Supabase integration

This app uses [Supabase](https://supabase.com) for authentication and data.

### Client setup

The Supabase client is created in `src/lib/supabaseClient.ts`:

```ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vniwufxstumcdngbkubh.supabase.co'
const supabaseAnonKey = '<your anon key>'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

For production, move the URL/key into Vite env variables.

### Example SQL: profiles table

Run this in the Supabase SQL editor to create a basic `profiles` table for user metadata:

```sql
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text unique,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Public read profiles"
  on public.profiles
  for select
  using ( true );

create policy "Users manage their own profile"
  on public.profiles
  for all
  using ( auth.uid() = id );
```
