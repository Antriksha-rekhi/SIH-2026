const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

pool.on('error', (err) => console.error('[db] unexpected pool error:', err.message));

async function query(text, params) {
  return pool.query(text, params);
}

async function testConnection() {
  await pool.query('SELECT 1');
  console.log('[db] PostgreSQL connected successfully');
}

module.exports = { pool, query, testConnection };
