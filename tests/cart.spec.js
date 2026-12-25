const { test, expect } = require('../fixtures/baseTest');
const users = require('../test-data/users.json');
const checkoutData = require('../test-data/checkoutData.json');

test.describe('Inventory & Cart Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.validUser.username, users.validUser.password);
  });

  test('should sort products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getItemPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  });

  test('should add and remove items from cart', async ({ inventoryPage }) => {
    const { backpack, bikeLight } = checkoutData.products;

    await inventoryPage.addItemToCartByName(backpack);
    await inventoryPage.addItemToCartByName(bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeItemFromCartByName(backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});