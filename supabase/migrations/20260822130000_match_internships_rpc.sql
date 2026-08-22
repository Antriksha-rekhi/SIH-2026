-- Vector similarity matching function
create or replace function match_internships(student_vector vector(384), match_threshold float)
returns table (
  internship_id uuid,
  title text,
  company text,
  location text,
  similarity float
)
language sql as $$
  select 
    id as internship_id, 
    title, 
    company, 
    location, 
    1 - (embedding <=> student_vector) as similarity
  from internships
  where 1 - (embedding <=> student_vector) >= match_threshold
  order by similarity desc;
$$;