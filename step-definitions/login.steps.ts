import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/login.page';

let loginPage: LoginPage;

Given('user is on SauceDemo login page', async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  await loginPage.goto();
});

When('user logs in with valid credentials', async function () {
  await loginPage.login('standard_user', 'secret_sauce');
});

When('user logs in with invalid credentials {string} and {string}', async function (this: CustomWorld, username: string, password: string) {
  await loginPage.login(username, password);
});

Then('user should see an {string} indicating invalid login', async function (this: CustomWorld, errorMessage: string) {
  await expect(loginPage.errorMessage).toHaveText(errorMessage);
});

