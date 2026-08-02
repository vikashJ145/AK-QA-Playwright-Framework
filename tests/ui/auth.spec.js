const { test, expect } = require("@playwright/test");

const LoginPage = require("../../pages/LoginPage");
const SignupPage = require("../../pages/SignupPage");
const data = require("../../utils/utilstestdata");

test("Create Login Delete Account", async ({ page }) => {

    const login = new LoginPage(page);
    const signup = new SignupPage(page);

    // Open Website
    await login.openWebsite();

    // Signup
    await login.signup(data.name, data.email);

    // Fill Registration Form
    await signup.fill(data);

    // Verify Account Created
    await expect(
        page.getByRole('heading', { name: 'Account Created!' })
    ).toBeVisible();

    // Click Continue
    await page.locator('a[data-qa="continue-button"]').click();

    // Verify Logged In User
    await expect(
        page.getByText(`Logged in as ${data.name}`)
    ).toBeVisible();

    // Delete Account
    await page.locator('a[href="/delete_account"]').click();

    // Verify Account Deleted
    await expect(
        page.getByRole('heading', { name: 'Account Deleted!' })
    ).toBeVisible();

});