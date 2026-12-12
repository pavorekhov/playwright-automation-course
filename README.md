# Playwright UI Testing

A collection of automated UI tests built with [Playwright](https://playwright.dev/).

## Requirements

- Node.js LTS
- npm

## Installation

```bash
npm install
npx playwright install
```

## Running Tests

```bash
# Run all end-to-end tests
npx playwright test

# Run tests in a visible browser
npx playwright test --headed

# Run Desktop Chrome tests in a visible browser
npx playwright test --project=chromium --headed

# Open interactive UI mode
npx playwright test --ui

# Run tests only on Desktop Chrome
npx playwright test --project=chromium

# Run tests in a specific file
npx playwright test example

# Run a specific spec
npx playwright test spec example.spec.ts --project=chromium --headed
npx playwright test example.spec.ts --project=chromium --headed

# Run a test by title
npx playwright test -g "has title" --project=chromium --headed

# Run tests with a tag, such as @smoke
npx playwright test --project=chromium --grep @smoke

# Run tests matching either tag
npx playwright test --project=chromium --grep "@radio|@fields"

# Update snapshots for tests matching @radio
npx playwright test --project=chromium --grep @radio --update-snapshots

# Run tests with tracing enabled
npx playwright test --project=chromium --trace on

# Run in debug mode
npx playwright test --debug
npx playwright test --project=chromium --debug

# Automatically generate tests with Codegen
npx playwright codegen
```

## Test Reports and Allure

```bash
# Show the Playwright report
npx playwright show-report

# Generate and open the Allure report
allure generate
allure open

# Serve the Allure report
allure serve

# Clear Allure results
rm -rf allure-results/*
```

For more information, see the [Playwright documentation](https://playwright.dev/docs/intro).
