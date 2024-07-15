/// <reference types="cypress" />

import { loginPage } from '../support/POMFiles/loginPage.js'

describe('Validate signUp', () => {
  before(()=> {
    cy.visit('/');
  });

  it('User should be able to sign up for React UI', () => {
    
    loginPage.clickGetFreeTrial();

    loginPage.clickTryNowMenuForKendoUI();
    loginPage.selectOption('UI For React');

    loginPage.typeEmail('email@gmail.com');
    loginPage.clickNext();

    loginPage.fillPassword('Test24$$$');
    loginPage.fillFirstName('Test');
    loginPage.fillLastName('Test');
    loginPage.fillCompany('Test');
    loginPage.fillPhone('01010101010');
    loginPage.typeCountryName('Egypt');
    loginPage.selectSuggestedCountry('Egypt');
    loginPage.clickBusinessNeedMenu();
    loginPage.selectSuggestedBusinessNeed('Looking for a Testing Tool');

    loginPage.clickCreateAccount();
  });
});
