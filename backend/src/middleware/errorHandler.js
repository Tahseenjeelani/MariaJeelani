import { HttpError } from '../utils/http.js';

export function notFound(req, res) {
  res.status(404).json({ success: false, message: 'Not found.' });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  let status = Number.isInteger(error?.status) ? error.status : 500;
  let message = 'Unable to process your request. Please try again.';

  if (error instanceof HttpError) {
    message = error.message;
  } else if (error?.type === 'entity.too.large') {
    status = 413;
    message = 'The request body is too large.';
  } else if (error?.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON request body.';
  } else if (error?.expose && status < 500) {
    message = error.message;
  } else {
    // Do not log request bodies, credentials, or Firebase error details.
    console.error('[api] Unexpected request failure', { name: error?.name || 'Error', status });
  }

  return res.status(status).json({ success: false, message });
}
