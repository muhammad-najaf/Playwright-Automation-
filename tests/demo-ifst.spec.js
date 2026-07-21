const { test } = require('@playwright/test');
const { DemoIfstPage } = require('./pages/demoIfstPage');

test.describe('IFST automation', () => {
  test('Add new account', async ({ page }) => {
    const demo = new DemoIfstPage(page);
    await demo.login();
    await demo.navToAccount();
    await demo.addNewAccount();
    await demo.saveAndViewAccount();
  });

  test('Add new contact', async ({ page }) => {
    const demo = new DemoIfstPage(page);
    await demo.login();
    await demo.navToContact();
    await demo.addNewContact();
    await demo.saveAndViewContact();
  });
});
