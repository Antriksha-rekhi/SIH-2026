const supabase = require('../config/supabase');
const { success, error } = require('../utils/response');

// GET /api/skills
async function getSkills(req, res, next) {
  try {
    const { data, error: fetchError } = await supabase.from('skills').select('*').order('name');

    if (fetchError) return error(res, fetchError.message, 500);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

module.exports = { getSkills };
