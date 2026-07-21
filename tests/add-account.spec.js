const { test } = require('@playwright/test');
const { DemoIfstPage } = require('./pages/demoIfstPage');

test('Add Account', async ({ page }) => {
  const demo = new DemoIfstPage(page);
  await demo.login();
  await demo.navToAccount();
  await demo.addNewAccount();
  await demo.saveAndViewAccount();
});
