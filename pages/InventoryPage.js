class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItemPrices = page.locator('.inventory_item_price');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async sortBy(optionValue) {
    // Opcije: 'az', 'za', 'lohi', 'hilo'
    await this.sortDropdown.selectOption(optionValue);
  }

  async addItemToCartByName(itemName) {
    // Primer: "Sauce Labs Backpack" -> data-test="add-to-cart-sauce-labs-backpack"
    const formattedName = itemName.toLowerCase().replace(/\s+/g, '-');
    await this.page.locator(`[data-test="add-to-cart-${formattedName}"]`).click();
  }

  async removeItemFromCartByName(itemName) {
    const formattedName = itemName.toLowerCase().replace(/\s+/g, '-');
    await this.page.locator(`[data-test="remove-${formattedName}"]`).click();
  }

  async getItemPrices() {
    const priceTexts = await this.inventoryItemPrices.allTextContents();
    return priceTexts.map((price) => parseFloat(price.replace('$', '')));
  }

  async goToCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };