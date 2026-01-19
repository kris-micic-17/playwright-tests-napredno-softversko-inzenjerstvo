import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly checkoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutBtn = page.locator('#checkout');
  }

  async clickOnCheckoutBtn() {
    await this.checkoutBtn.click();
  }

  async validateBackpackAndBikeLightAreInCart() {
    await expect(this.page.locator('.inventory_item_name')).toHaveText([
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
  ]);
  }


};