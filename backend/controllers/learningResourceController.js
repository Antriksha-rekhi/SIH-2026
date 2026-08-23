const supabase = require('../config/supabase');
const { success, error } = require('../utils/response');

// GET /api/learning-resources?skill_id=&skill=
async function getLearningResources(req, res, next) {
  try {
    const { skill_id, skill } = req.query;

    let query = supabase.from('learning_resources').select('*, skills(id, name)');

    if (skill_id) {
      query = query.eq('skill_id', skill_id);
    } else if (skill) {
      query = query.eq('skills.name', skill);
    }

    const { data, error: fetchError } = await query;
    if (fetchError) return error(res, fetchError.message, 500);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

// GET /api/learning-resources/skill/:skillId
async function getLearningResourcesBySkill(req, res, next) {
  try {
    const { skillId } = req.params;

    const { data, error: fetchError } = await supabase
      .from('learning_resources')
      .select('*')
      .eq('skill_id', skillId);

    if (fetchError) return error(res, fetchError.message, 500);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

module.exports = { getLearningResources, getLearningResourcesBySkill };
