const supabase = require('../config/supabase');
const { success, error } = require('../utils/response');

// GET /api/recommendations/:studentId?threshold=0.5
// Wraps the existing `match_internships(student_vector, match_threshold)` SQL function.
async function getRecommendations(req, res, next) {
  try {
    const { studentId } = req.params;
    const threshold = req.query.threshold ? parseFloat(req.query.threshold) : 0.5;

    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('id, embedding')
      .eq('id', studentId)
      .maybeSingle();

    if (studentError) return error(res, studentError.message, 500);
    if (!student) return error(res, 'Student not found', 404);

    if (!student.embedding) {
      return error(
        res,
        'This student does not have a profile embedding yet. Recommendations require the AI ' +
          'service to generate and save an embedding to students.embedding before this endpoint can be used.',
        400
      );
    }

    const { data, error: rpcError } = await supabase.rpc('match_internships', {
      student_vector: student.embedding,
      match_threshold: threshold,
    });

    if (rpcError) return error(res, rpcError.message, 500);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

// GET /api/recommendations/:studentId/missing-skills/:internshipId
// Wraps the existing `get_missing_skills(p_student_id, p_internship_id)` SQL function.
async function getMissingSkills(req, res, next) {
  try {
    const { studentId, internshipId } = req.params;

    const { data, error: rpcError } = await supabase.rpc('get_missing_skills', {
      p_student_id: studentId,
      p_internship_id: internshipId,
    });

    if (rpcError) return error(res, rpcError.message, 500);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

module.exports = { getRecommendations, getMissingSkills };
