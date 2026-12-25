const { test, expect } = require('../fixtures/baseTest');
const users = require('../test-data/users.json');
const checkoutData = require('../test-data/checkoutData.json');

test.describe('E2E Checkout Tests', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, checkoutPage }) => {
    await loginPage.goto();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await inventoryPage.addItemToCartByName(checkoutData.products.backpack);
    await inventoryPage.goToCart();
    await checkoutPage.startCheckout();
  });

  test('should complete checkout successfully end-to-end', async ({
    page,
    checkoutPage,
  }) => {
    const { firstName, lastName, postalCode } = checkoutData.validCustomer;

    await checkoutPage.fillCustomerInfo(firstName, lastName, postalCode);
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await checkoutPage.finishOrder();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.confirmationHeader).toHaveText(
      'Thank you for your order!'
    );
  });

  for (const testCase of checkoutData.missingFieldCases) {
    test(`should show error when ${testCase.scenario}`, async ({ checkoutPage }) => {
      await checkoutPage.fillCustomerInfo(
        testCase.firstName,
        testCase.lastName,
        testCase.postalCode
      );

      await expect(checkoutPage.errorMessage).toBeVisible();
      await expect(checkoutPage.errorMessage).toContainText(testCase.expectedError);
    });
  }
});