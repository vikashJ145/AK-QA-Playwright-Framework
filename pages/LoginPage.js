
const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.email = 'input[data-qa="login-email"]';
    this.password = 'input[data-qa="login-password"]';
    this.loginBtn = 'button[data-qa="login-button"]';
  }

  async login(url, email, password) {
    await this.page.goto(url);
    await this.page.fill(this.email, email);
    await this.page.fill(this.password, password);
    await this.page.click(this.loginBtn);
  }

}

module.exports = LoginPage;