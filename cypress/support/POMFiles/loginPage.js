import { count } from "console";

class LoginPage {
    // ***** Elements ***** \\
    getFreeTrialBTN = () => cy.contains('a.TK-Button--CTA', 'Get A Free Trial');
    tryNowMenuForKendoUI = () => cy.contains('a.Dropdown-control', 'Try now');
    UIOptions = (optionTxt) => cy.contains('div.DashMenu a', optionTxt);
    emailInputField = () => cy.get("input[id='email']");
    actionBTN = (BTNTxt) => cy.get("button[type='submit']", BTNTxt);
    passwordInputField = () => cy.get("input[id='password']");
    firstNameInputField = () => cy.get("input[id='first-name']");
    lastNameInputField = () => cy.get("input[id='last-name']");
    companyInputField = () => cy.get("input[id='company']");
    phoneInputField = () => cy.get("input[id='phone']");
    countryInputField = () => cy.get('kendo-combobox[id="country"] kendo-searchbar input');
    suggestedOption = (optionTxt) => cy.contains('span.k-list-item-text', optionTxt);
    businessNeedMenu = () => cy.get('kendo-dropdownlist span.k-input-value-text');
    lastNameInputField = () => cy.get("input[id='last-name']");
    thanksMessage = () => cy.get('u-mb2');
    mainMenu = () => cy.get('button.TK-Products-Menu-Item-Button');

    // ***** Actions ***** \\
    clickGetFreeTrial = () => this.getFreeTrialBTN().click();

    clickTryNowMenuForKendoUI = () => this.tryNowMenuForKendoUI().click();
    selectOption = (option) => this.UIOptions(option).click();

    typeEmail = (email) => this.emailInputField().type(email);
    clickNext = (BTNTxt) => this.actionBTN(BTNTxt).click();

    fillPassword = (password) => this.passwordInputField().type(password);
    fillFirstName = (firstName) => this.firstNameInputField().type(firstName);
    fillLastName = (lastName) => this.lastNameInputField().type(lastName);
    fillCompany = (companyName) => this.companyInputField().type(companyName);
    fillPhone = (phoneNumber) => this.phoneInputField().type(phoneNumber);
    typeCountryName = (countryName) => this.countryInputField().type(countryName);
    selectSuggestedCountry = (countryName) => this.suggestedOption(countryName).click();
    clickBusinessNeedMenu = () => this.businessNeedMenu().click();
    selectSuggestedBusinessNeed = (businessNeedValue) => this.suggestedOption(businessNeedValue).click();
    clickCreateAccount = (BTNTxt) => this.actionBTN(BTNTxt).click();

        // ***** Actions ***** \\
    assertRedirectionToKendoReactPage = () => cy.url().should('eq', 'https://www.telerik.com/try/kendo-react-ui')
    AssertWelcomeMessageIsDisplayedSuccessfully = (text) => this.thanksMessage().should('have.text', text);
}

export const loginPage = new LoginPage();