const OpenAI = require('openai');
const { resumeZodSchema, openAIJsonSchema } = require('./resumeSchema');

function mockResume(candidate, targetJobTitle) {
  return {
    personal_info: {
      full_name: candidate.user.full_name || '', email: candidate.user.email || '', phone: candidate.user.phone || '',
      location: candidate.user.location || '', headline: targetJobTitle || candidate.user.headline || '',
      linkedin_url: candidate.linkedin?.profile_url || '', github_url: candidate.github?.profile_url || ''
    },
    summary: candidate.user.summary || `Candidate targeting ${targetJobTitle || 'a professional role'} with experience represented in the supplied profile data.`,
    skills: {
      core: candidate.linkedin?.skills || [],
      tools_and_technologies: [...new Set((candidate.projects || []).flatMap(p => p.tech_stack || []))],
      soft_skills: []
    },
    experience: (candidate.linkedin?.experience || []).map(e => ({
      title: e.title || '', company: e.company || '', location: e.location || '', start_date: e.start_date || '', end_date: e.end_date || '', bullets: e.description ? [e.description] : []
    })),
    projects: (candidate.projects || []).map(p => ({ name:p.name || '', tech_stack:p.tech_stack || [], bullets:p.highlights?.length ? p.highlights : (p.description ? [p.description] : []), link:p.live_url || p.repo_url || '' })),
    certifications: (candidate.certificates || []).map(c => ({ title:c.title || '', issuing_org:c.issuing_org || '', date:c.issue_date || '', credential_url:c.credential_url || '' })),
    education: (candidate.linkedin?.education || []).map(e => ({ school:e.school || '', degree:e.degree || '', field:e.field || '', years:[e.start_year,e.end_year].filter(Boolean).join(' - ') })),
    achievements: (candidate.achievements || []).map(a => [a.title, a.description, a.impact_metric].filter(Boolean).join(' — '))
  };
}

async function generateResume({ systemPrompt, userPrompt, candidate, targetJobTitle }) {
  if (process.env.MOCK_LLM === 'true') {
    return { resume: resumeZodSchema.parse(mockResume(candidate, targetJobTitle)), model: 'mock' };
  }

  if (!process.env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY is required when MOCK_LLM=false');

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || 'gpt-5.6-luna',
    input: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ],
    text: {
      format: {
        type: 'json_schema',
        name: 'resume',
        strict: true,
        schema: openAIJsonSchema
      }
    }
  });

  const parsed = JSON.parse(response.output_text);
  return { resume: resumeZodSchema.parse(parsed), model: process.env.OPENAI_MODEL || 'gpt-5.6-luna' };
}

module.exports = { generateResume };
