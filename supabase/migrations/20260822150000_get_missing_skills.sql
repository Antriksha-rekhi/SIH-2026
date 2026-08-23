-- Stored procedure to calculate missing skills between a student and an internship
create or replace function get_missing_skills(p_student_id uuid, p_internship_id uuid)
returns table (
  skill_id uuid,
  skill_name text
)
language sql as $$
  select s.id as skill_id, s.name as skill_name
  from internship_skills ins
  join skills s on ins.skill_id = s.id
  where ins.internship_id = p_internship_id
  and ins.skill_id not in (
    select skill_id from student_skills where student_id = p_student_id
  );
$$;