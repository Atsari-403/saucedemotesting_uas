import { When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("saya memilih filter {string}", (filterOption) => {
  cy.get('[data-test="product-sort-container"]').select(filterOption);
});

Then("produk harus diurutkan berdasarkan harga menaik", () => {
  let prices = [];
  cy.get(".inventory_item_price")
    .each(($el) => {
      prices.push(parseFloat($el.text().replace("$", "")));
    })
    .then(() => {
      const sortedPrices = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sortedPrices);
    });
});

When("saya mengklik tombol menu", () => {
  cy.get("#react-burger-menu-btn").click();
});

When("saya mengklik logout", () => {
  cy.get("#logout_sidebar_link").click();
});

Then("saya harus berada di halaman login", () => {
  cy.url().should("eq", "https://www.saucedemo.com/");
});