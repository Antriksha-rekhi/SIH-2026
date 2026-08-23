const SYSTEM_PROMPT = `You are an expert resume writer and ATS optimization specialist.
You will receive structured candidate data and a target role.
Use ONLY facts present in the candidate data. Never invent companies, dates, degrees, metrics, tools, or achievements.
Prioritize evidence relevant to the target role. Use concise action-verb-led bullets and quantify impact only when the input contains a number.
Keep each bullet approximately 20 words or fewer. Rank technical skills by relevance to the target role.
Write a 2-3 sentence professional summary. Missing information must be represented by an empty string or empty array; never fabricate it.
Return only the requested structured JSON.`;

function buildUserPrompt({ target_job_title, target_industry, tone, additional_instructions, candidate }) {
  return `Generate a resume for the following candidate.

TARGET ROLE: ${target_job_title || ''}
TARGET INDUSTRY: ${target_industry || ''}
TONE: ${tone || 'professional'}
ADDITIONAL INSTRUCTIONS: ${additional_instructions || ''}

CANDIDATE DATA (JSON):
${JSON.stringify(candidate, null, 2)}`;
}

module.exports = { SYSTEM_PROMPT, buildUserPrompt };
