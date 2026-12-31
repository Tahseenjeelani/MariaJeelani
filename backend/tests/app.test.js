import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { createApp } from '../src/app.js';
import { createRateLimiter } from '../src/middleware/rateLimiter.js';
import { FakeFirestore } from './fakeFirestore.js';

process.env.NODE_ENV = 'test';
process.env.ADMIN_UID = 'admin-uid';
process.env.ALLOWED_ORIGINS = 'http://localhost:3000,http://127.0.0.1:3100';
process.env.STORE_VISITOR_IP = 'false';
process.env.STORE_VISITOR_USER_AGENT = 'false';

class FakeAuth {
  async verifyIdToken(token) {
    if (token === 'admin-token') return { uid: 'admin-uid' };
    if (token === 'other-token') return { uid: 'other-uid' };
    throw new Error('Expired or invalid token');
  }
}

const validContact = {
  name: 'Test User',
  email: 'test@example.com',
  subject: 'Website development',
  message: 'This is a valid test message.',
  website: '',
};

async function startServer(t, options = {}) {
  const db = options.db || new FakeFirestore();
  const app = createApp({ db, auth: new FakeAuth(), ...options.limiters });
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const address = server.address();
  return { baseUrl: `http://127.0.0.1:${address.port}`, db };
}

function postJson(baseUrl, path, body, headers = {}) {
  return fetch(`${baseUrl}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

function adminHeaders(token = 'admin-token') {
  return { Authorization: `Bearer ${token}` };
}

async function seed(db, values = {}) {
  return db.collection('contact_submissions').add({
    ...validContact,
    createdAt: new Date('2027-01-01T00:00:00.000Z'),
    ...values,
  });
}

test('health and contact validation return safe consistent JSON', async (t) => {
  const { baseUrl, db } = await startServer(t);
  const health = await fetch(`${baseUrl}/api/health`);
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { success: true, status: 'ok' });

  const missing = await postJson(baseUrl, '/api/contact', {});
  assert.equal(missing.status, 400);
  assert.equal((await missing.json()).success, false);

  const invalidEmail = await postJson(baseUrl, '/api/contact', { ...validContact, email: 'bad' });
  assert.equal(invalidEmail.status, 400);

  const tooLong = await postJson(baseUrl, '/api/contact', { ...validContact, name: 'x'.repeat(101) });
  assert.equal(tooLong.status, 400);

  const malformed = await postJson(baseUrl, '/api/contact', '{invalid');
  assert.equal(malformed.status, 400);

  const oversized = await postJson(baseUrl, '/api/contact', {
    ...validContact,
    message: 'x'.repeat(17000),
  });
  assert.equal(oversized.status, 413);

  const honeypot = await postJson(baseUrl, '/api/contact', { ...validContact, website: 'spam' });
  assert.equal(honeypot.status, 400);
  assert.equal(db.collection('contact_submissions').store.size, 0);
});

test('contact saves to Firestore before confirming and honors optional metadata defaults', async (t) => {
  const { baseUrl, db } = await startServer(t);
  const response = await postJson(baseUrl, '/api/contact', validContact);
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), {
    success: true,
    message: 'Your message has been submitted successfully.',
  });
  const documents = [...db.collection('contact_submissions').store.values()];
  assert.equal(documents.length, 1);
  assert.equal(documents[0].name, 'Test User');
  assert.ok(documents[0].createdAt instanceof Date);
  assert.equal(documents[0].ip, undefined);
  assert.equal(documents[0].userAgent, undefined);
});

test('contact returns a generic server error when Firestore fails', async (t) => {
  const db = new FakeFirestore();
  db.collection = () => ({ add: async () => { throw new Error('private database detail'); } });
  const { baseUrl } = await startServer(t, { db });
  const response = await postJson(baseUrl, '/api/contact', validContact);
  assert.equal(response.status, 503);
  const body = await response.json();
  assert.equal(body.success, false);
  assert.equal(body.message, 'Unable to submit your message. Please try again.');
  assert.equal(JSON.stringify(body).includes('private database detail'), false);
});

test('contact rate limiting rejects excess requests', async (t) => {
  const { baseUrl, db } = await startServer(t, {
    limiters: {
      contactLimiter: createRateLimiter({ windowMs: 60000, max: 1, message: 'Rate limited.' }),
    },
  });
  assert.equal((await postJson(baseUrl, '/api/contact', validContact)).status, 201);
  const limited = await postJson(baseUrl, '/api/contact', validContact);
  assert.equal(limited.status, 429);
  assert.deepEqual(await limited.json(), { success: false, message: 'Rate limited.' });
  assert.equal(db.collection('contact_submissions').store.size, 1);
});

test('visit writes use atomic increments and survive concurrent requests', async (t) => {
  const { baseUrl, db } = await startServer(t);
  const responses = await Promise.all(Array.from({ length: 5 }, () => postJson(baseUrl, '/api/visit', {})));
  assert.ok(responses.every((response) => response.status === 200));
  const stats = db.collection('stats').store.get('site_visits');
  assert.equal(stats.count, 5);
  assert.ok(stats.updatedAt instanceof Date);
});

test('admin middleware verifies tokens and restricts the configured UID', async (t) => {
  const { baseUrl } = await startServer(t);
  assert.equal((await fetch(`${baseUrl}/api/admin/submissions`)).status, 401);
  assert.equal((await fetch(`${baseUrl}/api/admin/submissions`, { headers: adminHeaders('bad-token') })).status, 401);
  assert.equal((await fetch(`${baseUrl}/api/admin/submissions`, { headers: adminHeaders('other-token') })).status, 403);
  const allowed = await fetch(`${baseUrl}/api/admin/submissions`, { headers: adminHeaders() });
  assert.equal(allowed.status, 200);
  assert.equal(allowed.headers.get('cache-control'), 'no-store');
  assert.equal((await allowed.json()).success, true);
});

test('submission pages use cursors and detail, delete and stats stay consistent', async (t) => {
  const { baseUrl, db } = await startServer(t);
  const first = await seed(db, { name: 'First', createdAt: new Date('2027-01-01T00:00:00Z') });
  const second = await seed(db, { name: 'Second', createdAt: new Date('2027-01-03T00:00:00Z') });
  const third = await seed(db, { name: 'Third', createdAt: new Date('2027-01-02T00:00:00Z') });
  await db.collection('stats').doc('site_visits').set({ count: 7 });

  const pageResponse = await fetch(`${baseUrl}/api/admin/submissions?limit=2`, { headers: adminHeaders() });
  const page = (await pageResponse.json()).data;
  assert.deepEqual(page.submissions.map((item) => item.name), ['Second', 'Third']);
  assert.equal(page.hasMore, true);
  assert.ok(page.nextCursor);

  const nextResponse = await fetch(`${baseUrl}/api/admin/submissions?limit=2&cursor=${encodeURIComponent(page.nextCursor)}`, { headers: adminHeaders() });
  const nextPage = (await nextResponse.json()).data;
  assert.deepEqual(nextPage.submissions.map((item) => item.name), ['First']);
  assert.equal(nextPage.hasMore, false);

  const detailResponse = await fetch(`${baseUrl}/api/admin/submissions/${second.id}`, { headers: adminHeaders() });
  assert.equal((await detailResponse.json()).data.message, validContact.message);

  const deleteResponse = await fetch(`${baseUrl}/api/admin/submissions/${third.id}`, { method: 'DELETE', headers: adminHeaders() });
  assert.equal(deleteResponse.status, 200);
  assert.equal(db.collection('contact_submissions').store.has(third.id), false);

  const statsResponse = await fetch(`${baseUrl}/api/admin/stats`, { headers: adminHeaders() });
  const stats = (await statsResponse.json()).data;
  assert.equal(stats.totalVisits, 7);
  assert.equal(stats.totalSubmissions, 2);
  assert.equal(stats.recentSubmissions.length, 2);
  assert.ok(first.id && second.id);
});

test('CSV export streams all rows with spreadsheet-safe escaping and optional columns', async (t) => {
  const { baseUrl, db } = await startServer(t);
  await seed(db, {
    name: 'Comma, Quote " and Unicode ✓',
    message: '=2+2\nLine one, with "quotes"\nLine two ✓',
    createdAt: new Date('2027-01-02T00:00:00Z'),
    ip: '127.0.0.1',
    userAgent: 'Test Agent',
  });
  await seed(db, { name: 'Newest', message: 'Newest message', createdAt: new Date('2027-01-03T00:00:00Z') });

  process.env.STORE_VISITOR_IP = 'true';
  process.env.STORE_VISITOR_USER_AGENT = 'true';
  try {
    const response = await fetch(`${baseUrl}/api/admin/submissions.csv`, { headers: adminHeaders() });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /text\/csv/);
    assert.equal(response.headers.get('content-disposition'), 'attachment; filename="submissions.csv"');
    const csv = await response.text();
    assert.ok(csv.startsWith('Submission ID,Name,Email,Subject,Message,Created At,IP,User Agent\n'));
    assert.ok(csv.includes('Comma, Quote "" and Unicode ✓'));
    assert.ok(csv.includes("'=2+2\nLine one, with \"\"quotes\"\"\nLine two ✓"));
    assert.ok(csv.indexOf('Newest') < csv.indexOf('Comma'));
    assert.ok(csv.includes('127.0.0.1'));
    assert.ok(csv.includes('Test Agent'));
  } finally {
    process.env.STORE_VISITOR_IP = 'false';
    process.env.STORE_VISITOR_USER_AGENT = 'false';
  }
});

test('CORS rejects unapproved browser origins', async (t) => {
  const { baseUrl } = await startServer(t);
  const response = await postJson(baseUrl, '/api/contact', validContact, { Origin: 'https://untrusted.example' });
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { success: false, message: 'Origin not allowed.' });
});
