# Playwright POM Assignment (JS)

This repository contains a ready-to-run Playwright Page Object Model example to satisfy the assignment:
- 4 UI tests (POM)
- 3 API tests (download, upload, auth)
- Settings to switch parallel/serial and headed/headless modes
- Test outcome saved to file and reused in another test

## Prerequisites

- Node.js (LTS) installed
- Git (to push to GitHub)
- (Optional) ConvertAPI secret if you want the upload test to actually hit ConvertAPI:
  - Set environment variable `CONVERT_API_SECRET` with your secret.
- (Optional) For API auth test, set `API_AUTH_TOKEN` env var or update `settings.json`.

## Setup (run locally)

```bash
# 1. extract the project folder (already provided as zip in this deliverable)
cd playwright-pom-assignment

# 2. install dependencies
npm install

# 3. optionally set env variables (for upload/auth API tests)
export CONVERT_API_SECRET=your_convertapi_secret
export API_AUTH_TOKEN=some_token_for_api_auth_test

# 4. Run all tests (uses settings.json to pick parallel/headed)
npm test

# To run headed:
npm run test:headed

# To view the HTML report (after running tests)
npx playwright show-report
```

## What to change for ConvertAPI upload (if required)
Open `settings.json` and set `api.uploadEndpoint` to the upload endpoint you want to use.
By default the upload test expects an environment variable `CONVERT_API_SECRET` to be present.

## Files & Structure
- `pages/` - Page Objects
- `tests/ui/` - UI tests
- `tests/api/` - API tests (download, upload, auth)
- `utils/` - helper utilities
- `settings.json` - runtime flags (parallel/headed, api endpoints)
- `playwright.config.js` - reads `settings.json`

