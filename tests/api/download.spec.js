const { test, expect } = require('@playwright/test');
const path = require('path');
const settings = require('../../settings.json');
const { writeFile } = require('../../utils/fsHelper');

test('API-01 | Download a file and save locally', async ({ request }) => {

  const url = settings.downloadFileUrl;

  const response = await request.get(url);

  console.log("URL :", url);
  console.log("Status :", response.status());

  expect(response.status()).toBe(200);

  const buffer = await response.body();

  writeFile(
    path.join('artifacts', 'downloaded.txt'),
    buffer
  );

  writeFile(
    path.join('artifacts', 'download-meta.json'),
    JSON.stringify({
      url,
      size: buffer.length
    })
  );

});