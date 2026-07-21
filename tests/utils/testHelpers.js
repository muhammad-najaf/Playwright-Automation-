const { expect } = require('@playwright/test');

async function dismissCookieConsent(page) {
  const acceptButton = page.getByRole('button', { name: 'Accept' });
  if (await acceptButton.isVisible({ timeout: 3000 }).catch(() => false)) {
    await acceptButton.click();
  }
}

async function gotoPage(page, url) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
}

async function clickWhenReady(locator) {
  await expect(locator).toBeVisible();
  await expect(locator).toBeEnabled();
  await locator.click();
}

module.exports = {
  dismissCookieConsent,
  gotoPage,
  clickWhenReady,
};
