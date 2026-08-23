const supabase = require('../config/supabase');
const { success, error } = require('../utils/response');

// GET /api/internships?search=&location=&skill=
async function getInternships(req, res, next) {
  try {
    const { search, location, skill } = req.query;

    // Filtering by required skill name goes through the internship_skills join table.
    if (skill) {
      const { data, error: fetchError } = await supabase
        .from('internship_skills')
        .select('internships(*), skills!inner(name)')
        .eq('skills.name', skill);

      if (fetchError) return error(res, fetchError.message, 500);

      const internships = (data || []).map((row) => row.internships).filter(Boolean);
      return success(res, internships);
    }

    let query = supabase.from('internships').select('*').order('created_at', { ascending: false });

    if (search) query = query.ilike('title', `%${search}%`);
    if (location) query = query.ilike('location', `%${location}%`);

    const { data, error: fetchError } = await query;
    if (fetchError) return error(res, fetchError.message, 500);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

// GET /api/internships/:id
async function getInternshipById(req, res, next) {
  try {
    const { id } = req.params;

    const { data: internship, error: fetchError } = await supabase
      .from('internships')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (fetchError) return error(res, fetchError.message, 500);
    if (!internship) return error(res, 'Internship not found', 404);

    const { data: skillRows, error: skillError } = await supabase
      .from('internship_skills')
      .select('skills(id, name)')
      .eq('internship_id', id);

    if (skillError) return error(res, skillError.message, 500);

    internship.skills = (skillRows || []).map((row) => row.skills);

    return success(res, internship);
  } catch (err) {
    next(err);
  }
}

module.exports = { getInternships, getInternshipById };
