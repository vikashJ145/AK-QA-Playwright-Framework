const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');

test('Automation Exercise Login', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openWebsite();


    await login.login(
         "ayushkushwahak123@gmail.com",
        "Ayush@123"
    );

    await expect(
        page.locator('text=Logged in as')
    ).toBeVisible();

});