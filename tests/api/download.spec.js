const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const settings = require('../../settings.json');
const { writeFile } = require('../../utils/fsHelper');

test('API-01 | Download a file and save locally', async ({ request }) => {
  const url = settings.downloadFileUrl;
  const response = await request.get(url);
  expect(response.ok()).toBeTruthy();
  const buffer = await response.body();
  const savePath = path.join('artifacts', 'downloaded.txt');
  writeFile(savePath, buffer);
  // save a small metadata file to reuse
  writeFile(path.join('artifacts', 'download-meta.json'), JSON.stringify({ url, size: buffer.length }));
});
