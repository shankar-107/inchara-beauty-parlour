import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import { pool } from './db.js';
import { errorHandler, notFound } from './middleware/errors.js';
import appointmentRoutes from './routes/appointments.js';


export const app = express();

app.disable('x-powered-by');

// CORS only tells browsers which websites may read responses. It is NOT authentication:
// tools like curl ignore it, so admin routes get their own token check (Step 3).
app.use(cors({ origin: config.clientOrigins, methods: ['GET', 'POST', 'PATCH'] }));
app.use(express.json({ limit: '10kb' }));

app.use('/api/appointments', appointmentRoutes);

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Health check failed:', error.message);
    res.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

app.use(notFound);
app.use(errorHandler);
