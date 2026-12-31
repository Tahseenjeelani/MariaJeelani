import { getAdminAuth, getDb } from '../config/firebase.js';
import { HttpError } from '../utils/http.js';

export function dbFor(req) {
  if (req.app.locals.db) return req.app.locals.db;
  try {
    return getDb();
  } catch {
    throw new HttpError(503, 'The backend database is not configured.');
  }
}

export function authFor(req) {
  if (req.app.locals.auth) return req.app.locals.auth;
  try {
    return getAdminAuth();
  } catch {
    throw new HttpError(503, 'Administrator authentication is not configured.');
  }
}

export function envFlag(name) {
  return process.env[name] === 'true';
}

export function clientIp(req) {
  return String(req.ip || req.socket.remoteAddress || '').slice(0, 100);
}
