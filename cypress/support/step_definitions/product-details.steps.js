import { When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("saya mengklik produk {string}", (productName) => {
  cy.contains(".inventory_item_name", productName).click();
});

Then("saya harus melihat halaman detail produk", () => {
  cy.get(".inventory_details_name").should("be.visible");
});

Then("saya harus melihat deskripsi produk", () => {
  cy.get(".inventory_details_desc").should("be.visible");
});

Then("saya harus melihat harga produk", () => {
  cy.get(".inventory_details_price").should("be.visible");
});

When("saya mengklik tombol tambah ke keranjang", () => {
  cy.get("button[id*='add-to-cart']").first().click();
});

When("saya mengklik tombol kembali ke produk", () => {
  cy.get('[data-test="back-to-products"]').click();
});

When("saya mengklik tombol hapus dari keranjang", () => {
  cy.get("button[id*='remove']").first().click();
});

Then("badge keranjang tidak harus terlihat", () => {
  cy.get(".shopping_cart_badge").should("not.exist");
});