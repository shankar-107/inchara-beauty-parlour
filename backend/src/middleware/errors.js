export function notFound(req, res) {
  res.status(404).json({ error: 'Not found' });
}

// Last stop for errors. Details are logged on the server and never sent to the visitor.
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: status === 500 ? 'Something went wrong.' : 'Invalid request.' });
}
