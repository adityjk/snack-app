const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: process.env.DB_PORT,
});

// >>>> INI BAGIAN YANG HARUSNYA MUNCUL DI TERMINAL <<<<
pool.connect((err, client, release) => {
  if (err) {
    console.error('Koneksi ke database gagal ❌', err.stack);
  } else {
    console.log('Koneksi ke PostgreSQL berhasil ✅');
    release(); // Release the client back to the pool
  }
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};