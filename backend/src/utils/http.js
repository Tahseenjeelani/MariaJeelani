export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

export const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

export function jsonSuccess(res, data = {}, status = 200) {
  return res.status(status).json({ success: true, ...data });
}

export function jsonError(res, status, message, extra = {}) {
  return res.status(status).json({ success: false, message, ...extra });
}
