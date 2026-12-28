import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/validation';
import { isSameOrigin } from '@/lib/site';
import { jsonError, rateLimit, readJson } from '@/lib/http';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError('This request is not allowed.', 403);
  if (!rateLimit(request, 'enquiry', 8, 60 * 60 * 1000))
    return jsonError('Too many enquiries. Please try again in an hour.', 429);
  let body: unknown;
  try {
    body = await readJson(request);
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : 'Invalid request.', 400);
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!errors[key]) errors[key] = issue.message;
    }
    return jsonError('Please check the highlighted fields.', 400, { errors });
  }
  const { website, startedAt, ...enquiry } = parsed.data;
  if (website) return jsonError('Unable to process this request.', 400);
  if (startedAt && Date.now() - startedAt < 3000)
    return jsonError('Please take a moment to review your enquiry, then try again.', 400);
  const reference = `JMT-${randomUUID().slice(0, 8).toUpperCase()}`;
  const record = { reference, receivedAt: new Date().toISOString(), ...enquiry };
  let delivery: 'local' | 'webhook' = 'local';
  if (process.env.ENQUIRY_WEBHOOK_URL) {
    try {
      const response = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.ENQUIRY_WEBHOOK_TOKEN
            ? { Authorization: `Bearer ${process.env.ENQUIRY_WEBHOOK_TOKEN}` }
            : {}),
        },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(8000),
        redirect: 'error',
      });
      if (response.ok) delivery = 'webhook';
      else console.error('[enquiry] Configured webhook returned a non-success status.');
    } catch {
      console.error('[enquiry] Configured webhook is unavailable; saving locally.');
    }
  }
  if (delivery === 'local') {
    try {
      const file = path.resolve(process.env.ENQUIRY_STORAGE_PATH || './data/enquiries.jsonl');
      await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
      await appendFile(file, `${JSON.stringify(record)}\n`, { encoding: 'utf8', mode: 0o600 });
    } catch {
      console.error('[enquiry] Storage is unavailable. No enquiry was saved.');
      return jsonError('We couldn’t save your enquiry. Please try again later.', 503);
    }
  }
  return NextResponse.json(
    { success: true, reference, delivery },
    { status: 201, headers: { 'Cache-Control': 'no-store' } },
  );
}
