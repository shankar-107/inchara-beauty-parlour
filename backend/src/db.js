import pg from 'pg';
import { config } from './config.js';

// Return DATE columns as plain 'YYYY-MM-DD' text, so time zones cannot shift the day.
pg.types.setTypeParser(1082, (value) => value);

export const pool = new pg.Pool({
  connectionString: config.databaseUrl,
  connectionTimeoutMillis: 10000,
});

// An idle connection can be dropped by the database host; log it instead of crashing.
pool.on('error', (error) => console.error('Database connection error:', error.message));
