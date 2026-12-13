import { expect } from '@playwright/test';

class InventoryPage {
    constructor(page) {
        this.page = page;
        this.productItems = page.locator('.inventory_item');
        this.addToCartButtons = page.locator('#add-to-cart-sauce-labs-backpack');
        this.removeFromCartButtons = page.locator('#remove-sauce-labs-backpack');
        this.shoppingCartButton = page.locator('#shopping_cart_container');
        this.addToCartBadge = page.locator('.shopping_cart_badge');
    }

    async getProductItems() {
        return await this.productItems.all();
    }

    // Verify that the user is logged in successfully
     async verifyUserLoggedIn() {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }

    async addToCart() {
        await this.addToCartButtons.click();
    }

    // Verify that the product is added to the cart successfully
    async verifyProductAddedToCart() {
        await expect(this.addToCartBadge).toHaveText('1');
    }

    async removeFromCart() {
        await this.removeFromCartButtons.click();
    }

    async openShoppingCart() {
        await this.shoppingCartButton.click();
    }

}
export default InventoryPage;