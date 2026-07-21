const { test } = require('@playwright/test');
const path = require('path');

test('File upload demo', async ({ page }) => {
  await page.goto('https://trytestingthis.netlify.app/');
  await page.setInputFiles('#myfile', path.resolve(__dirname, 'fixtures', 'example.json'));
});
