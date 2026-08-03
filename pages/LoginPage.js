const BasePage = require("./BasePage");

class LoginPage extends BasePage {
    constructor(page) {
        super(page);

        // Login
        this.email = 'input[data-qa="login-email"]';
        this.password = 'input[data-qa="login-password"]';
        this.loginBtn = 'button[data-qa="login-button"]';

        // Signup
        this.signupName = 'input[data-qa="signup-name"]';
        this.signupEmail = 'input[data-qa="signup-email"]';
        this.signupBtn = 'button[data-qa="signup-button"]';
    }

    // Open Website
    async openWebsite() {
        await this.page.goto("https://automationexercise.com/");
    }

    // Signup
    async signup(name, email) {
        await this.page.locator('a[href="/login"]').click();
        await this.page.fill(this.signupName, name);
        await this.page.fill(this.signupEmail, email);
        await this.page.click(this.signupBtn);
    }

    // Login
    async login(email, password) {
        await this.page.fill(this.email, email);
        await this.page.fill(this.password, password);
        await this.page.click(this.loginBtn);
    }
}

module.exports = LoginPage;