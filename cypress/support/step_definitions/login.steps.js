import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("saya berada di halaman login SauceDemo", () => {
  cy.visit("/");
});

When("saya memasukkan username {string}", (username) => {
  cy.get('[data-test="username"]').type(username);
});

When("saya memasukkan password {string}", (password) => {
  cy.get('[data-test="password"]').type(password);
});

When("saya mengklik tombol login", () => {
  cy.get('[data-test="login-button"]').click();
});

Then("saya harus melihat halaman produk", () => {
  cy.url().should("include", "/inventory.html");
  cy.get(".title").should("contain", "Products");
});

Then("saya harus melihat pesan error", () => {
  cy.get('[data-test="error"]').should("be.visible");
});

Given("saya sudah login sebagai {string}", (username) => {
  cy.visit("/");
  cy.get('[data-test="username"]').type(username);
  cy.get('[data-test="password"]').type("secret_sauce");
  cy.get('[data-test="login-button"]').click();
  cy.url().should("include", "/inventory.html");
});
