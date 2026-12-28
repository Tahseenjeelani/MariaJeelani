import { NextResponse } from 'next/server';

const rateStore = globalThis as typeof globalThis & {
  jmtRateLimits?: Map<string, { count: number; reset: number }>;
};
const limits = (rateStore.jmtRateLimits ??= new Map());

export function rateLimit(request: Request, scope: string, max: number, windowMs: number) {
  const now = Date.now();
  if (limits.size > 1000) {
    for (const [key, value] of limits) if (value.reset < now) limits.delete(key);
  }
  const ip =
    process.env.TRUST_PROXY === 'true'
      ? request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
      : 'shared';
  const key = `${scope}:${ip}`;
  const current = limits.get(key);
  if (!current || current.reset < now) {
    limits.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  if (current.count >= max) return false;
  current.count += 1;
  return true;
}

export async function readJson(request: Request, maxBytes = 16000): Promise<unknown> {
  if (!request.headers.get('content-type')?.includes('application/json'))
    throw new Error('Expected JSON');
  const length = Number(request.headers.get('content-length') || 0);
  if (length > maxBytes) throw new Error('Payload too large');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Missing body');
  let received = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.length;
    if (received > maxBytes) {
      await reader.cancel();
      throw new Error('Payload too large');
    }
    chunks.push(value);
  }
  const text = Buffer.concat(chunks).toString('utf8');
  try {
    return JSON.parse(text);
  } catch {
    throw new Error('Invalid JSON');
  }
}

export function jsonError(message: string, status = 400, extra: Record<string, unknown> = {}) {
  return NextResponse.json(
    { error: message, ...extra },
    { status, headers: { 'Cache-Control': 'no-store' } },
  );
}
