-- Enable pgvector extension for embeddings
create extension if not exists vector;

-- Students table
create table students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique,
  education text,
  linkedin_raw_text text,
  github_url text,
  embedding vector(384),
  created_at timestamptz default now()
);

-- Master skills list
create table skills (
  id uuid primary key default gen_random_uuid(),
  name text unique not null
);

-- Student <-> Skills (many-to-many)
create table student_skills (
  student_id uuid references students(id) on delete cascade,
  skill_id uuid references skills(id) on delete cascade,
  primary key (student_id, skill_id)
);

-- Student's GitHub projects
create table projects (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  name text not null,
  description text,
  tech_stack text,
  url text
);

-- Internships (PM Internship Scheme listings)
create table internships (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  company text,
  description text,
  location text,
  embedding vector(384),
  created_at timestamptz default now()
);

-- Internship <-> Skills (many-to-many)
create table internship_skills (
  internship_id uuid references internships(id) on delete cascade,
  skill_id uuid references skills(id) on delete cascade,
  primary key (internship_id, skill_id)
);

-- AI-generated recommendations
create table recommendations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  internship_id uuid references internships(id) on delete cascade,
  match_score float not null,
  explanation text,
  created_at timestamptz default now()
);

-- Applications
create table applications (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  internship_id uuid references internships(id) on delete cascade,
  status text default 'applied',
  applied_at timestamptz default now()
);