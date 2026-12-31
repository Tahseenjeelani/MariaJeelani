import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  timeout: 45000,
  expect: { timeout: 10000 },
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:3100',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
      args:
        process.platform === 'linux'
          ? [
              '--no-sandbox',
              '--disable-setuid-sandbox',
              '--disable-dev-shm-usage',
              '--use-gl=angle',
              '--use-angle=swiftshader',
              '--enable-unsafe-swiftshader',
            ]
          : [],
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } },
    },
  ],
  webServer: {
    command: 'npm run dev -- --port 3100',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
    env: {
      NEXT_PUBLIC_SITE_URL: 'http://127.0.0.1:3100',
      // Browser tests intercept this local API origin; no production backend is hardcoded.
      NEXT_PUBLIC_API_URL: 'http://127.0.0.1:3100',
      // Dummy public client settings let the admin UI run against intercepted Auth/API fixtures.
      NEXT_PUBLIC_FIREBASE_API_KEY: 'browser-test-api-key',
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: 'browser-test.firebaseapp.com',
      NEXT_PUBLIC_FIREBASE_PROJECT_ID: 'browser-test-project',
      NEXT_PUBLIC_FIREBASE_APP_ID: 'browser-test-app-id',
    },
  },
});
