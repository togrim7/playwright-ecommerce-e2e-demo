const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test.describe('E2E Checkout Tests', () => {
  let loginPage;
  let inventoryPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    checkoutPage = new CheckoutPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await checkoutPage.startCheckout();
  });

  test('should complete checkout successfully end-to-end', async ({ page }) => {
    await checkoutPage.fillCustomerInfo('Marko', 'Jankovic', '11000');
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await checkoutPage.finishOrder();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.confirmationHeader).toHaveText(
      'Thank you for your order!'
    );
  });

  test('should show error when required checkout fields are empty', async () => {
    await checkoutPage.fillCustomerInfo('', 'Jankovic', '11000');

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText(
      'Error: First Name is required'
    );
  });
});