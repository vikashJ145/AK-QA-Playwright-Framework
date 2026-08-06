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
    await signup.fillAccountInformation(data);
    await signup.fillAddressDetails(data);
    await signup.createAccount();

    // Verify Account Created
    await expect(
        page.getByRole("heading", { name: "Account Created!" })
    ).toBeVisible();

    // Click Continue
    await signup.continue();

    // Verify Logged In User
    await expect(
        page.getByText(`Logged in as ${data.name}`)
    ).toBeVisible();

    // Delete Account
    await signup.deleteAccount();

    // Verify Account Deleted
    await expect(
        page.getByRole("heading", { name: "Account Deleted!" })
    ).toBeVisible();
});