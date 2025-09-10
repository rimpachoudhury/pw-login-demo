# Playwright Login Demo

A ready-to-run Playwright project (JavaScript) that tests a login flow against the public practice site.

## Quick Start

```bash
npm install
npx playwright install --with-deps
# optional: set env vars, else defaults are used
export BASE_URL=https://practice.expandtesting.com
export TEST_USER_EMAIL=practice
export TEST_USER_PASSWORD=SuperSecretPassword!
npm test
```

## CI

GitHub Actions workflow included: `.github/workflows/playwright-ci.yml`

Secrets to add in your repo:
- `BASE_URL` (default works without setting)
- `TEST_USER_EMAIL`
- `TEST_USER_PASSWORD`

## Blog

See `blog-playwright-login.html`. You can publish it with GitHub Pages using the provided workflow.
