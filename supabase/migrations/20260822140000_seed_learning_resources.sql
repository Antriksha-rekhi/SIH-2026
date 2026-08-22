-- Link learning resources (SWAYAM, NPTEL) to master skills
insert into learning_resources (skill_id, title, provider, url)
select id, 'Database Systems & SQL Essentials', 'NPTEL / SWAYAM', 'https://swayam.gov.in/explorer'
from skills where name = 'SQL';

insert into learning_resources (skill_id, title, provider, url)
select id, 'Programming, Data Structures & Algorithms in Python', 'IIT Madras (NPTEL)', 'https://nptel.ac.in'
from skills where name = 'Python';

insert into learning_resources (skill_id, title, provider, url)
select id, 'User Interface & UX Design Fundamentals', 'SWAYAM', 'https://swayam.gov.in'
from skills where name = 'UI/UX Design';

insert into learning_resources (skill_id, title, provider, url)
select id, 'Applied Machine Learning & AI', 'IIT Kharagpur (NPTEL)', 'https://nptel.ac.in'
from skills where name = 'Machine Learning';

insert into learning_resources (skill_id, title, provider, url)
select id, 'Modern Frontend Web Development with React', 'FreeCodeCamp', 'https://freecodecamp.org'
from skills where name = 'React';

insert into learning_resources (skill_id, title, provider, url)
select id, 'FastAPI & PostgreSQL Backend Architecture', 'OpenCourseWare', 'https://youtube.com'
from skills where name = 'FastAPI';