-- ═══════════════════════════════════════════════════════════
-- Migration: Fix RLS Policies & Permissions
-- Run this in Supabase Dashboard → SQL Editor
-- ═══════════════════════════════════════════════════════════

-- 1. Grant full access to service_role (backend uses service role key)
GRANT ALL ON TABLE students TO service_role;
GRANT ALL ON TABLE skills TO service_role;
GRANT ALL ON TABLE student_skills TO service_role;
GRANT ALL ON TABLE projects TO service_role;
GRANT ALL ON TABLE internships TO service_role;
GRANT ALL ON TABLE internship_skills TO service_role;
GRANT ALL ON TABLE applications TO service_role;
GRANT ALL ON TABLE recommendations TO service_role;
GRANT ALL ON TABLE learning_resources TO service_role;
GRANT ALL ON TABLE feedback TO service_role;
GRANT ALL ON TABLE profiles TO service_role;

-- 2. Grant sequence usage (for auto-generated IDs)
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;

-- 3. Enable RLS on all tables (don't disable it — add policies instead)
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE internships ENABLE ROW LEVEL SECURITY;
ALTER TABLE internship_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- 4. Policy: service_role bypasses ALL RLS (this is the key fix)
-- Students
DROP POLICY IF EXISTS "service_role_all_students" ON students;
CREATE POLICY "service_role_all_students" ON students
  TO service_role USING (true) WITH CHECK (true);

-- Skills
DROP POLICY IF EXISTS "service_role_all_skills" ON skills;
CREATE POLICY "service_role_all_skills" ON skills
  TO service_role USING (true) WITH CHECK (true);

-- Student Skills
DROP POLICY IF EXISTS "service_role_all_student_skills" ON student_skills;
CREATE POLICY "service_role_all_student_skills" ON student_skills
  TO service_role USING (true) WITH CHECK (true);

-- Projects
DROP POLICY IF EXISTS "service_role_all_projects" ON projects;
CREATE POLICY "service_role_all_projects" ON projects
  TO service_role USING (true) WITH CHECK (true);

-- Internships
DROP POLICY IF EXISTS "service_role_all_internships" ON internships;
CREATE POLICY "service_role_all_internships" ON internships
  TO service_role USING (true) WITH CHECK (true);

-- Internship Skills
DROP POLICY IF EXISTS "service_role_all_internship_skills" ON internship_skills;
CREATE POLICY "service_role_all_internship_skills" ON internship_skills
  TO service_role USING (true) WITH CHECK (true);

-- Applications
DROP POLICY IF EXISTS "service_role_all_applications" ON applications;
CREATE POLICY "service_role_all_applications" ON applications
  TO service_role USING (true) WITH CHECK (true);

-- Recommendations
DROP POLICY IF EXISTS "service_role_all_recommendations" ON recommendations;
CREATE POLICY "service_role_all_recommendations" ON recommendations
  TO service_role USING (true) WITH CHECK (true);

-- Learning Resources
DROP POLICY IF EXISTS "service_role_all_learning_resources" ON learning_resources;
CREATE POLICY "service_role_all_learning_resources" ON learning_resources
  TO service_role USING (true) WITH CHECK (true);

-- Feedback
DROP POLICY IF EXISTS "service_role_all_feedback" ON feedback;
CREATE POLICY "service_role_all_feedback" ON feedback
  TO service_role USING (true) WITH CHECK (true);

-- Profiles
DROP POLICY IF EXISTS "service_role_all_profiles" ON profiles;
CREATE POLICY "service_role_all_profiles" ON profiles
  TO service_role USING (true) WITH CHECK (true);

-- 5. Allow public (anon) to read internships and skills (for browsing)
DROP POLICY IF EXISTS "public_read_internships" ON internships;
CREATE POLICY "public_read_internships" ON internships
  FOR SELECT TO anon USING (true);

DROP POLICY IF EXISTS "public_read_skills" ON skills;
CREATE POLICY "public_read_skills" ON skills
  FOR SELECT TO anon USING (true);

DROP POLICY IF EXISTS "public_read_learning_resources" ON learning_resources;
CREATE POLICY "public_read_learning_resources" ON learning_resources
  FOR SELECT TO anon USING (true);

-- ═══════════════════════════════════════════════════════════
-- VERIFY: Run these queries to confirm everything works
-- ═══════════════════════════════════════════════════════════
-- SELECT * FROM students LIMIT 1;
-- SELECT * FROM skills LIMIT 5;
-- INSERT INTO skills (name) VALUES ('Test Skill') RETURNING *;
-- DELETE FROM skills WHERE name = 'Test Skill';
