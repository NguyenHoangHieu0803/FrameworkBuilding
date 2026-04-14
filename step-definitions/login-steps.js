const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../page-objects/login-page');

Given('I am on the login page', async function () {
  const loginPage = new LoginPage(this.page);
  await loginPage.navigate('https://example.com/login');
});

When('I enter valid credentials', async function () {
  const loginPage = new LoginPage(this.page);
  await loginPage.login('user@example.com', 'password');
});

Then('I should be logged in', async function () {
  // Add assertion here
  await this.page.waitForSelector('.dashboard');
});