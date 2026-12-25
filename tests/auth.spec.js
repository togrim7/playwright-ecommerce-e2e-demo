const { test, expect } = require('../fixtures/baseTest');
const users = require('../test-data/users.json');

test.describe('Authentication Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(users.validUser.username, users.validUser.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  for (const testCase of users.invalidLoginCases) {
    test(`should show error for ${testCase.scenario}`, async ({ loginPage }) => {
      await loginPage.login(testCase.username, testCase.password);

      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText(testCase.expectedError);
    });
  }
});