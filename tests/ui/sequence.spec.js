const { test, expect } = require('@playwright/test');

test('UI-04 | Sequence test - visits a page and checks header', async ({ page }) => {
  await page.goto('https://www.w3.org/');
  const h1 = await page.textContent('h1');
  expect(typeof h1).toBe('string');
});
