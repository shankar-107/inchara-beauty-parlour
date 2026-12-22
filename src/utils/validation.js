export const isMobile = (value) => /^(\+91|0)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ''));

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** Today's date in the visitor's own time zone, as YYYY-MM-DD. */
export const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export function validateAppointment(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!isMobile(values.mobile)) errors.mobile = 'Enter a valid 10-digit mobile number.';
  if (!values.service) errors.service = 'Please choose a service.';
  if (!values.date) errors.date = 'Please pick a date.';
  else if (values.date < today()) errors.date = 'The date cannot be in the past.';
  if (!values.time) errors.time = 'Please pick a time.';
  else if (values.date === today() && values.time <= new Date().toTimeString().slice(0, 5)) errors.time = 'Please pick a later time.';
  return errors;
}
