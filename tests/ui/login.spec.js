const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
<<<<<<< HEAD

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

=======
const { writeJson } = require('../../utils/fsHelper');
const { generateEmail } = require('../../utils/emailHelper'); 

test('UI-01 | Login with auto generated email', async ({ page }) => {

  const loginPage = new LoginPage(page);

  const email = generateEmail();
  const password = 'test@123';

  console.log("Generated Email:", email);

  await loginPage.login(
    'https://automationexercise.com/login',
    email,
    password
  );

  const errorLocator = page.locator('p:has-text("incorrect")');

  let errorMsg = 'No error message';

  if (await errorLocator.isVisible()) {
    errorMsg = await errorLocator.textContent();
  }

  await writeJson('artifacts/test-outcome.json', {
    email: email,
    result: errorMsg.trim(),
    timestamp: Date.now()
  });
>>>>>>> e138d20cc91a642ac28153c98dfca715355c589c
});