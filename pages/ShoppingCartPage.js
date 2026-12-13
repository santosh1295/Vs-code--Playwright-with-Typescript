import { expect } from '@playwright/test';

class ShoppingCartPage {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
        this.continueShoppingButton = page.locator('#continue-shopping');
        this.removeFromCartButtons = page.locator('#remove-sauce-labs-backpack');
        this.burgurMenu=page.locator('#react-burger-menu-btn');
        this.logoutLink=page.locator('#logout_sidebar_link');
        
    }

    async getCartItems() {
        return await this.cartItems.all();
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }

    async clickContinueShopping() {
        await this.continueShoppingButton.click();
    }

    async removeFromCart() {
        await this.removeFromCartButtons.click();
    }

    async verifyCartIsEmpty() {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/cart.html');
        await expect(this.cartItems).toHaveCount(0);
    }

    async logout() {
        await this.burgurMenu.click();
        await this.logoutLink.click();
    }
}
export default ShoppingCartPage;