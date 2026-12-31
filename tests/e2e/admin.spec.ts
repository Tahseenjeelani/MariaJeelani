import { test, expect, type Page } from '@playwright/test';

const firstSubmission = {
  id: 'submission-1',
  name: 'First Visitor',
  email: 'first@example.com',
  subject: 'Website development',
  message: 'First line\nSecond <b>line</b>',
  createdAt: '2027-01-02T10:00:00.000Z',
};
const secondSubmission = {
  ...firstSubmission,
  id: 'submission-2',
  name: 'Second Visitor',
  email: 'second@example.com',
  message: 'A separate enquiry',
  createdAt: '2027-01-03T10:00:00.000Z',
};

async function mockAdministrator(page: Page) {
  let deleted = false;
  let visitRequests = 0;
  let csvAuthorization = '';

  await page.route('**/api/visit', (route) => {
    visitRequests += 1;
    return route.fulfill({ status: 200, body: JSON.stringify({ success: true }) });
  });

  await page.route('https://identitytoolkit.googleapis.com/**', async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith('/accounts:signInWithPassword')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          kind: 'identitytoolkit#VerifyPasswordResponse',
          localId: 'admin-uid',
          email: 'admin@example.com',
          idToken: 'admin-token',
          refreshToken: 'refresh-token',
          expiresIn: '3600',
          registered: true,
        }),
      });
    }
    if (url.pathname.endsWith('/accounts:lookup')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          kind: 'identitytoolkit#GetAccountInfoResponse',
          users: [{
            localId: 'admin-uid',
            email: 'admin@example.com',
            emailVerified: false,
            displayName: 'Browser Test Admin',
            providerUserInfo: [{
              providerId: 'password',
              rawId: 'admin@example.com',
              email: 'admin@example.com',
            }],
          }],
        }),
      });
    }
    return route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({ error: { message: 'Unexpected test Auth request' } }),
    });
  });

  await page.route('https://securetoken.googleapis.com/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        access_token: 'admin-token',
        expires_in: '3600',
        token_type: 'Bearer',
        refresh_token: 'refresh-token',
        user_id: 'admin-uid',
        project_id: 'browser-test-project',
      }),
    }),
  );

  await page.route('**/api/admin/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const authorization = request.headers().authorization || '';
    if (authorization !== 'Bearer admin-token') {
      return route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ success: false, message: 'Authentication required.' }),
      });
    }

    const active = deleted ? [secondSubmission] : [firstSubmission, secondSubmission];
    if (url.pathname === '/api/admin/stats') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            totalVisits: 12,
            totalSubmissions: active.length,
            recentSubmissions: active.slice(0, 5),
          },
        }),
      });
    }
    if (url.pathname === '/api/admin/submissions') {
      const cursor = url.searchParams.get('cursor');
      const pageItems = cursor ? active.slice(1) : active.slice(0, 1);
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            submissions: pageItems,
            hasMore: !cursor && active.length > 1,
            nextCursor: !cursor && active.length > 1 ? 'next-page' : null,
          },
        }),
      });
    }
    if (url.pathname === '/api/admin/submissions.csv') {
      csvAuthorization = authorization;
      return route.fulfill({
        status: 200,
        contentType: 'text/csv; charset=utf-8',
        headers: { 'Content-Disposition': 'attachment; filename="submissions.csv"' },
        body: 'Submission ID,Name,Email,Subject,Message,Created At\n"submission-2","Second Visitor"\n',
      });
    }
    if (url.pathname === '/api/admin/submissions/submission-1' && request.method() === 'GET') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, data: firstSubmission }),
      });
    }
    if (url.pathname === '/api/admin/submissions/submission-1' && request.method() === 'DELETE') {
      deleted = true;
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, message: 'Submission deleted.' }),
      });
    }
    return route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({ success: false, message: 'Not found.' }),
    });
  });

  return {
    get visitRequests() { return visitRequests; },
    get csvAuthorization() { return csvAuthorization; },
  };
}

test('admin login and dashboard use authorized real-data-shaped API fixtures', async ({ page }) => {
  test.setTimeout(90000);
  const fixtures = await mockAdministrator(page);
  await page.goto('/admin');

  await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  await expect(page.locator('.site-header')).toHaveCount(0);
  await expect(page.locator('.site-footer')).toHaveCount(0);
  await page.getByLabel('Email address').fill('admin@example.com');
  await page.getByLabel('Password').fill('browser-test-password');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('heading', { name: 'JMT Core Admin' })).toBeVisible();
  await expect(page.locator('.admin-card').nth(0)).toContainText('12');
  await expect(page.locator('.admin-card').nth(1)).toContainText('2');
  await expect(page.getByRole('button', { name: 'View' }).first()).toBeVisible();

  await page.getByRole('button', { name: 'Load more submissions' }).click();
  await expect(page.getByText('Second Visitor', { exact: true }).first()).toBeVisible();
  await page.getByRole('button', { name: 'View' }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const message = page.locator('.admin-message');
  await expect(message).toBeVisible();
  expect(await message.textContent()).toBe('First line\nSecond <b>line</b>');
  expect(await message.evaluate((element) => getComputedStyle(element).whiteSpace)).toBe('pre-wrap');
  await page.getByRole('button', { name: 'Close submission detail' }).click();

  await page.getByRole('button', { name: 'Delete' }).first().click();
  await expect(page.getByRole('alertdialog')).toBeVisible();
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Delete' }).first().click();
  await page.getByRole('button', { name: 'Delete submission' }).click();
  await expect(page.getByText('Submission deleted. Dashboard totals have been refreshed.')).toBeVisible();
  await expect(page.getByText('First Visitor', { exact: true })).toHaveCount(0);

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download CSV' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('submissions.csv');
  expect(fixtures.csvAuthorization).toBe('Bearer admin-token');

  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  expect(fixtures.visitRequests).toBe(0);
});
