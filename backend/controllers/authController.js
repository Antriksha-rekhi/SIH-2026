const supabase = require('../config/supabase');
const { success, error } = require('../utils/response');

// POST /api/auth/register
async function register(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return error(res, 'email and password are required', 400);
    }

    const { data, error: signUpError } = await supabase.auth.signUp({ email, password });

    if (signUpError) {
      return error(res, signUpError.message, 400);
    }

    // The DB schema has a `profiles` table (id references auth.users) but no
    // trigger to auto-create it, so the backend creates it explicitly here.
    const userId = data.user?.id;
    if (userId) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([{ id: userId, role: 'student' }]);

      if (profileError) {
        // Don't fail registration if this secondary insert fails; just log it.
        console.error('Failed to create profile row for new user:', profileError.message);
      }
    }

    return success(res, { user: data.user, session: data.session }, 201);
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return error(res, 'email and password are required', 400);
    }

    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    if (signInError) {
      return error(res, signInError.message, 401);
    }

    return success(res, { user: data.user, session: data.session });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/logout
async function logout(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return error(res, 'Missing Authorization header', 400);
    }

    const { error: signOutError } = await supabase.auth.admin.signOut(token);

    if (signOutError) {
      return error(res, signOutError.message, 400);
    }

    return success(res, { message: 'Logged out successfully' });
  } catch (err) {
    next(err);
  }
}

// GET /api/auth/me  (protected: requireAuth)
async function getMe(req, res, next) {
  try {
    const userId = req.user.id;

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (profileError) return error(res, profileError.message, 500);

    const { data: student } = await supabase
      .from('students')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    return success(res, { user: req.user, profile, student });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, logout, getMe };
