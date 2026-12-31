import { dbFor, envFlag } from './request.js';
import { HttpError } from '../utils/http.js';

const collectionName = 'contact_submissions';

function validId(id) {
  if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(id)) {
    throw new HttpError(400, 'Invalid submission identifier.');
  }
  return id;
}

function encodeCursor(id) {
  return Buffer.from(id, 'utf8').toString('base64url');
}

function decodeCursor(cursor) {
  try {
    const id = Buffer.from(cursor, 'base64url').toString('utf8');
    return validId(id);
  } catch {
    throw new HttpError(400, 'Invalid pagination cursor.');
  }
}

function isoDate(value) {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string') return value;
  return null;
}

export function toSubmission(document) {
  const data = document.data() || {};
  const submission = {
    id: document.id,
    name: typeof data.name === 'string' ? data.name : '',
    email: typeof data.email === 'string' ? data.email : '',
    subject: typeof data.subject === 'string' ? data.subject : '',
    message: typeof data.message === 'string' ? data.message : '',
    createdAt: isoDate(data.createdAt),
  };
  if (envFlag('STORE_VISITOR_IP') && data.ip) submission.ip = String(data.ip);
  if (envFlag('STORE_VISITOR_USER_AGENT') && data.userAgent) {
    submission.userAgent = String(data.userAgent);
  }
  return submission;
}

export async function listSubmissions(req, { cursor = null, limit = 10 } = {}) {
  const collection = dbFor(req).collection(collectionName);
  let query = collection.orderBy('createdAt', 'desc');

  if (cursor) {
    const cursorDocument = await collection.doc(decodeCursor(cursor)).get();
    if (!cursorDocument.exists) throw new HttpError(400, 'Invalid pagination cursor.');
    // A document snapshot cursor preserves Firestore's timestamp ordering without
    // requiring clients to supply or trust a timestamp.
    query = query.startAfter(cursorDocument);
  }

  const snapshot = await query.limit(limit + 1).get();
  const hasMore = snapshot.docs.length > limit;
  const documents = snapshot.docs.slice(0, limit);
  return {
    submissions: documents.map(toSubmission),
    hasMore,
    nextCursor: hasMore && documents.length ? encodeCursor(documents.at(-1).id) : null,
  };
}

export async function getSubmission(req, id) {
  const document = await dbFor(req).collection(collectionName).doc(validId(id)).get();
  if (!document.exists) throw new HttpError(404, 'Submission not found.');
  return toSubmission(document);
}

export async function deleteSubmission(req, id) {
  const reference = dbFor(req).collection(collectionName).doc(validId(id));
  const document = await reference.get();
  if (!document.exists) throw new HttpError(404, 'Submission not found.');
  await reference.delete();
}

export async function getStats(req) {
  const db = dbFor(req);
  const [visitDocument, countSnapshot, recentSnapshot] = await Promise.all([
    db.collection('stats').doc('site_visits').get(),
    db.collection(collectionName).count().get(),
    db.collection(collectionName).orderBy('createdAt', 'desc').limit(5).get(),
  ]);
  const visitData = visitDocument.data() || {};
  return {
    totalVisits: Number(visitData.count) || 0,
    totalSubmissions: Number(countSnapshot.data().count) || 0,
    recentSubmissions: recentSnapshot.docs.map(toSubmission),
  };
}

export function submissionStream(req) {
  return dbFor(req).collection(collectionName).orderBy('createdAt', 'desc').stream();
}

export function csvCell(value) {
  let text = value === null || value === undefined ? '' : String(value);
  // Prevent spreadsheet formula execution while preserving the visible value.
  if (/^\s*[=+\-@]/.test(text) || /^[\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export function csvRow(submission, includeIp, includeUserAgent) {
  const values = [
    submission.id,
    submission.name,
    submission.email,
    submission.subject,
    submission.message,
    submission.createdAt || '',
  ];
  if (includeIp) values.push(submission.ip || '');
  if (includeUserAgent) values.push(submission.userAgent || '');
  return values.map(csvCell).join(',');
}
