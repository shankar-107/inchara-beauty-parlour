-- Safe to run more than once: existing tables and data are left alone.

CREATE TABLE IF NOT EXISTS admin_users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE CHECK (email = lower(email)),
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS appointments (
  id                SERIAL PRIMARY KEY,
  booking_reference TEXT NOT NULL UNIQUE,
  customer_name     TEXT NOT NULL CHECK (char_length(customer_name) BETWEEN 2 AND 80),
  mobile_number     TEXT NOT NULL CHECK (mobile_number ~ '^[6-9][0-9]{9}$'),
  service           TEXT NOT NULL,
  appointment_date  DATE NOT NULL,
  preferred_time    TIME NOT NULL,
  message           TEXT CHECK (char_length(message) <= 500),
  status            TEXT NOT NULL DEFAULT 'Pending'
                    CHECK (status IN ('Pending', 'Confirmed', 'Rejected')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS appointments_status_date_idx
  ON appointments (status, appointment_date, preferred_time);

-- Keep updated_at correct whenever a row changes.
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER appointments_set_updated_at
  BEFORE UPDATE ON appointments
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
