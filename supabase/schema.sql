create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  university text not null,
  major text not null,
  year_level text not null,
  bio text not null,
  location text,
  availability text not null,
  ai_summary text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  skill_name text not null,
  skill_type text not null check (skill_type in ('teach', 'learn')),
  level text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  created_at timestamp with time zone default now()
);

create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  matched_user_id uuid not null references public.profiles(id) on delete cascade,
  score integer not null check (score between 0 and 100),
  reason text not null,
  suggested_session text not null,
  suggested_message text not null,
  created_at timestamp with time zone default now(),
  unique (user_id, matched_user_id)
);

create table if not exists public.connection_requests (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  status text not null check (status in ('pending', 'accepted', 'rejected')) default 'pending',
  message text,
  created_at timestamp with time zone default now(),
  unique (sender_id, receiver_id)
);

alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.matches enable row level security;
alter table public.connection_requests enable row level security;

drop policy if exists "Profiles are publicly readable" on public.profiles;
create policy "Profiles are publicly readable"
  on public.profiles for select
  using (true);

drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Users delete own profile" on public.profiles;
create policy "Users delete own profile"
  on public.profiles for delete
  using (auth.uid() = id);

drop policy if exists "Skills are publicly readable" on public.skills;
create policy "Skills are publicly readable"
  on public.skills for select
  using (true);

drop policy if exists "Users insert own skills" on public.skills;
create policy "Users insert own skills"
  on public.skills for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own skills" on public.skills;
create policy "Users update own skills"
  on public.skills for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own skills" on public.skills;
create policy "Users delete own skills"
  on public.skills for delete
  using (auth.uid() = user_id);

drop policy if exists "Users read own matches" on public.matches;
create policy "Users read own matches"
  on public.matches for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own generated matches" on public.matches;
create policy "Users insert own generated matches"
  on public.matches for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own generated matches" on public.matches;
create policy "Users update own generated matches"
  on public.matches for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users read related connection requests" on public.connection_requests;
create policy "Users read related connection requests"
  on public.connection_requests for select
  using (auth.uid() = sender_id or auth.uid() = receiver_id);

drop policy if exists "Users insert requests as sender" on public.connection_requests;
create policy "Users insert requests as sender"
  on public.connection_requests for insert
  with check (auth.uid() = sender_id);

drop policy if exists "Receivers update requests" on public.connection_requests;
create policy "Receivers update requests"
  on public.connection_requests for update
  using (auth.uid() = receiver_id)
  with check (auth.uid() = receiver_id);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();
