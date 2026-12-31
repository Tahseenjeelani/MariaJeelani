import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({ page }) => {
  await page.route('**/api/visit', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, message: 'Visit recorded.' }),
    }),
  );
});

test('homepage renders featured projects and opens an interactive operations demo', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page).toHaveTitle('JMT Core — Digital Solutions. Real Business Impact.');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Digital Solutions');
  await expect(page.getByRole('heading', { name: 'Business Operations PWA' })).toBeVisible();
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

test('site stays dark without theme controls and approach steps remain interactive', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  await expect(page.locator('.theme-toggle')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /switch to .* theme/i })).toHaveCount(0);

  await page.evaluate(() => {
    localStorage.setItem('jmt-theme', 'light');
    localStorage.setItem('mj-theme', 'light');
  });
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(8, 9, 13)');

  await page.goto('/about');
  await page.getByRole('button', { name: '02 Strategize' }).click();
  await expect(page.getByRole('heading', { name: 'Clarity before complexity.' })).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.locator('.theme-toggle')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /switch to .* theme/i })).toHaveCount(0);
});

test('portfolio filters, search and demos work', async ({ page }) => {
  await page.goto('/portfolio');
  const grid = page.locator('.project-grid');
  await page.getByRole('button', { name: 'Platforms', exact: true }).click();
  await expect(grid.getByRole('heading', { name: 'Business Operations PWA' })).toHaveCount(0);
  await expect(grid.getByRole('heading', { name: 'Communication Platform' })).toBeVisible();
  await page.getByRole('button', { name: 'All projects' }).click();
  await expect(grid.getByRole('heading', { name: 'Business Operations PWA' })).toBeVisible();

  await page.getByLabel('Search projects').fill('education portal');
  await expect(grid.getByRole('heading', { name: 'Education Portal' })).toBeVisible();
  await expect(grid.getByRole('heading', { name: 'Communication Platform' })).toHaveCount(0);
  await page.getByLabel('Search projects').fill('');
  await expect(grid.getByRole('heading', { name: 'Communication Platform' })).toBeVisible();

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

test('contact page validates and maps an enquiry to the backend contract', async ({ page }) => {
  await page.route('**/api/contact', async (route) => {
    const payload = route.request().postDataJSON();
    expect(payload).toMatchObject({
      name: 'Website Test',
      email: 'test@example.com',
      subject: 'Website development',
      website: '',
    });
    expect(payload.message).toContain('Automated sample enquiry');
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, message: 'Your message has been submitted successfully.' }),
    });
  });
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.getByText('Please enter at least 2 characters.')).toBeVisible();
  await page.getByLabel('Full name').fill('Website Test');
  await page.getByLabel('Email address').fill('test@example.com');
  await page.getByLabel('Service required').selectOption('website');
  await page
    .getByLabel('Project description')
    .fill('Automated sample enquiry to verify the website form and backend mapping.');
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Good things start here.' })).toBeVisible();
  await expect(page.getByText('Your message has been submitted successfully.')).toBeVisible();
});

test('contact preserves entered information and allows retry after a backend failure', async ({
  page,
}) => {
  let attempts = 0;
  await page.route('**/api/contact', async (route) => {
    attempts += 1;
    await route.fulfill({
      status: attempts === 1 ? 503 : 201,
      contentType: 'application/json',
      body: JSON.stringify(
        attempts === 1
          ? { success: false, message: 'Unable to submit your message. Please try again.' }
          : { success: true, message: 'Your message has been submitted successfully.' },
      ),
    });
  });
  await page.goto('/contact');
  await page.getByLabel('Full name').fill('Retry Test');
  await page.getByLabel('Email address').fill('retry@example.com');
  await page.getByLabel('Service required').selectOption('website');
  await page
    .getByLabel('Project description')
    .fill('This enquiry should remain available when the first request fails.');
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.locator('.form-error[role="alert"]')).toContainText('Unable to submit your message');
  await expect(page.getByLabel('Full name')).toHaveValue('Retry Test');
  await expect(page.getByLabel('Project description')).toHaveValue(
    'This enquiry should remain available when the first request fails.',
  );
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Good things start here.' })).toBeVisible();
  expect(attempts).toBe(2);
});

test('start-a-project wizard validates, reviews and submits through the backend', async ({ page }) => {
  await page.route('**/api/contact', async (route) => {
    const payload = route.request().postDataJSON();
    expect(payload).toMatchObject({
      name: 'Wizard Test',
      email: 'wizard@example.com',
      subject: 'Website development',
      website: '',
    });
    expect(payload.message).toContain('Business name: Example Ltd');
    expect(payload.message).toContain('Approximate budget: $1,000–$5,000');
    expect(payload.message).toContain('Expected timeline: 1–3 months');
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, message: 'Your message has been submitted successfully.' }),
    });
  });
  await page.goto('/start-project?service=business-automation');
  await expect(page.getByRole('radio', { name: 'Business automation' })).toBeChecked();
  await page.getByRole('radio', { name: 'Website development' }).click();
  await page
    .getByLabel(/Project description/)
    .fill('We need a new brochure website with an enquiry form for our services business.');
  await page.getByRole('button', { name: 'Continue' }).first().evaluate((button) => {
    (button as HTMLButtonElement).click();
  });
  await page.getByLabel('Full name').fill('Wizard Test');
  await page.getByLabel('Email address').fill('wizard@example.com');
  await page.getByLabel('Business name').fill('Example Ltd');
  await page.getByLabel('Estimated budget').selectOption('$1,000–$5,000');
  await page.getByLabel('Preferred timeline').selectOption('1–3 months');
  await page.getByRole('button', { name: 'Continue' }).evaluate((button) => {
    (button as HTMLButtonElement).click();
  });
  await expect(page.getByRole('heading', { name: 'Review your project brief' })).toBeVisible();
  await expect(page.locator('.review-list').getByText('Website development')).toBeVisible();
  await expect(page.getByText(/brochure website/)).toBeVisible();
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(
    page.getByRole('heading', { name: 'Thank you — your project brief is in.' }),
  ).toBeVisible();
  await expect(page.getByText('Your message has been submitted successfully.')).toBeVisible();
});

test('guide is labelled as a local preview and provides useful replies', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open JMT Core guide' }).click();
  await expect(page.getByText('LOCAL PREVIEW / AI NOT CONNECTED')).toBeVisible();
  await page.getByRole('button', { name: 'What do you offer?' }).click();
  await expect(
    page.getByText(
      /website development, progressive web applications, custom business software and business automation/,
    ),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Close JMT Core guide', exact: true }).first().click();
});

test('project pages, legacy redirect, legal pages and metadata routes work', async ({
  page,
  request,
}) => {
  await page.goto('/portfolio/business-operations');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Business Operations PWA');
  await expect(
    page.getByText(
      'No verified business outcomes or performance statistics have been provided. This is a presentation concept, not a claim about a delivered client project.',
    ),
  ).toBeVisible();

  await page.goto('/work/business-operations');
  await expect(page).toHaveURL(/\/portfolio\/business-operations$/);

  await page.goto('/privacy');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Privacy policy');
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain('Sitemap: http://127.0.0.1:3100/sitemap.xml');
  const sitemap = await request.get('/sitemap.xml');
  const sitemapText = await sitemap.text();
  expect(sitemapText).toContain('/portfolio/education-portal');
  expect(sitemapText).toContain('/services/progressive-web-apps');
  expect(sitemapText).toContain('/business-solutions');
  expect(sitemapText).toContain('/start-project');
  const og = await request.get('/og-image.png');
  expect(og.status()).toBe(200);
});

test('services dropdown, service pages and footer links lead to functional pages', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Services', exact: true }).click();
  await page.getByRole('menuitem', { name: /Progressive Web Applications/ }).click();
  await expect(page).toHaveURL(/\/services\/progressive-web-apps$/);
  await expect(page.getByRole('heading', { name: 'Progressive Web Applications' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Frequently asked questions' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Home' }).first()).toBeVisible();

  await page.goto('/services/business-automation');
  await expect(page.getByRole('heading', { name: 'Business Process Automation' })).toBeVisible();

  await page.goto('/');
  await page.getByRole('link', { name: 'Custom Software', exact: true }).click();
  await expect(page).toHaveURL(/\/services\/custom-software$/);
});

test('mobile navigation expands services and layout does not overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await page.getByRole('button', { name: '02 Services' }).click();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'Progressive Web Apps' })
    .click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toHaveCount(0);
  await expect(page).toHaveURL(/\/services\/progressive-web-apps$/);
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
});

test('homepage service links lead to detail pages that preselect the enquiry service', async ({
  page,
}) => {
  await page.goto('/');
  await page
    .locator('.service-card')
    .nth(1)
    .getByRole('link', { name: 'Explore Progressive Web Applications service' })
    .click();
  await expect(page).toHaveURL(/\/services\/progressive-web-apps$/);
  await page.getByRole('main').getByRole('link', { name: 'Start a Project' }).first().click();
  await expect(page).toHaveURL(/\/start-project\?service=progressive-web-apps$/);
  await expect(
    page.getByRole('radio', { name: 'Progressive web application (PWA)' }),
  ).toBeChecked();
});

test('homepage explains the business in five seconds: services, featured work and solutions are discoverable', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Explore Services' })).toHaveAttribute(
    'href',
    '/services',
  );
  await expect(page.getByRole('link', { name: 'View Portfolio' }).first()).toHaveAttribute(
    'href',
    '/portfolio',
  );
  await expect(
    page.getByRole('heading', { name: /What we can build for your business/ }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Business Process Automation' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: /Solutions for real business challenges/ }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: /Featured projects/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View Full Portfolio' }).first()).toHaveAttribute(
    'href',
    '/portfolio',
  );

  await page.goto('/business-solutions');
  await expect(page.getByRole('heading', { name: /Technology organised/ })).toBeVisible();
  await expect(page.getByText('Coming Soon').first()).toBeVisible();

  await page.goto('/about');
  await expect(page.getByRole('heading', { name: 'About JMT Core' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Our vision' })).toBeVisible();
});

test('contact page form preselects the service from a service link', async ({ page }) => {
  await page.goto('/contact?category=pwa');
  await expect(page.getByLabel('Service required')).toHaveValue('pwa');
});
