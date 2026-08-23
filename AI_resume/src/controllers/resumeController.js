const { query } = require('../config/db');
const { getCandidate } = require('../services/profileService');
const { SYSTEM_PROMPT, buildUserPrompt } = require('../services/prompts');
const { generateResume } = require('../services/llm');

async function generate(req, res, next) {
  try {
    const { user_id, target_job_title, target_industry, tone = 'professional', additional_instructions = '', template_style = 'modern' } = req.body;
    if (!user_id) return res.status(400).json({ message: 'user_id is required' });

    const candidate = await getCandidate(user_id);
    const request = await query(`INSERT INTO resume_requests (user_id,target_job_title,target_industry,tone,additional_instructions,status) VALUES ($1,$2,$3,$4,$5,'processing') RETURNING *`, [user_id,target_job_title,target_industry,tone,additional_instructions]);

    try {
      const userPrompt = buildUserPrompt({ target_job_title, target_industry, tone, additional_instructions, candidate });
      const { resume, model } = await generateResume({ systemPrompt: SYSTEM_PROMPT, userPrompt, candidate, targetJobTitle: target_job_title });
      const versionResult = await query('SELECT COALESCE(MAX(version),0)+1 AS next_version FROM resumes WHERE user_id=$1', [user_id]);
      const version = Number(versionResult.rows[0].next_version);
      const saved = await query(`INSERT INTO resumes (user_id,request_id,version,template_style,ai_model_used,generated_json) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`, [user_id,request.rows[0].id,version,template_style,model,JSON.stringify(resume)]);
      await query(`UPDATE resume_requests SET status='done' WHERE id=$1`, [request.rows[0].id]);
      return res.status(201).json({ request_id: request.rows[0].id, resume: saved.rows[0] });
    } catch (err) {
      await query(`UPDATE resume_requests SET status='failed' WHERE id=$1`, [request.rows[0].id]);
      throw err;
    }
  } catch (err) { next(err); }
}

async function list(req, res, next) {
  try {
    const { user_id } = req.params;
    const result = await query('SELECT id,request_id,version,template_style,ai_model_used,generated_json,created_at FROM resumes WHERE user_id=$1 ORDER BY created_at DESC', [user_id]);
    res.json(result.rows);
  } catch (err) { next(err); }
}

module.exports = { generate, list };
