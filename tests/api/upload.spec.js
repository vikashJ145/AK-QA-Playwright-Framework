const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const settings = require('../../settings.json');

test('API-02 | Upload previously downloaded file to upload endpoint (ConvertAPI)', async ({ request }) => {
  const uploadEndpoint = settings.api.uploadEndpoint;
  const secretEnv = settings.api.convertApiSecretEnvVar || 'CONVERT_API_SECRET';
  const secret = process.env[secretEnv];
  const filePath = path.join('artifacts', 'downloaded.txt');

  test.skip(!fs.existsSync(filePath), 'Downloaded file not found - run download test first.');
  test.skip(!secret, `Convert API secret env var ${secretEnv} is not set - skipping upload test.`);

  const formData = {
    // some APIs expect key 'File', others may vary. We send as 'File'.
    File: { value: fs.createReadStream(filePath), options: { filename: 'downloaded.txt' } }
  };

  // Use playwright request.post with multipart/form-data
  const response = await request.post(uploadEndpoint, { multipart: formData });
  expect(response.ok()).toBeTruthy();
  const json = await response.json();
  // save response for inspection
  fs.mkdirSync('artifacts', { recursive: true });
  fs.writeFileSync(path.join('artifacts', 'upload-response.json'), JSON.stringify(json, null, 2));
});
