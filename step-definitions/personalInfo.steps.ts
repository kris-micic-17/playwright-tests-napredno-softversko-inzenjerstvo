import { When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { PersonalInfoPage } from "../pages/personalInfo.page";

let personalInfoPage: PersonalInfoPage;

When('the user enters valid personal information', async function (this: CustomWorld) {
   personalInfoPage = new PersonalInfoPage(this.page);
   await personalInfoPage.enterPersonalInfo('Kristina', 'Micic', '18000');
});

When('the user enters empty personal information', async function (this: CustomWorld) {
   personalInfoPage = new PersonalInfoPage(this.page);
   await personalInfoPage.enterPersonalInfo('', '', '');
});

Then('the user stays on the personal information page', async function (this: CustomWorld) {
   personalInfoPage = new PersonalInfoPage(this.page);
   await personalInfoPage.validateOnPersonalInfoPage();
});