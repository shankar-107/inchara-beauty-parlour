
import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { pool } from '../db.js';
import { services } from '../../../src/data/services.js';

const router = Router();

const successMessage =
  'We have received your appointment request successfully. Our team will contact you shortly to confirm your appointment.';

router.post('/', async (req, res, next) => {
  try {
    const { name, mobile, service, date, time, message = '' } = req.body;

    // Validate required fields and data types.
    if (
      typeof name !== 'string' ||
      typeof mobile !== 'string' ||
      typeof service !== 'string' ||
      typeof date !== 'string' ||
      typeof time !== 'string' ||
      typeof message !== 'string'
    ) {
      return res.status(400).json({
        error: 'Please provide valid appointment details.',
      });
    }

    // Normalize customer details.
    const customerName = name.trim();
    const normalizedMobile = mobile
      .replace(/[\s-]/g, '')
      .replace(/^(\+91|0)/, '');

    // Validate customer name.
    if (customerName.length < 2 || customerName.length > 80) {
      return res.status(400).json({
        error: 'Please enter a valid name.',
      });
    }

    // Validate Indian mobile number.
    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      return res.status(400).json({
        error: 'Please enter a valid Indian mobile number.',
      });
    }

    // Validate selected service.
    if (!services.some((item) => item.title === service)) {
      return res.status(400).json({
        error: 'Please select a valid service.',
      });
    }

    // Validate additional message.
    if (message.trim().length > 500) {
      return res.status(400).json({
        error: 'Message cannot exceed 500 characters.',
      });
    }

    // Validate date and time formats.
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !/^\d{2}:\d{2}$/.test(time)
    ) {
      return res.status(400).json({
        error: 'Please provide a valid date and time.',
      });
    }

    // Validate the actual calendar date without timezone conversion.
    const [year, month, day] = date.split('-').map(Number);
    const appointmentDate = new Date(
      Date.UTC(year, month - 1, day)
    );

    if (
      appointmentDate.getUTCFullYear() !== year ||
      appointmentDate.getUTCMonth() !== month - 1 ||
      appointmentDate.getUTCDate() !== day
    ) {
      return res.status(400).json({
        error: 'Please provide a valid appointment date.',
      });
    }

    // Validate time range.
    const [hours, minutes] = time.split(':').map(Number);

    if (hours > 23 || minutes > 59) {
      return res.status(400).json({
        error: 'Please provide a valid appointment time.',
      });
    }

    // Compare dates using the server's local calendar date.
    const now = new Date();

    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
    ].join('-');

    if (date < today) {
      return res.status(400).json({
        error: 'Appointment date cannot be in the past.',
      });
    }

    // Today's appointment must have a future time.
    if (date === today && time <= now.toTimeString().slice(0, 5)) {
      return res.status(400).json({
        error: 'Please select a later time.',
      });
    }

    // Generate a unique booking reference.
    const bookingReference = `IBP-${randomUUID()
      .slice(0, 8)
      .toUpperCase()}`;

    // Insert appointment into PostgreSQL.
    const result = await pool.query(
      `INSERT INTO appointments
        (
          booking_reference,
          customer_name,
          mobile_number,
          service,
          appointment_date,
          preferred_time,
          message
        )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, booking_reference, status`,
      [
        bookingReference,
        customerName,
        normalizedMobile,
        service,
        date,
        time,
        message.trim() || null,
      ]
    );

    // Return successful response.
    return res.status(201).json({
      message: successMessage,
      appointment: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

export default router;
