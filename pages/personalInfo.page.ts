import { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class PersonalInfoPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly title: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.postalCode = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.title = page.locator('.title');
  }

  async enterPersonalInfo(firstName: string, lastName: string, postalCode: string) {
    await this.firstName.click();
    await this.firstName.fill(firstName);
    await this.lastName.click();
    await this.lastName.fill(lastName);
    await this.postalCode.click();
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  async validateOnPersonalInfoPage() {
    expect(await this.title.textContent()).toBe('Checkout: Your Information');
  }
}

