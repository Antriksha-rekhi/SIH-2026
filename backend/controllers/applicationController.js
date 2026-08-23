const supabase = require('../config/supabase');
const { success, error } = require('../utils/response');

// NOTE: The `applications.status` column has a default of 'applied' but no
// CHECK constraint in the database, so this allow-list is an application-level
// assumption, not something enforced by the schema. See README for details.
const ALLOWED_STATUSES = ['applied', 'under_review', 'shortlisted', 'rejected', 'accepted'];

// POST /api/applications   body: { student_id, internship_id }
async function createApplication(req, res, next) {
  try {
    const { student_id, internship_id } = req.body;

    if (!student_id || !internship_id) {
      return error(res, 'student_id and internship_id are required', 400);
    }

    const { data, error: insertError } = await supabase
      .from('applications')
      .insert([{ student_id, internship_id, status: 'applied' }])
      .select()
      .single();

    if (insertError) return error(res, insertError.message, 400);

    return success(res, data, 201);
  } catch (err) {
    next(err);
  }
}

// GET /api/applications/student/:studentId
async function getApplicationsForStudent(req, res, next) {
  try {
    const { studentId } = req.params;

    const { data, error: fetchError } = await supabase
      .from('applications')
      .select('*, internships(id, title, company, location)')
      .eq('student_id', studentId)
      .order('applied_at', { ascending: false });

    if (fetchError) return error(res, fetchError.message, 500);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

// GET /api/applications/:id
async function getApplicationById(req, res, next) {
  try {
    const { id } = req.params;

    const { data, error: fetchError } = await supabase
      .from('applications')
      .select('*, internships(*), students(id, name, email)')
      .eq('id', id)
      .maybeSingle();

    if (fetchError) return error(res, fetchError.message, 500);
    if (!data) return error(res, 'Application not found', 404);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

// PUT /api/applications/:id/status   body: { status }
async function updateApplicationStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !ALLOWED_STATUSES.includes(status)) {
      return error(res, `status must be one of: ${ALLOWED_STATUSES.join(', ')}`, 400);
    }

    const { data, error: updateError } = await supabase
      .from('applications')
      .update({ status })
      .eq('id', id)
      .select()
      .maybeSingle();

    if (updateError) return error(res, updateError.message, 400);
    if (!data) return error(res, 'Application not found', 404);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createApplication,
  getApplicationsForStudent,
  getApplicationById,
  updateApplicationStatus,
};
