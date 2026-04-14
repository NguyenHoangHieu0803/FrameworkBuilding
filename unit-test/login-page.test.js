const BasePage = require('../page-objects/base-page');
const LoginPage = require('../page-objects/login-page');

// Mock BasePage class
jest.mock('../page-objects/base-page', () => {
  return class MockBasePage {
    constructor(page) {
      this.page = page;
    }
    navigate = jest.fn();
    click = jest.fn();
    type = jest.fn();
    getText = jest.fn();
  };
});

describe('LoginPage', () => {
  let mockPage;
  let loginPage;

  beforeEach(() => {
    // Create a mock page object
    mockPage = {
      fill: jest.fn(),
      click: jest.fn(),
      goto: jest.fn(),
      waitForSelector: jest.fn(),
      textContent: jest.fn()
    };

    // Create LoginPage instance
    loginPage = new LoginPage(mockPage);
  });

  describe('constructor', () => {
    test('should initialize with correct selectors', () => {
      expect(loginPage.usernameInput).toBe('#username');
      expect(loginPage.passwordInput).toBe('#password');
      expect(loginPage.loginButton).toBe('#login-button');
    });
  });

  describe('login method', () => {
    test('should call type for username and password, then click login button', async () => {
      const username = 'testuser';
      const password = 'testpass';

      await loginPage.login(username, password);

      expect(loginPage.type).toHaveBeenCalledWith('#username', username);
      expect(loginPage.type).toHaveBeenCalledWith('#password', password);
      expect(loginPage.click).toHaveBeenCalledWith('#login-button');
    });

    test('should handle login with empty credentials', async () => {
      await loginPage.login('', '');

      expect(loginPage.type).toHaveBeenCalledWith('#username', '');
      expect(loginPage.type).toHaveBeenCalledWith('#password', '');
      expect(loginPage.click).toHaveBeenCalledWith('#login-button');
    });
  });
});