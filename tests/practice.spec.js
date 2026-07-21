const { test } = require('@playwright/test');

test('Practice navigation', async ({ page }) => {
  await page.goto('https://google.com');
});
