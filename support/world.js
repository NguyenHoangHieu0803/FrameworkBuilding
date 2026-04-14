const { setWorldConstructor } = require('@cucumber/cucumber');
const PageFixture = require('./fixtures');

class CustomWorld {
  constructor() {
    this.fixture = new PageFixture();
  }

  async init() {
    await this.fixture.setup();
  }

  async close() {
    await this.fixture.teardown();
  }

  get page() {
    return this.fixture.getPage();
  }
}

setWorldConstructor(CustomWorld);