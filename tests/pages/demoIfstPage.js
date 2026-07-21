const fs = require('fs');
const path = require('path');
const { expect } = require('@playwright/test');
const { dismissCookieConsent, gotoPage, clickWhenReady } = require('../utils/testHelpers');

class DemoIfstPage {
  constructor(page) {
    this.page = page;
    this.sidebar = page.locator('#sidebar-menu');
  }

  loadFixture(fixtureName) {
    const fixturePath = path.resolve(__dirname, '../fixtures', `${fixtureName}.json`);
    return JSON.parse(fs.readFileSync(fixturePath, 'utf-8'));
  }

  async login() {
    const data = this.loadFixture('LoginDetailsIFST');
    await gotoPage(this.page, data[0].Link);
    await dismissCookieConsent(this.page);

    await this.page.getByLabel('Email Address').fill(data[0].Email);
    await this.page.locator('input[type="password"]').fill(data[0].Password);
    await clickWhenReady(this.page.getByRole('button', { name: 'Log In' }));

    const loginError = this.page.getByText('Invalid User Name or Password');
    if (await loginError.isVisible({ timeout: 5000 }).catch(() => false)) {
      throw new Error(
        'IFST login failed. Update credentials in tests/fixtures/LoginDetailsIFST.json.',
      );
    }

    await expect(this.sidebar.locator('.waves-effect').first()).toBeVisible({ timeout: 30000 });
  }

  async navToContact() {
    await clickWhenReady(this.sidebar.locator(':nth-child(2) > .waves-effect'));
    await clickWhenReady(this.sidebar.locator('.mm-show > :nth-child(3) > a'));
  }

  async addNewContact() {
    const form = this.loadFixture('GeneralIFST');
    const man = this.loadFixture('GeneralMandatoryIFST');
    const addr = this.loadFixture('AddressContactIFST');
    const cont = this.loadFixture('ContactDetailsIFSTC');

    await clickWhenReady(this.page.locator(':nth-child(4) > .btn'));
    await this.page.fill('#Attribute005', form[0].Title[0]);
    await this.page.waitForSelector('#ui-id-32', { state: 'visible' });
    await this.page.click(`#ui-id-32 >> text=${form[0].Title[0]}`);
    await this.page.fill('#Attribute032', form[0].JobTitle);
    await this.page.fill('#Attribute006', man[0].FirstName);
    await this.page.fill('#Attribute008', man[0].LastName);
    await clickWhenReady(
      this.page.locator('#CONTACT_ADDRESSES_Accordian > .card > .card-header > .mb-0 > .btn'),
    );
    await this.page.fill('#Attribute042', addr[0].MailingAddressPostcode);
    await this.page.fill('#Attribute066', cont[0].PrimaryPhone);
    await this.page.fill('#Attribute069', cont[0].PrimaryEmail);
    await this.page.check('#cb-Attribute302');
    await this.page.setInputFiles('#Attribute359', path.resolve(__dirname, '../fixtures/images.png'));
    await expect(this.page.locator('#Attribute359')).toBeAttached();
  }

  async saveAndViewContact() {
    await clickWhenReady(
      this.page.locator(':nth-child(2) > [onclick="needToConfirm=false;CheckValidations();"]'),
    );
  }

  async navToAccount() {
    await clickWhenReady(this.sidebar.locator(':nth-child(2) > .waves-effect'));
    await clickWhenReady(this.sidebar.locator('.mm-show > :nth-child(4) > a'));
  }

  async addNewAccount() {
    const acc = this.loadFixture('AcGeneralIFST');
    await clickWhenReady(this.page.locator(':nth-child(4) > .btn'));
    await this.page.fill('#Attribute001', acc[0].AccountName);
    await this.page.check('#cb-Attribute393');
    await clickWhenReady(
      this.page.locator('#ACCOUNT_ADDRESSES_Accordian > .card > .card-header > .mb-0 > .btn'),
    );
    await this.page.fill('#Attribute039', acc[0].PostalCode);
    await this.page.fill('#Attribute034', acc[0].MailingAddressLine1);
  }

  async saveAndViewAccount() {
    await clickWhenReady(
      this.page.locator(':nth-child(2) > [onclick="needToConfirm=false;CheckValidations();"]'),
    );
    await expect(this.page.locator('#Attribute001')).toBeVisible({ timeout: 15000 });
  }
}

module.exports = { DemoIfstPage };
