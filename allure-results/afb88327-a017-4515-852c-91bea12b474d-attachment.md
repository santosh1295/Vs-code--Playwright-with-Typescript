# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: POM.spec.js >> Verify Remove product from cart
- Location: tests\POM.spec.js:33:5

# Error details

```
Error: expect(locator).not.toHaveText(expected) failed

Locator: locator('.shopping_cart_badge')
Expected: not "1"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "not toHaveText" locator('.shopping_cart_badge') with timeout 5000ms
  - waiting for locator('.shopping_cart_badge')

```

```yaml
- banner:
  - button "Open Menu"
  - img "Open Menu"
  - text: Swag Labs
  - button "Cart, empty"
  - text: Products Name (A to Z)
  - combobox "Sort products":
    - option "Name (A to Z)" [selected]
    - option "Name (Z to A)"
    - option "Price (low to high)"
    - option "Price (high to low)"
- main:
  - button "View details for Sauce Labs Backpack":
    - img "Sauce Labs Backpack"
  - button "View details for Sauce Labs Backpack": Sauce Labs Backpack
  - text: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection. $29.99
  - button "Add to cart"
  - button "View details for Sauce Labs Bike Light":
    - img "Sauce Labs Bike Light"
  - button "View details for Sauce Labs Bike Light": Sauce Labs Bike Light
  - text: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included. $9.99
  - button "Add to cart"
  - button "View details for Sauce Labs Bolt T-Shirt":
    - img "Sauce Labs Bolt T-Shirt"
  - button "View details for Sauce Labs Bolt T-Shirt": Sauce Labs Bolt T-Shirt
  - text: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt. $15.99
  - button "Add to cart"
  - button "View details for Sauce Labs Fleece Jacket":
    - img "Sauce Labs Fleece Jacket"
  - button "View details for Sauce Labs Fleece Jacket": Sauce Labs Fleece Jacket
  - text: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office. $49.99
  - button "Add to cart"
  - button "View details for Sauce Labs Onesie":
    - img "Sauce Labs Onesie"
  - button "View details for Sauce Labs Onesie": Sauce Labs Onesie
  - text: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel. $7.99
  - button "Add to cart"
  - button "View details for Test.allTheThings() T-Shirt (Red)":
    - img "Test.allTheThings() T-Shirt (Red)"
  - button "View details for Test.allTheThings() T-Shirt (Red)": Test.allTheThings() T-Shirt (Red)
  - text: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton. $15.99
  - button "Add to cart"
- contentinfo:
  - list:
    - listitem:
      - link "X":
        - /url: https://x.com/saucelabs
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/saucelabs
    - listitem:
      - link "LinkedIn":
        - /url: https://www.linkedin.com/company/sauce-labs/
  - text: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import{test,expect} from '@playwright/test';
  2  | 
  3  | //Test 1- Verify Add product to cart
  4  | test('Verify Add product to cart', async ({page}) => {
  5  | 
  6  |     // Navigate to the login page
  7  |     await page.goto('https://www.saucedemo.com/');  
  8  | 
  9  |     await page.getByPlaceholder('Username').fill('standard_user');
  10 | 
  11 |     await page.getByPlaceholder('Password').fill('secret_sauce');
  12 | 
  13 |     await page.click('#login-button'); 
  14 |     
  15 |     // Verify that the user is logged in successfully
  16 |     await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  17 | 
  18 |     await expect(page.getByText('Products')).toBeVisible();
  19 | 
  20 |     // Add a product to the cart
  21 |     await page.locator('#add-to-cart-sauce-labs-backpack').click();
  22 | 
  23 |     // Verify that the product is added to the cart successfully
  24 |     await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  25 | 
  26 |     // Log out from the application
  27 |     await page.locator('#react-burger-menu-btn').click();
  28 |     await page.click('#logout_sidebar_link');
  29 | 
  30 | });
  31 | 
  32 | //Test 2- Verify Remove product from cart
  33 | test('Verify Remove product from cart', async ({page}) => {
  34 | 
  35 |     // Navigate to the login page
  36 |     await page.goto('https://www.saucedemo.com/');
  37 | 
  38 |     // Log in to the application
  39 |     await page.getByPlaceholder('Username').fill('standard_user');
  40 |     await page.getByPlaceholder('Password').fill('secret_sauce');
  41 |     await page.click('#login-button');
  42 | 
  43 |     // Verify that the user is logged in successfully
  44 |     await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  45 |     await expect(page.getByText('Products')).toBeVisible();
  46 | 
  47 |     // Add a product to the cart
  48 |     await page.locator('#add-to-cart-sauce-labs-backpack').click(); 
  49 | 
  50 |     // Verify that the product is added to the cart successfully
  51 |     await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  52 | 
  53 |     // Remove the product from the cart
  54 |     await page.locator('#remove-sauce-labs-backpack').click();
  55 | 
  56 |     // Verify that the product is removed from the cart successfully
> 57 |     await expect(page.locator('.shopping_cart_badge')).not.toHaveText('1');
     |                                                            ^ Error: expect(locator).not.toHaveText(expected) failed
  58 |     
  59 |     // Log out from the application
  60 |     await page.locator('#react-burger-menu-btn').click();
  61 |     await page.click('#logout_sidebar_link');
  62 | 
  63 | });
  64 | 
```