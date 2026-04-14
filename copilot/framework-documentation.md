# Automation Testing Framework Documentation

## Overview

This document provides comprehensive information about the automation testing framework built using Playwright, JavaScript, and Cucumber with the Page Object Model (POM) design pattern. The framework is designed for end-to-end testing of web applications.

**Technologies Used:**
- Playwright: Browser automation library
- Cucumber: BDD testing framework
- JavaScript: Programming language
- Page Object Model: Design pattern for organizing UI interactions

## Folder Structure

The framework follows a modular structure to ensure maintainability and scalability:

```
framework-root/
├── copilot/                          # AI documentation and instructions
│   └── framework-documentation.md
├── features/                         # Cucumber feature files (.feature)
│   └── *.feature                     # Gherkin scenarios
├── step-definitions/                 # Step implementation files
│   └── *-steps.js                    # JavaScript implementations of Gherkin steps
├── page-objects/                     # Page Object Model classes
│   ├── base-page.js                  # Base class with common methods
│   └── *-page.js                     # Specific page classes
├── support/                          # Cucumber support files
│   ├── world.js                      # Custom world for Playwright integration
│   ├── hooks.js                      # Before/After hooks
│   └── fixtures.js                   # Fixture classes for resource management
├── utils/                            # Utility functions and helpers
│   └── helpers.js                    # Common utility functions
├── unit-test/                        # Unit tests for components
│   └── *.test.js                     # Jest unit test files
├── config/                           # Configuration files
├── test-results/                     # Test execution reports and outputs
├── playwright.config.js              # Playwright configuration
├── cucumber.json                     # Cucumber configuration
├── package.json                      # Node.js dependencies and scripts
└── README.md                         # General project documentation
```

### Directory Purposes

- **features/**: Contains Gherkin feature files that describe test scenarios in business-readable language
- **step-definitions/**: JavaScript files that implement the Gherkin steps, bridging natural language to code execution
- **page-objects/**: Classes representing web pages, encapsulating UI elements and interactions (POM pattern)
- **support/**: Cucumber setup files including browser initialization, test lifecycle management, and fixture definitions
- **utils/**: Reusable utility functions for common operations
- **config/**: Configuration files for different environments and settings
- **unit-test/**: Unit test files using Jest to test individual components like page objects

## Code Design

### Page Object Model (POM)

The framework implements POM to separate page-specific logic from test logic:

```javascript
// Base page class with common methods
class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    await this.page.goto(url);
  }

  async click(selector) {
    await this.page.click(selector);
  }
}

// Specific page extending base
class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = '#username';
    this.passwordInput = '#password';
  }

  async login(username, password) {
    await this.type(this.usernameInput, username);
    await this.type(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}
```

### Cucumber Integration

- **Feature Files**: Use Gherkin syntax for scenario definition
- **Step Definitions**: Map Gherkin steps to JavaScript functions
- **World**: Provides Playwright browser/page instances to all steps
- **Hooks**: Manage test setup/teardown
- **Fixtures**: Custom fixture classes for resource management (e.g., PageFixture for browser/page lifecycle)

### Configuration

- **cucumber.json**: Defines feature paths, step locations, and reporting options
- **playwright.config.js**: Browser configurations, parallel execution, and test settings

## Usage Guide

### Prerequisites

- Node.js installed
- npm or yarn package manager

### Installation

```bash
npm install
npx playwright install  # Install browser binaries
```

### Running Tests

```bash
# Run all Cucumber tests
npm test

# Run unit tests
npm run test:unit

# Run Playwright tests (if any)
npm run test:playwright

# Generate and view Playwright report
npm run report
```

### Adding New Features

1. **Create Feature File**: Add `.feature` file in `features/` with Gherkin scenarios
2. **Implement Page Objects**: Create page classes in `page-objects/` for new UI interactions
3. **Write Step Definitions**: Implement steps in `step-definitions/` using page objects
4. **Update Configuration**: Modify configs if needed for new paths or settings

### Best Practices

- Keep page objects focused on single pages/screens
- Use descriptive selectors and avoid brittle XPath
- Implement proper waits and assertions
- Maintain separation between test logic and page logic
- Use data-driven testing for multiple test cases

## Current Framework State

**Dependencies:**
- @cucumber/cucumber: ^12.8.0
- @playwright/test: ^1.59.1
- jest: ^29.x.x (for unit testing)
- cross-env: ^10.1.0
- dotenv: ^17.4.2

**Configuration:**
- CommonJS modules
- Chromium browser (configurable for multi-browser)
- HTML and JSON reporting
- Parallel test execution support

**Example Implementation:**
- Login feature with basic authentication flow
- Base page with common navigation methods
- PageFixture class for browser/page resource management
- Unit tests for LoginPage component using Jest
- Custom world for Playwright integration

## AI Workflow for Framework Maintenance

When working with this framework, the AI assistant follows this structured approach:

### 1. Read the Documentation
- Review this markdown file for current framework structure and design patterns
- Understand existing conventions and coding standards
- Identify areas for potential updates or improvements

### 2. Check the Source Code
- Examine actual implementation files to verify documentation accuracy
- Validate code structure against documented patterns
- Identify any discrepancies between docs and code

### 3. Implement as User Defined
- Follow user requirements while adhering to established framework patterns
- Maintain consistency with existing code design
- Apply POM principles and Cucumber best practices

### 4. Q&A if Confidence Level < 95%
- Ask clarifying questions when requirements are ambiguous
- Seek confirmation for significant architectural changes
- Request additional context for complex implementations

### 5. Re-update the Documentation
- Update this file with any new features, changes, or improvements
- Document new patterns or conventions introduced
- Maintain current state information (dependencies, configurations)
- Ensure documentation remains accurate and comprehensive

## Maintenance Notes

- Last Updated: April 13, 2026
- Framework Version: 1.0.0
- Test Coverage: Basic login functionality implemented with Cucumber and unit tests
- Recent Changes: Added unit-test folder with Jest setup and LoginPage unit tests; Added PageFixture class for better resource management
- Known Issues: None currently identified

---

*This document serves as the single source of truth for framework understanding and should be updated with every significant change.*