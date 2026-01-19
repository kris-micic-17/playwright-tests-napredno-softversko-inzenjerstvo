import { Page, Locator, expect } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;
  readonly title: Locator;
  readonly orderConfirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.orderConfirmationMessage = page.locator('.complete-header');
  }

  async validateTitleIsComplete() {
    expect(await this.title.textContent()).toBe('Checkout: Complete!');
  }

  async validateOrderConfirmationMessage() {
    expect(await this.orderConfirmationMessage.textContent()).toBe('Thank you for your order!');
  }

}