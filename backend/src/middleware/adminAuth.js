import { authFor } from '../services/request.js';
import { HttpError, jsonError } from '../utils/http.js';

export async function adminAuth(req, res, next) {
  try {
    const header = req.get('authorization') || '';
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) {
      return jsonError(res, 401, 'Administrator authentication is required.');
    }

    const administratorUid = process.env.ADMIN_UID?.trim();
    if (!administratorUid) {
      return jsonError(res, 503, 'Administrator authentication is not configured.');
    }

    const decoded = await authFor(req).verifyIdToken(token);
    if (decoded.uid !== administratorUid) {
      return jsonError(res, 403, 'Administrator access is required.');
    }

    req.admin = decoded;
    return next();
  } catch (error) {
    if (error instanceof HttpError) return next(error);
    return jsonError(res, 401, 'Your session is invalid or has expired. Please sign in again.');
  }
}
