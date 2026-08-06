const BasePage = require('./BasePage');

class SignupPage extends BasePage {
    constructor(page) {
        super(page);

        this.signupLoginLink = 'a[href="/login"]';
        this.nameInput = 'input[data-qa="signup-name"]';
        this.emailInput = 'input[data-qa="signup-email"]';
        this.signupButton = 'button[data-qa="signup-button"]';

        this.titleMr = '#id_gender1';
        this.passwordInput = '#password';
        this.dayDropdown = '#days';
        this.monthDropdown = '#months';
        this.yearDropdown = '#years';
        this.newsletterCheckbox = '#newsletter';
        this.offersCheckbox = '#optin';

        this.firstName = '#first_name';
        this.lastName = '#last_name';
        this.company = '#company';
        this.address1 = '#address1';
        this.address2 = '#address2';
        this.country = '#country';
        this.state = '#state';
        this.city = '#city';
        this.zipcode = '#zipcode';
        this.mobileNumber = '#mobile_number';

        this.createAccountButton = 'button[data-qa="create-account"]';
        this.continueButton = 'a[data-qa="continue-button"]';
        this.deleteAccountButton = 'a[href="/delete_account"]';
    }

    async navigateToLogin() {
        await this.click(this.signupLoginLink);
    }

    async enterSignupDetails(name, email) {
        await this.type(this.nameInput, name);
        await this.type(this.emailInput, email);
        await this.click(this.signupButton);
    }

    async fillAccountInformation(user) {
        await this.click(this.titleMr);
        await this.type(this.passwordInput, user.password);
        await this.page.selectOption(this.dayDropdown, user.day);
        await this.page.selectOption(this.monthDropdown, user.month);
        await this.page.selectOption(this.yearDropdown, user.year);
        await this.click(this.newsletterCheckbox);
        await this.click(this.offersCheckbox);
    }

    async fillAddressDetails(user) {
        await this.type(this.firstName, user.firstName);
        await this.type(this.lastName, user.lastName);
        await this.type(this.company, user.company);
        await this.type(this.address1, user.address1);
        await this.type(this.address2, user.address2);
        await this.page.selectOption(this.country, user.country);
        await this.type(this.state, user.state);
        await this.type(this.city, user.city);
        await this.type(this.zipcode, user.zipcode);
        await this.type(this.mobileNumber, user.mobileNumber);
    }

    async createAccount() {
        await this.click(this.createAccountButton);
    }

    async continue() {
    await this.page.locator(this.continueButton).waitFor({
        state: 'visible'
    });

    await this.page.locator(this.continueButton).click({
        force: true
    });
}

    async deleteAccount() {
    await this.page.locator(this.deleteAccountButton).waitFor();

    await this.page.locator(this.deleteAccountButton).click({
        force: true
    });
}
}

module.exports = SignupPage;