const { test } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const { generateEmail } = require('../../utils/testdata');
const { writeJson } = require('../../utils/fsHelper');

test('UI-01 | Login with auto generated email', async ({ page }) => {

    const loginPage = new LoginPage(page);

    const email = generateEmail();
    const password = 'test@123';

    console.log("Generated Email:", email);

    await loginPage.login(email, password);

    const errorLocator = page.locator('p:has-text("incorrect")');

    let errorMsg = 'No error message';

    if (await errorLocator.isVisible()) {
        errorMsg = (await errorLocator.textContent()).trim();
    }

    await writeJson('artifacts/test-outcome.json', {
        email,
        result: errorMsg,
        timestamp: Date.now()
    });

});