import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPreviewPage {
  readonly page: Page;
  readonly finishButton: Locator;
  readonly title: Locator;
  readonly taxLocator: Locator;
  readonly inventoryItemNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.finishButton = page.locator('#finish');
    this.title = page.locator('.title');
    this.taxLocator = page.locator('.summary_tax_label');
    this.inventoryItemNames = page.locator('.inventory_item_name');
  }
 

  async clickOnFinish() {
    await this.finishButton.click();
  }

  async validateTitleIsCheckoutOverview() {
    expect(await this.title.textContent()).toBe('Checkout: Overview');
}

async validateBackpackAndBikeLightAreInOverviewPage() {
    const names = await this.inventoryItemNames.allTextContents();
    expect(names.length).toBe(2);
    expect(names).toContain('Sauce Labs Backpack');
    expect(names).toContain('Sauce Labs Bike Light');
  }

  async validateTaxValueIs(tax_value: string) {
    const taxText = await this.taxLocator.textContent();
    const taxAmount = taxText?.split('$')[1].trim();
    expect(taxAmount).toBe(tax_value);
  }

};