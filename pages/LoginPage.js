const BasePage = require("./BasePage");

class LoginPage extends BasePage {

    constructor(page) {
        super(page);

        // Signup Locators
        this.signupLogin = 'a[href="/login"]';
        this.signupName = 'input[data-qa="signup-name"]';
        this.signupEmail = 'input[data-qa="signup-email"]';
        this.signupBtn = 'button[data-qa="signup-button"]';

        // Login Locators
        this.loginEmail = 'input[data-qa="login-email"]';
        this.loginPassword = 'input[data-qa="login-password"]';
        this.loginBtn = 'button[data-qa="login-button"]';
    }

    // Open Website
    async openWebsite() {
        await this.goto("https://automationexercise.com/");
    }

    // Signup New User
    async signup(name, email) {
        await this.click(this.signupLogin);
        await this.type(this.signupName, name);
        await this.type(this.signupEmail, email);
        await this.click(this.signupBtn);
    }

    // Login Existing User
    async login(email, password) {
        await this.click(this.signupLogin);
        await this.type(this.loginEmail, email);
        await this.type(this.loginPassword, password);
        await this.click(this.loginBtn);
    }
}

module.exports = LoginPage;