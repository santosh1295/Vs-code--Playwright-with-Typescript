# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: WithoutPOM.spec.js >> Verify Remove product from cart
- Location: tests\WithoutPOM.spec.js:33:5

# Error details

```
ReferenceError: ScreenshotUtil is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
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
  57 |     await expect(page.locator('.shopping_cart_badge'));
  58 |     
  59 |     // Log out from the application
  60 |     await page.locator('#react-burger-menu-btn').click();
  61 |     await page.click('#logout_sidebar_link');
  62 | 
> 63 |     const screenshot = new ScreenshotUtil();
     |                        ^ ReferenceError: ScreenshotUtil is not defined
  64 |     await screenshot.takeScreenshot(page, 'RemoveProductFromCart');
  65 | 
  66 | });
  67 | 
```