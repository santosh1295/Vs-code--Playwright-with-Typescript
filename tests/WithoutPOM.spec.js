import{test,expect} from '@playwright/test';

//Test 1- Verify Add product to cart
test('Verify Add product to cart', async ({page}) => {

    // Navigate to the login page
    await page.goto('https://www.saucedemo.com/');  

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.click('#login-button'); 
    
    // Verify that the user is logged in successfully
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await expect(page.getByText('Products')).toBeVisible();

    // Add a product to the cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    // Verify that the product is added to the cart successfully
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Log out from the application
    await page.locator('#react-burger-menu-btn').click();
    await page.click('#logout_sidebar_link');

});

//Test 2- Verify Remove product from cart
test('Verify Remove product from cart', async ({page}) => {

    // Navigate to the login page
    await page.goto('https://www.saucedemo.com/');

    // Log in to the application
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.click('#login-button');

    // Verify that the user is logged in successfully
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products')).toBeVisible();

    // Add a product to the cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click(); 

    // Verify that the product is added to the cart successfully
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Remove the product from the cart
    await page.locator('#remove-sauce-labs-backpack').click();

    // Verify that the product is removed from the cart successfully
    await expect(page.locator('.shopping_cart_badge'));
    
    // Log out from the application
    await page.locator('#react-burger-menu-btn').click();
    await page.click('#logout_sidebar_link');

    const screenshot = new ScreenshotUtil();
    await screenshot.takeScreenshot(page, 'RemoveProductFromCart');

});
