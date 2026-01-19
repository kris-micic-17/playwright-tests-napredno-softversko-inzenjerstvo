import { When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { CheckoutPreviewPage } from "../pages/checkoutPreview.page";


let checkoutPreviewPage: CheckoutPreviewPage;

When('the user clicks on finish button', async function (this: CustomWorld) {
   checkoutPreviewPage = new CheckoutPreviewPage(this.page);
   await checkoutPreviewPage.clickOnFinish();
})

When('the user is on the overview page', async function (this: CustomWorld) {
    checkoutPreviewPage = new CheckoutPreviewPage(this.page);
    await checkoutPreviewPage.validateTitleIsCheckoutOverview();
});

When('backpack and bike light items are present in the overview list', async function (this: CustomWorld) {
   checkoutPreviewPage = new CheckoutPreviewPage(this.page);
   await checkoutPreviewPage.validateBackpackAndBikeLightAreInOverviewPage();
});

Then('validate tax value is {string} is on the overview page', async function (this: CustomWorld, tax_value: string) {
   checkoutPreviewPage = new CheckoutPreviewPage(this.page);
   await checkoutPreviewPage.validateTaxValueIs(tax_value);
});