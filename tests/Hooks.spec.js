import{test,expect,chromium}from '@playwright/test';
let browser;
let page;

test.beforeAll(async () => {

    browser = await chromium.launch();

    page = await browser.newPage();

    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');

    console.log('Before All Hook: This runs once before all tests');
});

test.afterAll(async () => {
    await browser.close();

    console.log('After All Hook: This runs once after all tests');
});

test.beforeEach(async () => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.click('#login-button');

});

test.afterEach(async ({}, testInfo) => {

    await page.screenshot({path:`screenshot/${testInfo.title.replace(/\s+/g, '_')}.png`,fullPage:true});

    await page.locator('#react-burger-menu-btn').click();

    await expect(page.locator('#logout_sidebar_link')).toBeVisible();

    await page.locator('#logout_sidebar_link').click();

    console.log('logout successful');

    console.log('After Each Hook: This runs after each test');
}); 

test('Verify the Hooks functionality', async () => {

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await expect(page.getByText('Products')).toBeVisible();

    console.log('Login successful');

    await page.waitForTimeout(3000);

});

test('add product to cart', async () => {

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    console.log('Product added to cart successfully');

    await page.waitForTimeout(3000);

});

