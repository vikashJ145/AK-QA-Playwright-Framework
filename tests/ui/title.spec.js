const { test, expect } = require('@playwright/test');

test('UI-03 | Home page title example.com', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example Domain');
});
