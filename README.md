# Playwright Automation

End-to-end test suite powered by Playwright.

## Setup

```bash
npm install
npm run install:browsers
```

## Run tests

```bash
npm run test:chromium    # Chromium only (recommended for daily QA)
npm test                 # all browsers (chromium, firefox, webkit)
npm run test:headed      # visible browser
npm run test:debug       # step-through debugger
npm run test:report      # open HTML report
```

## QA configuration

Settings live in `playwright.config.js`:

| Setting | Value | Why |
|---------|-------|-----|
| Test timeout | 90s | Slow CRM pages need more time |
| Action timeout | 15s | Clicks/fills fail fast with clear errors |
| Navigation timeout | 45s | Page loads on `domcontentloaded`, not full `load` |
| Retries | 1 local / 2 CI | Handles flaky network |
| Trace | on failure | Debug with `npx playwright show-trace <file>` |
| Video | on failure | Review in HTML report |
| Viewport | 1366×768 | Consistent desktop layout |

## Troubleshooting failures

**IFST tests (`add-account`, `add-contact`, `demo-ifst`)**  
Login must succeed first. Check `tests/fixtures/LoginDetailsIFST.json` if you see *Invalid User Name or Password*.

**HIS test (`his-issue`)**  
Skips automatically when `demo-his.oomi.co.uk` is down (shows IIS page instead of the app).

**External demo sites**  
OrangeHRM, Playwright docs, and IFST depend on live URLs. Network or site changes can cause failures.
