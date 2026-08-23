const { z } = require('zod');

const resumeZodSchema = z.object({
  personal_info: z.object({
    full_name: z.string(),
    email: z.string(),
    phone: z.string(),
    location: z.string(),
    headline: z.string(),
    linkedin_url: z.string(),
    github_url: z.string()
  }),
  summary: z.string(),
  skills: z.object({
    core: z.array(z.string()),
    tools_and_technologies: z.array(z.string()),
    soft_skills: z.array(z.string())
  }),
  experience: z.array(z.object({
    title: z.string(), company: z.string(), location: z.string(),
    start_date: z.string(), end_date: z.string(), bullets: z.array(z.string())
  })),
  projects: z.array(z.object({
    name: z.string(), tech_stack: z.array(z.string()), bullets: z.array(z.string()), link: z.string()
  })),
  certifications: z.array(z.object({
    title: z.string(), issuing_org: z.string(), date: z.string(), credential_url: z.string()
  })),
  education: z.array(z.object({
    school: z.string(), degree: z.string(), field: z.string(), years: z.string()
  })),
  achievements: z.array(z.string())
});

const openAIJsonSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    personal_info: {
      type: 'object', additionalProperties: false,
      properties: {
        full_name: { type: 'string' }, email: { type: 'string' }, phone: { type: 'string' },
        location: { type: 'string' }, headline: { type: 'string' }, linkedin_url: { type: 'string' }, github_url: { type: 'string' }
      }, required: ['full_name','email','phone','location','headline','linkedin_url','github_url']
    },
    summary: { type: 'string' },
    skills: {
      type: 'object', additionalProperties: false,
      properties: {
        core: { type: 'array', items: { type: 'string' } },
        tools_and_technologies: { type: 'array', items: { type: 'string' } },
        soft_skills: { type: 'array', items: { type: 'string' } }
      }, required: ['core','tools_and_technologies','soft_skills']
    },
    experience: { type: 'array', items: { type: 'object', additionalProperties: false, properties: {
      title: { type:'string' }, company: { type:'string' }, location: { type:'string' }, start_date: { type:'string' }, end_date: { type:'string' }, bullets: { type:'array', items:{type:'string'} }
    }, required:['title','company','location','start_date','end_date','bullets'] } },
    projects: { type: 'array', items: { type: 'object', additionalProperties: false, properties: {
      name:{type:'string'}, tech_stack:{type:'array',items:{type:'string'}}, bullets:{type:'array',items:{type:'string'}}, link:{type:'string'}
    }, required:['name','tech_stack','bullets','link'] } },
    certifications: { type:'array', items:{ type:'object', additionalProperties:false, properties:{ title:{type:'string'}, issuing_org:{type:'string'}, date:{type:'string'}, credential_url:{type:'string'} }, required:['title','issuing_org','date','credential_url'] } },
    education: { type:'array', items:{ type:'object', additionalProperties:false, properties:{ school:{type:'string'}, degree:{type:'string'}, field:{type:'string'}, years:{type:'string'} }, required:['school','degree','field','years'] } },
    achievements: { type:'array', items:{type:'string'} }
  },
  required: ['personal_info','summary','skills','experience','projects','certifications','education','achievements']
};

module.exports = { resumeZodSchema, openAIJsonSchema };
