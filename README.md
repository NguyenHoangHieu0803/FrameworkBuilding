# Automation Testing Framework

This is a Playwright + JavaScript + Cucumber framework using Page Object Model (POM) design pattern.

## Folder Structure

- `features/` - Cucumber feature files (.feature)
- `step-definitions/` - Step definition files for Cucumber
- `page-objects/` - Page Object Model classes
- `support/` - Cucumber hooks and world setup
- `utils/` - Utility functions and helpers
- `config/` - Configuration files
- `test-results/` - Test execution reports

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

Run Cucumber tests:
```bash
npx cucumber-js
```

Run Playwright tests (if any):
```bash
npx playwright test
```

## Configuration

- `.cucumberrc.json` - Cucumber configuration
- `playwright.config.js` - Playwright configuration

## Page Object Model

The framework uses POM to separate page logic from test logic. Each page has its own class with methods for interactions.