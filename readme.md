# SauceDemo Cypress Tests

This repository contains Cypress end-to-end tests (Cucumber-style .feature files) for the Sauce Demo sample app.

## Project structure

- `cypress/`
  - `e2e/features/` – Gherkin feature files
  - `support/` – Cypress support and custom commands
  - `step_definitions/` – Cucumber step implementations
  - `videos/` and `downloads/` – test artifacts

## Prerequisites

- Node.js (>=14)
- npm or yarn

## Setup

Install dependencies:

```bash
npm install
```

## Run tests

Open the Cypress UI:

```bash
npx cypress open
```

Run all tests headlessly:

```bash
npx cypress run
```

Run a single spec (example):

```bash
npx cypress run --spec "cypress/e2e/features/login.feature"
```

## Notes

- Test videos and downloads are stored under `cypress/videos` and `cypress/downloads`.
- Feature files are in Gherkin; step implementations live in `cypress/support/step_definitions`.

## Contributing

Feel free to open issues or create PRs for enhancements or fixes.
