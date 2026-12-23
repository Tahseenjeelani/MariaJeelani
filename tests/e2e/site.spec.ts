import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('homepage renders, filters work and opens an interactive operations demo', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Maria Jeelani — Digital Solutions. Real Business Impact.');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Digital Solutions');
  await expect(page.getByRole('heading', { name: 'Business Operations PWA' })).toBeVisible();
  await page.getByRole('button', { name: 'Platforms', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Business Operations PWA' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Communication Platform' })).toBeVisible();
  await page.getByRole('button', { name: 'All projects' }).click();
  await page.getByRole('button', { name: 'Launch Business Operations PWA demo' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Complaints', exact: true }).click();
  await dialog.getByRole('button', { name: 'Resolve' }).first().click();
  await expect(dialog.getByText('Resolved', { exact: true })).toHaveCount(2);
  await dialog.getByRole('button', { name: 'Audit', exact: true }).click();
  await expect(dialog.getByText('Complaint CMP-001 marked resolved')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('theme switching persists and approach steps are interactive', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.getByRole('button', { name: '02 Strategize' }).click();
  await expect(page.getByRole('heading', { name: 'Clarity before complexity.' })).toBeVisible();
});

test('communication and education previews are explicitly local', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Launch Communication Platform demo' }).click();
  let dialog = page.getByRole('dialog');
  await dialog
    .getByRole('textbox', { name: 'Message to sample conversation' })
    .fill('A local test message');
  await dialog.getByRole('button', { name: 'Send sample message' }).click();
  await expect(dialog.getByText('A local test message', { exact: true })).toBeVisible();
  await dialog.getByRole('button', { name: 'Close demo' }).click();
  await page.getByRole('button', { name: 'Launch Education Portal demo' }).click();
  dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Mark lesson complete' }).click();
  await expect(dialog.getByText('Lesson complete — 100%')).toBeVisible();
  await dialog.getByRole('button', { name: 'Files', exact: true }).click();
  await expect(
    dialog.getByText('No file is uploaded. Selection stays in this browser.'),
  ).toBeVisible();
});

test('enquiry validates and saves a real sample submission', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.getByText('Please enter at least 2 characters.')).toBeVisible();
  await page.getByLabel('Full name').fill('Website Test');
  await page.getByLabel('Email address').fill('test@example.com');
  await page.getByLabel('Service required').selectOption('website');
  await page
    .getByLabel('Project description')
    .fill('Automated sample enquiry to verify the website form and local storage.');
  await page.waitForTimeout(3200);
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Good things start here.' })).toBeVisible();
  await expect(page.getByText(/MJ-[A-F0-9]{8}/)).toBeVisible();
  await expect(page.getByText(/Email notifications are not connected/)).toBeVisible();
});

test('guide is labelled as a local preview and provides useful replies', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open MJ guide' }).click();
  await expect(page.getByText('LOCAL PREVIEW / AI NOT CONNECTED')).toBeVisible();
  await page.getByRole('button', { name: 'What do you offer?' }).click();
  await expect(
    page.getByText(
      /website development, progressive web applications, custom business software and business automation/,
    ),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Close MJ guide', exact: true }).first().click();
});

test('case studies, legal pages and metadata routes work', async ({ page, request }) => {
  await page.goto('/work/business-operations');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Business Operations PWA');
  await expect(
    page.getByText(
      'No verified business outcomes or performance statistics have been provided. This is a presentation concept, not a claim about a delivered client project.',
    ),
  ).toBeVisible();
  await page.goto('/privacy');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Privacy policy');
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain('Sitemap: https://mariajeelani.com/sitemap.xml');
  const sitemap = await request.get('/sitemap.xml');
  expect(await sitemap.text()).toContain('/work/education-portal');
  const og = await request.get('/og-image.png');
  expect(og.status()).toBe(200);
});

test('mobile navigation works and layout does not overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: '02 Services' })
    .click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toHaveCount(0);
});

test('homepage has no critical or serious accessibility violations', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(1200);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  const serious = results.violations.filter(
    (item) => item.impact === 'critical' || item.impact === 'serious',
  );
  expect(
    serious.map((item) => ({
      id: item.id,
      description: item.description,
      nodes: item.nodes.map((node) => node.target),
    })),
  ).toEqual([]);
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await page.waitForTimeout(400);
  const lightResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(
    lightResults.violations.filter(
      (item) => item.impact === 'critical' || item.impact === 'serious',
    ),
  ).toEqual([]);
});

test('service links preselect the enquiry category', async ({ page }) => {
  await page.goto('/');
  await page
    .locator('.service-card')
    .nth(1)
    .getByRole('link', { name: 'Explore PWA Services' })
    .click();
  await expect(page.getByLabel('Service required')).toHaveValue('pwa');
});

test('homepage explains the business in five seconds: services, automation and solutions are discoverable', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Explore Our Work' })).toHaveAttribute(
    'href',
    '#portfolio',
  );
  await expect(page.getByRole('link', { name: 'Discuss Your Project' }).first()).toBeVisible();
  await expect(
    page.getByRole('heading', { name: /What we can build for your business/ }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Business Automation' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: /Solutions for real business challenges/ }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: /Our portfolio/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Planned future services' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Logistics & Supply Chain Solutions' }),
  ).toBeVisible();
});
