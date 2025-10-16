# TUI Playwright Assessment

This repository contains a Playwright TypeScript project that automates a sample booking journey on https://www.tui.co.uk/ using the Page Object Model (POM).

Prerequisites
- Node.js 18+ recommended
- Git (optional)

Setup
1. Install dependencies:

```powershell
npm install
npx playwright install --with-deps
```

Run tests

- Run all tests:

```powershell
npm test
```

- Run the specific e2e journey test:

```powershell
npx playwright test tests/e2e/tui-journey.spec.ts
```

Notes
- The project uses heuristics for selectors. You may need to adjust selectors in `src/pages/*` to match the live TUI site.
- The test prints selected data (departure/destination indexes, child age, cookie acceptance, and passenger validation messages) to the console.

Project structure
- `playwright.config.ts` - Playwright configuration
- `tests/` - Test specs
- `src/pages/` - Page objects (POM)
- `src/utils/` - Small helper utilities

Improve
- Replace placeholder selectors with actual selectors found via page inspection.
- Add stronger assertions and data modeling for hotels/flights.
- Add CI scripts and GitHub Actions for automated test runs.

