import { useState } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Field from './Field.jsx';
import { Reveal, SectionTitle, SocialLinks } from './ui.jsx';
import { business } from '../data/business.js';
import { isEmail } from '../utils/validation.js';

const empty = { name: '', email: '', message: '' };

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const details = [
    [MapPin, 'Address', [business.address]],
    [Phone, 'Phone Number', [business.phone]],
    [Mail, 'Email', [business.email]],
    [Clock, 'Opening Hours', business.hours],
  ];

  const bind = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => {
      setValues({ ...values, [name]: e.target.value });
      setErrors({ ...errors, [name]: undefined });
      setDone(false);
    },
  });

  const submit = (event) => {
    event.preventDefault();
    const found = {};
    if (values.name.trim().length < 2) found.name = 'Please enter your name.';
    if (!isEmail(values.email)) found.email = 'Enter a valid email address.';
    if (!values.message.trim()) found.message = 'Please write a message.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return event.currentTarget.elements[first].focus();
    setValues(empty);
    setDone(true);
  };

  return (
    <section id="contact" className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="Say hello" title="Contact Us" />
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <ul className="space-y-4">
              {details.map(([Icon, title, lines]) => (
                <li key={title} className="flex gap-4 rounded-3xl bg-white p-5 shadow-soft">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-petal text-rose-deep"><Icon className="size-5" /></span>
                  <div className="min-w-0 break-words">
                    <h3 className="text-xl font-semibold">{title}</h3>
                    {lines.map((line) => <p key={line} className="text-sm font-light">{line}</p>)}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6"><SocialLinks socials={business.socials} /></div>
          </Reveal>
          <Reveal delay={120}>
            <form noValidate onSubmit={submit} className="space-y-5 rounded-[2rem] bg-white p-6 shadow-soft sm:p-9">
              <Field label="Your Name" required autoComplete="name" {...bind('name')} />
              <Field label="Email Address" required type="email" autoComplete="email" {...bind('email')} />
              <Field label="Message" required as="textarea" rows={5} {...bind('message')} />
              <button type="submit" className="btn btn-primary w-full">Preview Message</button>
              <p role="status" className="text-center text-sm text-rose-deep">{done && 'Form checked. This is a design preview, so your message was not sent.'}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
