class LoginPage {
  constructor(page) {
    this.page = page;
    this.userNameField = ':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input';
    this.passwordField = ':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input';
    this.loginButton = '.oxd-button';
  }

  async login(username, password) {
    await this.page.fill(this.userNameField, username);
    await this.page.fill(this.passwordField, password);
    await this.page.click(this.loginButton);
  }
}

module.exports = { LoginPage };
