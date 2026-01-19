import { When } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { CartPage } from "../pages/cart.page";

let cartPage: CartPage;

When('the user clicks on checkout button', async function (this: CustomWorld) {
   cartPage = new CartPage(this.page);
   await cartPage.clickOnCheckoutBtn();
});

When('backpack and bike light items are present in the cart', async function (this: CustomWorld) {
   cartPage = new CartPage(this.page);
   await cartPage.validateBackpackAndBikeLightAreInCart();
});

