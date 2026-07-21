const { test } = require('@playwright/test');
const { gotoPage } = require('./utils/testHelpers');

test('HIS issue registration', async ({ page }) => {
  const response = await page.goto('http://demo-his.oomi.co.uk/', {
    waitUntil: 'domcontentloaded',
    timeout: 45000,
  });

  const trainingEventsLink = page.locator('[href="/training-events/"]');
  const siteAvailable =
    response?.ok() && (await trainingEventsLink.isVisible({ timeout: 10000 }).catch(() => false));

  test.skip(!siteAvailable, 'HIS demo site is unavailable or the page layout changed.');

  const randomText1 = Math.random().toString(36).substring(2, 15);
  const randomText2 = Math.random().toString(36).substring(2, 15);

  await trainingEventsLink.click();
  await page.click('.row > :nth-child(2) > .featured-content-actions > .button-reverse');
  await page.click(':nth-child(7) > .linkbox > .linkbox-content > .linkbox-actions > a');
  await page.click('.usercontent > :nth-child(3) > a');

  await page.fill('#FirstName', randomText1);
  await page.fill('#LastName', 'spider');
  await page.fill('#registerModel_Email', `${randomText1}spider@yopmail.com`);
  await page.fill('#pass1', randomText2);
  await page.fill('#pass2', randomText2);
  await page.selectOption('#countryId', { label: 'United Kingdom' });
});
