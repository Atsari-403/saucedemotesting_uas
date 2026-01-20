// Import commands
import "./commands";

// Block analytics/tracking requests that cause timeout
beforeEach(() => {
  cy.intercept("POST", "**/backtrace.io/**", { statusCode: 200 }).as(
    "backtrace"
  );
  cy.intercept("POST", "**/events.backtrace.io/**", { statusCode: 200 }).as(
    "events"
  );
});

// Global configuration
Cypress.on("uncaught:exception", (err, runnable) => {
  return false;
});
