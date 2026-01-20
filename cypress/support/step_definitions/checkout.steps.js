import { When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("saya melanjutkan ke checkout", () => {
  cy.get(".shopping_cart_link").click();
  cy.get('[data-test="checkout"]').click();
});

When("saya memasukkan nama depan {string}", (firstName) => {
  cy.get('[data-test="firstName"]').type(firstName);
});

When("saya memasukkan nama belakang {string}", (lastName) => {
  cy.get('[data-test="lastName"]').type(lastName);
});

When("saya memasukkan kode pos {string}", (zipCode) => {
  cy.get('[data-test="postalCode"]').type(zipCode);
});

When("saya melanjutkan ke halaman overview", () => {
  cy.get('[data-test="continue"]').click();
});

When("saya menyelesaikan checkout", () => {
  cy.get('[data-test="finish"]').click();
});

Then("saya harus melihat konfirmasi pesanan", () => {
  cy.get(".complete-header").should("contain", "Thank you for your order");
});