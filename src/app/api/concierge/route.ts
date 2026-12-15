import { NextResponse } from 'next/server';
import { conciergeSchema } from '@/lib/validation';
import { getLocalReply } from '@/lib/concierge';
import { isSameOrigin } from '@/lib/site';
import { jsonError, rateLimit, readJson } from '@/lib/http';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError('This request is not allowed.', 403);
  if (!rateLimit(request, 'concierge', 30, 60 * 1000))
    return jsonError('Please wait a moment before asking again.', 429);
  let body: unknown;
  try {
    body = await readJson(request);
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : 'Invalid request.', 400);
  }
  const parsed = conciergeSchema.safeParse(body);
  if (!parsed.success) return jsonError('Please enter a message under 1,000 characters.', 400);
  if (process.env.AI_CONCIERGE_URL) {
    try {
      const response = await fetch(process.env.AI_CONCIERGE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.AI_CONCIERGE_TOKEN
            ? { Authorization: `Bearer ${process.env.AI_CONCIERGE_TOKEN}` }
            : {}),
        },
        body: JSON.stringify(parsed.data),
        signal: AbortSignal.timeout(12000),
        redirect: 'error',
      });
      if (!response.ok) throw new Error('AI endpoint unavailable');
      const result = await response.json();
      if (typeof result.reply !== 'string' || !result.reply.trim() || result.reply.length > 5000)
        throw new Error('Invalid AI response');
      return NextResponse.json(
        { reply: result.reply, configured: true },
        { headers: { 'Cache-Control': 'no-store' } },
      );
    } catch {
      console.error('[concierge] Configured AI endpoint is unavailable.');
      return jsonError('The AI service is unavailable. Please use the project enquiry form.', 503);
    }
  }
  return NextResponse.json(
    { reply: getLocalReply(parsed.data.message), configured: false },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
