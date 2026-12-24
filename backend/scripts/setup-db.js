// Creates the tables in the database named by DATABASE_URL.
import { readFile } from 'node:fs/promises';
import { pool } from '../src/db.js';

try {
  const sql = await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8');
  await pool.query(sql);
  console.log('Database tables are ready.');
} catch (error) {
  console.error('Database setup failed:', error.message || error.code);
  process.exitCode = 1;
} finally {
  await pool.end();
}
