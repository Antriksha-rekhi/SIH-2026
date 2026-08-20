create table students (
    id uuid primary key default gen_random_uuid(),
    name text,
    education text,
    career_goal text,
    location text,
    github_url text
);

create table internships (
    id bigint generated always as identity primary key,
    company text not null,
    title text not null,
    description text,
    location text,
    sector text,
    duration text,
    stipend text,
    eligibility text
);

create table recommendations (
    id bigint generated always as identity primary key,
    student_id uuid references students(id),
    internship_id bigint references internships(id),
    match_score numeric,
    reason text
);