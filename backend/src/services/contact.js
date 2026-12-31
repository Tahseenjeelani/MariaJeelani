import { FieldValue } from 'firebase-admin/firestore';
import { clientIp, dbFor, envFlag } from './request.js';
import { HttpError } from '../utils/http.js';

const limits = {
  name: 100,
  email: 254,
  subject: 150,
  message: 6000,
  website: 200,
};

function invalid() {
  return new HttpError(400, 'Please provide valid contact details and try again.');
}

function stringField(body, key, { required = true, min = 0 } = {}) {
  const value = body[key];
  if (value === undefined || value === null) {
    if (required) throw invalid();
    return '';
  }
  if (typeof value !== 'string') throw invalid();
  const trimmed = value.trim();
  if ((required && !trimmed) || trimmed.length < min || trimmed.length > limits[key]) {
    throw invalid();
  }
  return trimmed;
}

export function validateContact(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw invalid();

  const name = stringField(body, 'name', { min: 2 });
  const email = stringField(body, 'email');
  const subject = stringField(body, 'subject');
  const message = stringField(body, 'message', { min: 20 });
  const website = stringField(body, 'website', { required: false });

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw invalid();
  if (website) throw new HttpError(400, 'Unable to process this request.');

  return { name, email, subject, message };
}

export async function saveContact(req) {
  const input = validateContact(req.body);
  const record = {
    ...input,
    createdAt: FieldValue.serverTimestamp(),
  };

  if (envFlag('STORE_VISITOR_IP')) record.ip = clientIp(req);
  if (envFlag('STORE_VISITOR_USER_AGENT')) {
    record.userAgent = String(req.get('user-agent') || '').slice(0, 500);
  }

  try {
    // The response is sent only after Firestore confirms this write.
    await dbFor(req).collection('contact_submissions').add(record);
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(503, 'Unable to submit your message. Please try again.');
  }
}
