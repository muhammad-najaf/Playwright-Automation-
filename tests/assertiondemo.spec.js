const { test, expect } = require('@playwright/test');
const { gotoPage } = require('./utils/testHelpers');

test('Assertion demo', async ({ page }) => {
  await gotoPage(page, 'https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/i);
  await expect(page.getByRole('link', { name: 'Docs' }).first()).toBeVisible();
});
