const { test } = require('@playwright/test');
const { DemoIfstPage } = require('./pages/demoIfstPage');

test('Add Contact', async ({ page }) => {
  const demo = new DemoIfstPage(page);
  await demo.login();
  await demo.navToContact();
  await demo.addNewContact();
  await demo.saveAndViewContact();
});
