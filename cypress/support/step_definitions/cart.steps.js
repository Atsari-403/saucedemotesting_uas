import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("saya menambahkan {string} ke keranjang", (productName) => {
  cy.contains(".inventory_item", productName).find("button").click();
});

Then("badge keranjang harus menampilkan {string}", (count) => {
  cy.get(".shopping_cart_badge").should("have.text", count);
});

When("saya membuka keranjang", () => {
  cy.get(".shopping_cart_link").click();
});

When("saya menghapus produk dari keranjang", () => {
  cy.get(".cart_button").click();
});

Then("keranjang harus kosong", () => {
  cy.get(".shopping_cart_badge").should("not.exist");
});

Given("saya sudah menambahkan produk ke keranjang", () => {
  cy.contains(".inventory_item", "Sauce Labs Backpack").find("button").click();
});
