
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  // Global timeout
  timeout: 120000,

  // Assertion timeout
  expect: {
    timeout: 5000
  },

  // Enable parallel execution
  fullyParallel: true,

  // Prevent test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests twice
  retries: process.env.CI ? 2 : 0,

  // Run 2 workers
  workers: process.env.CI ? 2 : undefined,

  // HTML report
  reporter: 'html',

  // Shared settings for all browsers
  use: {
    headless: true,

    // Capture video only when test fails
    video: 'retain-on-failure',

    // Capture trace on first retry
    trace: 'on-first-retry',

    // Browser permissions
    permissions: ['geolocation', 'notifications'],

    // Screenshot on failure
    screenshot: 'only-on-failure',
  },

  // Browser projects
  projects: [

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },

  ], 

});
