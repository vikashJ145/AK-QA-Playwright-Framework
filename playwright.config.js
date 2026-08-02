const fs = require('fs');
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
