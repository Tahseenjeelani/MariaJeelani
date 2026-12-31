import { rateLimit } from 'express-rate-limit';
import { jsonError } from '../utils/http.js';

export function envNumber(name, fallback) {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : fallback;
}

export function createRateLimiter({ windowMs, max, message }) {
  return rateLimit({
    windowMs,
    limit: max,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    // Render supplies X-Forwarded-For. TRUST_PROXY must be enabled only on Render's proxy.
    validate: { xForwardedForHeader: false },
    handler: (req, res) => jsonError(res, 429, message),
  });
}
