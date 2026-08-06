const BasePage = require("./BasePage");

class LoginPage extends BasePage {
    constructor(page) {
        super(page);

        this.email = 'input[data-qa="login-email"]';
        this.password = 'input[data-qa="login-password"]';
        this.loginBtn = 'button[data-qa="login-button"]';

        this.signupName = 'input[data-qa="signup-name"]';
        this.signupEmail = 'input[data-qa="signup-email"]';
        this.signupBtn = 'button[data-qa="signup-button"]';
    }

    async openWebsite() {
        await this.page.goto("https://automationexercise.com/");
    }

    async signup(name, email) {
        await this.page.locator('a[href="/login"]').click();
        await this.page.fill(this.signupName, name);
        await this.page.fill(this.signupEmail, email);
        await this.page.click(this.signupBtn);
    }

    async login(email, password) {
        await this.openWebsite();
        await this.page.locator('a[href="/login"]').click();
        await this.page.fill(this.email, email);
        await this.page.fill(this.password, password);
        await this.page.click(this.loginBtn);
    }
}

module.exports = LoginPage;