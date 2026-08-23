require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Missing SUPABASE_URL or SUPABASE_KEY. Create a .env file (see .env.example) before starting the server.'
  );
}

// This client uses the SERVICE ROLE key (server-side only, never send it to the frontend).
// It bypasses Row Level Security, which is fine here because the API layer itself is
// responsible for authorization checks.
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

module.exports = supabase;
