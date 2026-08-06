const { defineConfig } = require('@playwright/test');
const fs = require('fs');

const settings = JSON.parse(
  fs.readFileSync('./settings.json', 'utf8')
);

module.exports = defineConfig({
  timeout: 30 * 1000,
  testDir: './tests',

  fullyParallel: settings.parallel,
  workers: settings.parallel ? 2 : 1,

  // HTML Report
  reporter: [
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never'
    }]
  ],

  use: {
    headless: !settings.headed,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure'
  }
});