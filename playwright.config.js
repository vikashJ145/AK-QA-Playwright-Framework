const fs = require('fs');
const { defineConfig, devices } = require('@playwright/test');

const settings = JSON.parse(
  fs.readFileSync('./settings.json', 'utf-8')
);

module.exports = defineConfig({
  timeout: 30 * 1000,
  testDir: './tests',
  fullyParallel: settings.parallel,
  workers: settings.parallel ? 2 : 1,

  use: {
    headless: !settings.headed,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure'
  },

  projects: [
    {
      name: 'Chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'Firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
  ],

  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
  ],
});