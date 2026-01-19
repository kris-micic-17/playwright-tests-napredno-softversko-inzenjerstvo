import { Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { CheckoutCompletePage } from "../pages/checkoutComplete.page";


let checkoutCompletePage: CheckoutCompletePage;

Then('user is on checkout complete page', async function (this: CustomWorld) {
   checkoutCompletePage = new CheckoutCompletePage(this.page);
   await checkoutCompletePage.validateTitleIsComplete();
   
});

Then('the user should see an order confirmation message', async function (this: CustomWorld) {
   checkoutCompletePage = new CheckoutCompletePage(this.page);
    await checkoutCompletePage.validateOrderConfirmationMessage();
});