import { test, expect } from '@playwright/test';

test('hero offers an interactive 3D sculpture with a static fallback', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.sculpture-image')).toBeVisible();
  await page.getByRole('button', { name: 'EXPLORE IN 3D' }).click();
  await expect(page.locator('.sculpture-canvas canvas')).toBeVisible();
  await expect(page.locator('.sculpture-image')).toHaveClass(/sculpture-hidden/);
  await page.getByRole('button', { name: 'BACK TO ART' }).click();
  await expect(page.locator('.sculpture-canvas')).toHaveCount(0);
  await expect(page.locator('.sculpture-image')).not.toHaveClass(/sculpture-hidden/);
});

test('API rejects cross-origin requests, malformed bodies and honeypot submissions', async ({
  request,
}) => {
  const crossOrigin = await request.post('/api/enquiry', {
    headers: { Origin: 'https://untrusted.example' },
    data: {},
  });
  expect(crossOrigin.status()).toBe(403);
  const malformed = await request.post('/api/enquiry', {
    headers: { 'Content-Type': 'application/json' },
    data: '{invalid',
  });
  expect(malformed.status()).toBe(400);
  const honeypot = await request.post('/api/enquiry', {
    data: {
      name: 'Sample Person',
      email: 'sample@example.com',
      category: 'website',
      description: 'A sample project description for honeypot testing.',
      website: 'spam.example',
      startedAt: Date.now() - 10000,
    },
  });
  expect(honeypot.status()).toBe(400);
});
