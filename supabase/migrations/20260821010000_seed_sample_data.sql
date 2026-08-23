-- Sample skills
insert into skills (name) values
('Python'), ('JavaScript'), ('React'), ('Node.js'), ('FastAPI'),
('Machine Learning'), ('SQL'), ('PostgreSQL'), ('Data Analysis'),
('Java'), ('C++'), ('HTML/CSS'), ('Git'), ('Docker'),
('TensorFlow'), ('Communication'), ('Excel'), ('Cloud Computing'),
('REST APIs'), ('UI/UX Design');

-- Sample internships
insert into internships (title, company, description, location) values
('Software Development Intern', 'Infosys', 'Work on backend systems using Java and SQL databases', 'Bangalore'),
('Data Science Intern', 'TCS', 'Analyze datasets and build ML models for business insights', 'Mumbai'),
('Frontend Developer Intern', 'Wipro', 'Build responsive web interfaces using React', 'Pune'),
('Cloud Engineering Intern', 'HCL', 'Deploy and manage applications on cloud platforms', 'Noida'),
('AI Research Intern', 'Tech Mahindra', 'Research and prototype ML models for NLP tasks', 'Hyderabad'),
('Full Stack Developer Intern', 'Capgemini', 'Build end-to-end web apps using Node.js and React', 'Chennai'),
('Backend Developer Intern', 'Accenture', 'Design REST APIs using FastAPI and PostgreSQL', 'Bangalore'),
('Data Analyst Intern', 'IBM', 'Create dashboards and reports using Excel and SQL', 'Delhi'),
('DevOps Intern', 'Cognizant', 'Automate deployments using Docker and CI/CD pipelines', 'Pune'),
('UI/UX Design Intern', 'Zoho', 'Design user interfaces and improve product usability', 'Chennai'),
('Machine Learning Intern', 'Mindtree', 'Train and evaluate ML models for prediction tasks', 'Mumbai'),
('Software Testing Intern', 'L&T Infotech', 'Write test cases and automate testing workflows', 'Bangalore');

-- Link internships to required skills
insert into internship_skills (internship_id, skill_id)
select i.id, s.id from internships i, skills s
where (i.title = 'Software Development Intern' and s.name in ('Java', 'SQL', 'Git'))
   or (i.title = 'Data Science Intern' and s.name in ('Python', 'Machine Learning', 'Data Analysis'))
   or (i.title = 'Frontend Developer Intern' and s.name in ('React', 'JavaScript', 'HTML/CSS'))
   or (i.title = 'Cloud Engineering Intern' and s.name in ('Cloud Computing', 'Docker', 'Python'))
   or (i.title = 'AI Research Intern' and s.name in ('Machine Learning', 'TensorFlow', 'Python'))
   or (i.title = 'Full Stack Developer Intern' and s.name in ('Node.js', 'React', 'JavaScript'))
   or (i.title = 'Backend Developer Intern' and s.name in ('FastAPI', 'PostgreSQL', 'Python'))
   or (i.title = 'Data Analyst Intern' and s.name in ('Excel', 'SQL', 'Data Analysis'))
   or (i.title = 'DevOps Intern' and s.name in ('Docker', 'Git', 'Cloud Computing'))
   or (i.title = 'UI/UX Design Intern' and s.name in ('UI/UX Design', 'Communication'))
   or (i.title = 'Machine Learning Intern' and s.name in ('Machine Learning', 'Python', 'TensorFlow'))
   or (i.title = 'Software Testing Intern' and s.name in ('Java', 'Git', 'Communication'));

-- Sample test students
insert into students (name, email, education) values
('Test Student One', 'test1@example.com', 'B.Tech CSE, 2nd year'),
('Test Student Two', 'test2@example.com', 'B.Tech IT, 3rd year');

-- Link test students to skills
insert into student_skills (student_id, skill_id)
select st.id, s.id from students st, skills s
where (st.name = 'Test Student One' and s.name in ('Python', 'React', 'JavaScript', 'Git'))
   or (st.name = 'Test Student Two' and s.name in ('Java', 'SQL', 'Machine Learning', 'Data Analysis'));