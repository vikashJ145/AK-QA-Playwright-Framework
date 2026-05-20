const { test, expect } = require('@playwright/test');
const { readJson } = require('../../utils/fsHelper');

test('UI-02 | Read previous outcome and assert content exists', async ({ page }) => {
  const data = readJson('artifacts/test-outcome.json');
  test.skip(!data, 'Dependent outcome file missing: artifacts/test-outcome.json');
  // simple assertion that login flash message contains 'You logged into a secure area!'
  expect(data.loginFlash).toContain('You logged into a secure area!');
});
