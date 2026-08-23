const supabase = require('../config/supabase');
const { success, error } = require('../utils/response');

// POST /api/feedback   body: { application_id, rating, comments }
async function submitFeedback(req, res, next) {
  try {
    const { application_id, rating, comments } = req.body;

    if (!application_id || rating === undefined) {
      return error(res, 'application_id and rating are required', 400);
    }

    if (rating < 1 || rating > 5) {
      return error(res, 'rating must be between 1 and 5', 400);
    }

    const { data, error: insertError } = await supabase
      .from('feedback')
      .insert([{ application_id, rating, comments }])
      .select()
      .single();

    if (insertError) return error(res, insertError.message, 400);

    return success(res, data, 201);
  } catch (err) {
    next(err);
  }
}

// GET /api/feedback/application/:applicationId
async function getFeedbackForApplication(req, res, next) {
  try {
    const { applicationId } = req.params;

    const { data, error: fetchError } = await supabase
      .from('feedback')
      .select('*')
      .eq('application_id', applicationId);

    if (fetchError) return error(res, fetchError.message, 500);

    return success(res, data);
  } catch (err) {
    next(err);
  }
}

module.exports = { submitFeedback, getFeedbackForApplication };
