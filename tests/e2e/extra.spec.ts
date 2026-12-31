import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/api/visit', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, message: 'Visit recorded.' }),
    }),
  );
});

test('hero shows the JMT Core lockup without a 3D mode control', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.brand-hero-logo')).toBeVisible();
  await expect(page.locator('.brand-hero-logo')).toHaveAttribute('alt', /JMT Core/);
  await expect(page.getByRole('button', { name: /3D/i })).toHaveCount(0);
  await expect(page.locator('.sculpture-toggle')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Explore Services' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View Portfolio' }).first()).toBeVisible();
});

test('business solution tiles have equal dimensions at each responsive breakpoint', async ({
  page,
}) => {
  const viewports = [
    { width: 1440, height: 1000, columns: 3 },
    { width: 900, height: 1000, columns: 2 },
    { width: 390, height: 844, columns: 1 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');
    const grid = page.locator('.solution-grid');
    await expect(grid.locator('.solution-card')).toHaveCount(6);
    await grid.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);

    const layout = await grid.evaluate((element) => {
      const cards = Array.from(element.querySelectorAll<HTMLElement>('.solution-card'));
      return {
        columns: getComputedStyle(element).gridTemplateColumns.split(' ').length,
        cards: cards.map((card) => {
          const rect = card.getBoundingClientRect();
          return { width: rect.width, height: rect.height };
        }),
      };
    });

    expect(layout.columns).toBe(viewport.columns);
    for (const card of layout.cards) {
      expect(Math.abs(card.width - layout.cards[0].width)).toBeLessThan(1);
      expect(Math.abs(card.height - layout.cards[0].height)).toBeLessThan(1);
    }
  }
});

test('visitor tracking is session-based and excludes admin routes', async ({ page }) => {
  let visits = 0;
  await page.unroute('**/api/visit');
  await page.route('**/api/visit', (route) => {
    visits += 1;
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, message: 'Visit recorded.' }),
    });
  });

  await page.goto('/');
  await expect.poll(() => visits).toBe(1);
  await page.reload();
  await page.waitForTimeout(250);
  expect(visits).toBe(1);
  await page.goto('/about');
  await page.waitForTimeout(250);
  expect(visits).toBe(1);

  await page.goto('/admin');
  await expect(page.locator('.site-header')).toHaveCount(0);
  await expect(page.locator('.site-footer')).toHaveCount(0);
  await page.waitForTimeout(250);
  expect(visits).toBe(1);

  await page.evaluate(() => window.sessionStorage.clear());
  await page.goto('/');
  await expect.poll(() => visits).toBe(2);
});

test('visitor tracking does not count rejected or unconfirmed responses', async ({ page }) => {
  let attempts = 0;
  await page.unroute('**/api/visit');
  await page.route('**/api/visit', (route) => {
    attempts += 1;
    const body = attempts === 1
      ? { success: false, message: 'Try again later.' }
      : attempts === 2
        ? {}
        : { success: true, message: 'Visit recorded.' };
    return route.fulfill({
      status: attempts === 1 ? 503 : 200,
      contentType: 'application/json',
      body: JSON.stringify(body),
    });
  });

  await page.goto('/');
  await expect.poll(() => attempts).toBe(1);
  expect(await page.evaluate(() => sessionStorage.getItem('jmt-core-visit-recorded'))).toBeNull();
  await page.reload();
  await expect.poll(() => attempts).toBe(2);
  expect(await page.evaluate(() => sessionStorage.getItem('jmt-core-visit-recorded'))).toBeNull();
  await page.reload();
  await expect.poll(() => attempts).toBe(3);
  await expect.poll(() =>
    page.evaluate(() => sessionStorage.getItem('jmt-core-visit-recorded')),
  ).toBe('true');
  await page.reload();
  await page.waitForTimeout(250);
  expect(attempts).toBe(3);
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
