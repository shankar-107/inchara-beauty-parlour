import { useState } from 'react';
import { CalendarHeart, CheckCircle2 } from 'lucide-react';
import Field from './Field.jsx';
import { Reveal, SectionTitle } from './ui.jsx';
import { services } from '../data/services.js';
import { today, validateAppointment } from '../utils/validation.js';

const empty = { name: '', mobile: '', date: '', time: '', message: '' };

export default function Appointment({ service, onServiceChange }) {
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);
  const values = { ...fields, service };

  const change = ({ target: { name, value } }) => {
    if (name === 'service') onServiceChange(value);
    else setFields((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validateAppointment(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) event.currentTarget.elements[first].focus();
    else setPreview(values);
  };

  const reset = () => {
    setFields(empty);
    onServiceChange('');
    setPreview(null);
  };

  const bind = (name) => ({ id: `apt-${name}`, name, value: values[name], onChange: change, error: errors[name] });

  // Choosing a service elsewhere on the page starts a fresh request.
  const showPreview = preview && preview.service === service;

  return (
    <section id="appointment" className="relative bg-linear-to-br from-blush via-petal to-cream py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionTitle eyebrow="Plan your visit" title="Book an Appointment" text="Share your preferred time. This design preview does not send your request." />
        <Reveal>
          <div className="rounded-[2rem] bg-white p-6 shadow-soft sm:p-10">
            {showPreview ? (
              <div role="status" className="animate-rise text-center">
                <CheckCircle2 className="mx-auto size-16 text-rose-deep" strokeWidth={1.2} />
                <h3 className="mt-3 text-3xl font-semibold">Your request preview is ready</h3>
                <p className="mt-2 text-sm">Nothing has been sent and no appointment is booked or confirmed.</p>
                <dl className="mt-6 divide-y divide-petal rounded-2xl bg-cream px-5 text-left text-sm">
                  {[['Name', preview.name], ['Mobile', preview.mobile], ['Service', preview.service], ['Date', preview.date.split('-').reverse().join('/')], ['Time', preview.time], ['Message', preview.message || 'None']].map(([term, detail]) => (
                    <div key={term} className="flex justify-between gap-4 py-3">
                      <dt className="text-rose-deep">{term}</dt>
                      <dd className="min-w-0 break-words text-right">{detail}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <button type="button" className="btn btn-outline" onClick={() => setPreview(null)}>Edit details</button>
                  <button type="button" className="btn btn-primary" onClick={reset}>New request</button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
                <Field label="Customer Name" required autoComplete="name" {...bind('name')} />
                <Field label="Mobile Number" required type="tel" inputMode="tel" autoComplete="tel" {...bind('mobile')} />
                <Field label="Select Service" required as="select" className="sm:col-span-2" {...bind('service')}>
                  <option value="">Choose a service</option>
                  {services.map((s) => <option key={s.title}>{s.title}</option>)}
                </Field>
                <Field label="Preferred Date" required type="date" min={today()} {...bind('date')} />
                <Field label="Preferred Time" required type="time" {...bind('time')} />
                <Field label="Additional Message" as="textarea" rows={3} className="sm:col-span-2" {...bind('message')} />
                <button type="submit" className="btn btn-primary sm:col-span-2"><CalendarHeart className="size-5" /> Preview Request</button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
