const router = require('express').Router();
const { query } = require('../config/db');

router.post('/seed', async (req, res, next) => {
  try {
    const user = (await query(`INSERT INTO users (full_name,email,phone,location,headline,summary) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT(email) DO UPDATE SET full_name=EXCLUDED.full_name RETURNING *`, ['Demo Student','demo@example.com','9876543210','Mumbai, India','B.Tech IT Student','B.Tech IT student building backend and web projects.'])).rows[0];
    await query('DELETE FROM github_profiles WHERE user_id=$1; DELETE FROM linkedin_profiles WHERE user_id=$1; DELETE FROM certificates WHERE user_id=$1; DELETE FROM achievements WHERE user_id=$1; DELETE FROM projects WHERE user_id=$1;', [user.id]);
    await query(`INSERT INTO github_profiles (user_id,username,profile_url,public_repos,followers,top_languages,contributions_last_year) VALUES ($1,$2,$3,$4,$5,$6,$7)`, [user.id,'demo-user','https://github.com/demo-user',8,25,JSON.stringify({JavaScript:45,Python:30,Cplusplus:25}),120]);
    await query(`INSERT INTO linkedin_profiles (user_id,profile_url,headline,experience,education,skills) VALUES ($1,$2,$3,$4,$5,$6)`, [user.id,'https://linkedin.com/in/demo-user','B.Tech IT Student',JSON.stringify([{title:'Software Intern',company:'Demo Tech',location:'Mumbai',start_date:'2026-05',end_date:'2026-07',description:'Built REST API endpoints for an internal web application.'}]),JSON.stringify([{school:'Demo Institute of Technology',degree:'B.Tech',field:'Information Technology',start_year:2024,end_year:2028}]),JSON.stringify(['JavaScript','Node.js','Python','REST APIs','MongoDB'])]);
    await query(`INSERT INTO projects (user_id,name,description,tech_stack,repo_url,highlights,source) VALUES ($1,$2,$3,$4,$5,$6,'github')`, [user.id,'AI Resume Builder','Backend for generating tailored resumes',['Node.js','Express','PostgreSQL','LLM'], 'https://github.com/demo-user/ai-resume-builder', JSON.stringify(['Built REST API endpoints','Designed structured resume output'])]);
    await query(`INSERT INTO certificates (user_id,title,issuing_org,issue_date,credential_url,skills,verified) VALUES ($1,$2,$3,$4,$5,$6,true)`, [user.id,'REST API Fundamentals','Demo Academy','2026-06-01','https://example.com/certificates/rest',JSON.stringify(['REST APIs','HTTP'])]);
    await query(`INSERT INTO achievements (user_id,title,description,category,date_achieved,source,impact_metric,tags) VALUES ($1,$2,$3,$4,$5,'manual',$6,$7)`, [user.id,'Hackathon Finalist','Reached the final round of a student hackathon.','award','2026-08-01','Finalist',JSON.stringify(['hackathon','software'])]);
    res.json({ message:'Demo data seeded', user_id:user.id, email:user.email });
  } catch (err) { next(err); }
});

module.exports = router;
