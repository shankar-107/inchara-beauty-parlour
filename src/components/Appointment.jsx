
import { useState } from 'react';
import { CalendarHeart, CheckCircle2 } from 'lucide-react';
import Field from './Field.jsx';
import { Reveal, SectionTitle } from './ui.jsx';
import { services } from '../data/services.js';
import { today, validateAppointment } from '../utils/validation.js';

const empty = {
  name: '',
  mobile: '',
  date: '',
  time: '',
  message: '',
};

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function Appointment({ service, onServiceChange }) {
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const values = { ...fields, service };

  const change = ({ target: { name, value } }) => {
    if (name === 'service') onServiceChange(value);
    else setFields((f) => ({ ...f, [name]: value }));

    setErrors((e) => ({ ...e, [name]: undefined }));
    setSubmitError('');
  };

  const submit = async (event) => {
    event.preventDefault();

    const found = validateAppointment(values);
    setErrors(found);
    setSubmitError('');

    const first = Object.keys(found)[0];

    if (first) {
      event.currentTarget.elements[first].focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to submit your request.');
      }

      setConfirmation(data);
    } catch (error) {
      setSubmitError(
        error.message || 'Unable to connect to the server. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const reset = () => {
    setFields(empty);
    onServiceChange('');
    setConfirmation(null);
    setErrors({});
    setSubmitError('');
  };

  const bind = (name) => ({
    id: `apt-${name}`,
    name,
    value: values[name],
    onChange: change,
    error: errors[name],
  });

  const showConfirmation = Boolean(confirmation);

  return (
    <section
      id="appointment"
      className="relative bg-linear-to-br from-blush via-petal to-cream py-24"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Plan your visit"
          title="Book an Appointment"
          text="Share your preferred time and send us your appointment request."
        />

        <Reveal>
          <div className="rounded-[2rem] bg-white p-6 shadow-soft sm:p-10">
            {showConfirmation ? (
              <div role="status" className="animate-rise text-center">
                <CheckCircle2
                  className="mx-auto size-16 text-rose-deep"
                  strokeWidth={1.2}
                />

                <h3 className="mt-3 text-3xl font-semibold">
                  Request Received!
                </h3>

                <p className="mt-2 text-sm">
                  {confirmation.message}
                </p>

                <div className="mt-6 rounded-2xl bg-cream px-5 py-4">
                  <p className="text-sm text-rose-deep">
                    Your Booking Reference
                  </p>

                  <p className="mt-1 text-2xl font-semibold">
                    {confirmation.appointment.booking_reference}
                  </p>

                  <p className="mt-2 text-sm">
                    Status: {confirmation.appointment.status}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-primary mt-6"
                  onClick={reset}
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={submit}
                className="grid gap-5 sm:grid-cols-2"
              >
                <Field
                  label="Customer Name"
                  required
                  autoComplete="name"
                  {...bind('name')}
                />

                <Field
                  label="Mobile Number"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  {...bind('mobile')}
                />

                <Field
                  label="Select Service"
                  required
                  as="select"
                  className="sm:col-span-2"
                  {...bind('service')}
                >
                  <option value="">Choose a service</option>

                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                </Field>

                <Field
                  label="Preferred Date"
                  required
                  type="date"
                  min={today()}
                  {...bind('date')}
                />

                <Field
                  label="Preferred Time"
                  required
                  type="time"
                  {...bind('time')}
                />

                <Field
                  label="Additional Message"
                  as="textarea"
                  rows={3}
                  className="sm:col-span-2"
                  {...bind('message')}
                />

                {submitError && (
                  <p
                    role="alert"
                    className="text-sm text-red-600 sm:col-span-2"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary sm:col-span-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <CalendarHeart className="size-5" />
                  {isSubmitting
                    ? 'Submitting...'
                    : 'Submit Appointment Request'}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
