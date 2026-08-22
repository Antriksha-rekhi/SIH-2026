-- User profiles linked to Supabase Auth
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text check (role in ('student', 'recruiter', 'learner')) default 'student',
  is_rural boolean default false,
  created_at timestamptz default now()
);

alter table students add column if not exists user_id uuid references auth.users(id);

-- Recruiter Feedback System
create table if not exists feedback (
  id uuid primary key default gen_random_uuid(),
  application_id uuid references applications(id) on delete cascade,
  rating int check (rating between 1 and 5),
  comments text,
  created_at timestamptz default now()
);

-- Learning Resources for Learner Dashboard
create table if not exists learning_resources (
  id uuid primary key default gen_random_uuid(),
  skill_id uuid references skills(id) on delete cascade,
  title text not null,
  provider text,
  url text not null
);