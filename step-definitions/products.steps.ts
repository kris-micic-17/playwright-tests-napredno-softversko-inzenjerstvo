import { Then, When } from "@cucumber/cucumber";
import { ProductsPage } from "../pages/products.page";
import { CustomWorld } from "../support/world";
import { expect } from "@playwright/test";

let productsPage: ProductsPage;

When('the user has added backpack and bike light items to the cart', async function (this: CustomWorld) {
   productsPage = new ProductsPage(this.page);
   await productsPage.addBackpackAndBikeLightToCart();
});

When('the user navigates to the cart', async function (this: CustomWorld) {
  productsPage = new ProductsPage(this.page);
  await productsPage.clickOnCart();
});

Then('user should be redirected to products page', async function () {
  productsPage = new ProductsPage(this.page);
  await expect(productsPage.title).toHaveText('Products');
});



