const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DB_URL,
});

pool.on('connect', () => {
  console.log('Connected to PostgreSQL DB');
});

module.exports = pool;
