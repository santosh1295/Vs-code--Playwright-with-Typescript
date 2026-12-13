# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: WithPOM.spec.js >> Verify Remove product from cart
- Location: tests\WithPOM.spec.js:30:5

# Error details

```
ReferenceError: expect is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, empty" [ref=e13]
      - generic [ref=e14]: Your Cart
    - main [ref=e16]:
      - generic [ref=e17]:
        - generic [ref=e18]:
          - generic [ref=e19]: QTY
          - generic [ref=e20]: Description
        - generic [ref=e21]:
          - button "Continue Shopping" [ref=e22] [cursor=pointer]
          - button "Checkout" [ref=e23] [cursor=pointer]
  - contentinfo [ref=e24]:
    - list [ref=e25]:
      - listitem [ref=e26]:
        - link "X" [ref=e27] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e28]:
        - link "Facebook" [ref=e29] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e30]:
        - link "LinkedIn" [ref=e31] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e32]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | class ShoppingCartPage {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  |         this.cartItems = page.locator('.cart_item');
  5  |         this.checkoutButton = page.locator('#checkout');
  6  |         this.continueShoppingButton = page.locator('#continue-shopping');
  7  |         this.removeFromCartButtons = page.locator('#remove-sauce-labs-backpack');
  8  |         this.burgurMenu=page.locator('#react-burger-menu-btn');
  9  |         this.logoutLink=page.locator('#logout_sidebar_link');
  10 |         
  11 |     }
  12 | 
  13 |     async getCartItems() {
  14 |         return await this.cartItems.all();
  15 |     }
  16 | 
  17 |     async clickCheckout() {
  18 |         await this.checkoutButton.click();
  19 |     }
  20 | 
  21 |     async clickContinueShopping() {
  22 |         await this.continueShoppingButton.click();
  23 |     }
  24 | 
  25 |     async removeFromCart() {
  26 |         await this.removeFromCartButtons.click();
  27 |     }
  28 | 
  29 |     async verifyCartIsEmpty() {
> 30 |         await expect(this.page).toHaveURL('https://www.saucedemo.com/cart.html');
     |         ^ ReferenceError: expect is not defined
  31 |         await expect(this.getCartItems()).toHaveLength(0);
  32 |     }
  33 | 
  34 |     async logout() {
  35 |         await this.burgurMenu.click();
  36 |         await this.logoutLink.click();
  37 |     }
  38 | }
  39 | export default ShoppingCartPage;
```