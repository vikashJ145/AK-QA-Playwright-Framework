const { test, expect } = require('@playwright/test');
const settings = require('../../settings.json');

test('API-03 | Authenticated request using token from env', async ({ request }) => {
  const tokenEnv = settings.api.authTokenEnvVar || 'API_AUTH_TOKEN';
  const token = process.env[tokenEnv];
  test.skip(!token, `Auth token environment variable ${tokenEnv} not set - skipping.`);

  // We'll use httpbin.org/bearer which validates bearer token and returns authenticated: true
  const response = await request.get('https://httpbin.org/bearer', {
    headers: { Authorization: `Bearer ${token}` }
  });
  expect(response.ok()).toBeTruthy();
  const json = await response.json();
  expect(json.authenticated).toBeTruthy();
});
