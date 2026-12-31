import { once } from 'node:events';
import { Router } from 'express';
import {
  csvRow,
  deleteSubmission,
  getStats,
  getSubmission,
  listSubmissions,
  submissionStream,
  toSubmission,
} from '../services/submissions.js';
import { envFlag } from '../services/request.js';
import { asyncHandler, HttpError, jsonSuccess } from '../utils/http.js';

export const adminRouter = Router();

// Protected submission data must not be stored by browsers or shared proxies.
adminRouter.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

function pageLimit(value) {
  const parsed = Number.parseInt(value || '10', 10);
  if (!Number.isFinite(parsed)) return 10;
  return Math.min(50, Math.max(1, parsed));
}

async function write(response, text) {
  if (!response.write(text)) await once(response, 'drain');
}

adminRouter.get('/submissions.csv', asyncHandler(async (req, res) => {
  const includeIp = envFlag('STORE_VISITOR_IP');
  const includeUserAgent = envFlag('STORE_VISITOR_USER_AGENT');
  const header = [
    'Submission ID',
    'Name',
    'Email',
    'Subject',
    'Message',
    'Created At',
    ...(includeIp ? ['IP'] : []),
    ...(includeUserAgent ? ['User Agent'] : []),
  ].join(',');
  let started = false;

  const startResponse = async () => {
    res.status(200).set({
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="submissions.csv"',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    await write(res, `${header}\n`);
    started = true;
  };

  try {
    for await (const document of submissionStream(req)) {
      if (!started) await startResponse();
      await write(res, `${csvRow(toSubmission(document), includeIp, includeUserAgent)}\n`);
    }
    if (!started) await startResponse();
    res.end();
  } catch (error) {
    if (started) {
      res.destroy(error);
      return;
    }
    if (error instanceof HttpError) throw error;
    throw new HttpError(503, 'Unable to export submissions. Please try again.');
  }
}));

adminRouter.get('/submissions', asyncHandler(async (req, res) => {
  const cursor = typeof req.query.cursor === 'string' && req.query.cursor
    ? req.query.cursor
    : null;
  const data = await listSubmissions(req, { cursor, limit: pageLimit(req.query.limit) });
  return jsonSuccess(res, { data });
}));

adminRouter.get('/submissions/:id', asyncHandler(async (req, res) => {
  const data = await getSubmission(req, req.params.id);
  return jsonSuccess(res, { data });
}));

adminRouter.delete('/submissions/:id', asyncHandler(async (req, res) => {
  await deleteSubmission(req, req.params.id);
  return jsonSuccess(res, { message: 'Submission deleted.' });
}));

adminRouter.get('/stats', asyncHandler(async (req, res) => {
  const data = await getStats(req);
  return jsonSuccess(res, { data });
}));
