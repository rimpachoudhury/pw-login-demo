// tests/login.spec.js
const { test, expect } = require('./fixtures/test-fixtures');

const VALID_USER = process.env.TEST_USER_EMAIL || 'practice';
const VALID_PASS = process.env.TEST_USER_PASSWORD || 'SuperSecretPassword!';
const INVALID_PASS = 'wrongpass';

test.describe('Login Flow', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('fails with invalid password', async ({ loginPage }) => {
    await loginPage.login(VALID_USER, INVALID_PASS);
    await expect(loginPage.flashMessage).toContainText('Your password is invalid!');
  });

  test('logs in successfully with valid credentials', async ({ page, loginPage }) => {
    await loginPage.login(VALID_USER, VALID_PASS);
    await page.waitForURL('**/secure');
    await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
  });
});
