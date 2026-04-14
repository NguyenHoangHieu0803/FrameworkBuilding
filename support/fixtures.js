const { chromium } = require('playwright');

class PageFixture {
  constructor() {
    this.browser = null;
    this.page = null;
  }

  async setup() {
    this.browser = await chromium.launch();
    this.page = await this.browser.newPage();
  }

  async teardown() {
    if (this.page) await this.page.close();
    if (this.browser) await this.browser.close();
  }

  getPage() {
    return this.page;
  }
}

module.exports = PageFixture;