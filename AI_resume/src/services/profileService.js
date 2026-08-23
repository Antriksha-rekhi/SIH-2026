const { query } = require('../config/db');

async function getCandidate(userId) {
  const userResult = await query('SELECT * FROM users WHERE id = $1', [userId]);
  if (!userResult.rows[0]) throw new Error('User not found');

  const [github, linkedin, certificates, achievements, projects] = await Promise.all([
    query('SELECT * FROM github_profiles WHERE user_id = $1 ORDER BY fetched_at DESC LIMIT 1', [userId]),
    query('SELECT * FROM linkedin_profiles WHERE user_id = $1 ORDER BY fetched_at DESC LIMIT 1', [userId]),
    query('SELECT * FROM certificates WHERE user_id = $1 ORDER BY issue_date DESC NULLS LAST', [userId]),
    query('SELECT * FROM achievements WHERE user_id = $1 ORDER BY date_achieved DESC NULLS LAST', [userId]),
    query('SELECT * FROM projects WHERE user_id = $1', [userId])
  ]);

  return {
    user: userResult.rows[0],
    github: github.rows[0] || null,
    linkedin: linkedin.rows[0] || null,
    certificates: certificates.rows,
    achievements: achievements.rows,
    projects: projects.rows
  };
}

module.exports = { getCandidate };
