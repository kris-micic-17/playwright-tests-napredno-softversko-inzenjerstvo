import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly title: Locator;
  readonly productBackpack: Locator;
  readonly productBikeLight: Locator;
  readonly productBoltTShirt: Locator;
  readonly productFleeceJacket: Locator;
  readonly productOnesie: Locator;
  readonly productRedTShirt: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.productBackpack = page.locator('#add-to-cart-sauce-labs-backpack');
    this.productBikeLight = page.locator('#add-to-cart-sauce-labs-bike-light');
    this.productBoltTShirt = page.locator('#add-to-cart-sauce-labs-bolt-t-shirt');
    this.productFleeceJacket = page.locator('#add-to-cart-sauce-labs-fleece-jacket');
    this.productOnesie = page.locator('#add-to-cart-sauce-labs-onesie');
    this.productRedTShirt = page.locator('#add-to-cart-test.allthethings()-t-shirt-(red)');
    this.cartBadge = page.locator('#shopping_cart_container');
  }

  
  async addBackpackAndBikeLightToCart() {
    await this.productBackpack.click();
    await this.productBikeLight.click();
  }

  async clickOnCart() {
    await this.cartBadge.click();
  }
}
