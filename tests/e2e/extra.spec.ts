import { test, expect } from '@playwright/test';

test('hero shows the JMT Core lockup and preserves the optional 3D artwork', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.brand-hero-logo')).toBeVisible();
  await expect(page.locator('.brand-hero-logo')).toHaveAttribute('alt', /JMT Core/);
  await page.getByRole('button', { name: 'EXPLORE IN 3D' }).click();
  await expect(page.getByRole('button', { name: 'BACK TO BRAND' })).toBeVisible();
  await expect(page.locator('.sculpture-canvas canvas')).toBeVisible();
  await expect(page.locator('.brand-hero-logo')).toHaveCount(0);
  await page.getByRole('button', { name: 'BACK TO BRAND' }).click();
  await expect(page.locator('.sculpture-canvas')).toHaveCount(0);
  await expect(page.locator('.brand-hero-logo')).toBeVisible();
});

test('homepage client chunks and project cards load without runtime errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await page.goto('/');
  await expect(page.locator('.project-card')).toHaveCount(3);
  await expect(page.locator('body')).not.toContainText('Maria Jeelani');
  await page.getByRole('button', { name: 'Launch Business Operations PWA demo' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(errors).toEqual([]);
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
