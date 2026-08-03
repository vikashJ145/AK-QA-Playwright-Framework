const fs = require('fs');
<<<<<<< HEAD
const settings = JSON.parse(fs.readFileSync('./settings.json').toString());

/**
 * This config reads settings.json to toggle parallel execution and headed/headless.
 * - settings.parallel: true -> uses default workers (parallel). false -> workers: 1 (serial)
 * - settings.headed: true -> run headed (headless: false)
 */

const config = {
  timeout: 30 * 1000,
  testDir: './tests',
  // choose 1 worker when parallel is false
  workers: settings.parallel ? undefined : 1,
  use: {
    headless: settings.headed ? false : true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry'
  },
  reporter: [['list'], ['html', { outputFolder: 'reports/html-report' }]]
};

module.exports = config;
=======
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
>>>>>>> e138d20cc91a642ac28153c98dfca715355c589c
