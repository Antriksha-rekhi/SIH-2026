const supabase = require('../config/supabase');

// Verifies the Supabase JWT sent by the frontend (Authorization: Bearer <access_token>).
// Attaches the authenticated user to req.user for downstream controllers.
async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Missing or invalid Authorization header. Expected: Bearer <token>',
      });
    }

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data?.user) {
      return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }

    req.user = data.user;
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { requireAuth };
