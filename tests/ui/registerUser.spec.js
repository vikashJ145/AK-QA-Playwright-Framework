const { test, expect } = require('@playwright/test');
const SignupPage = require('../../pages/SignupPage');

test('Register User Successfully', async ({ page }) => {
    const signupPage = new SignupPage(page);

    const user = {
    name: 'Ayush Kumar',
    email: `user_${Date.now()}_${Math.floor(Math.random() * 10000)}@testmail.com`,
    password: 'Test@123',
    day: '10',
    month: '5',
    year: '1998',
    firstName: 'Ayush',
    lastName: 'Kumar',
    company: 'ABC Pvt Ltd',
    address1: '123 Main Street',
    address2: 'Near City Mall',
    country: 'India',
    state: 'Madhya Pradesh',
    city: 'Bhopal',
    zipcode: '462001',
    mobileNumber: '9876543210'
};

    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation Exercise/);

    await signupPage.navigateToLogin();
    await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible()
    await signupPage.enterSignupDetails(user.name, user.email);
    await expect(
    page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();
    await signupPage.fillAccountInformation(user);
    await signupPage.fillAddressDetails(user);
    await signupPage.createAccount();
    await expect(page.locator('h2[data-qa="account-created"]')).toBeVisible();
    await signupPage.continue();

    await expect(page.locator('a:has-text("Logged in as")')).toContainText(user.name);

    await signupPage.deleteAccount();
    await expect(page.locator('h2[data-qa="account-deleted"]')).toBeVisible();
    await signupPage.continue();
});