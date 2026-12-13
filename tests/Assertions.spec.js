const {test, expect}= require('@playwright/test');

test('Verify Assertions', async ({ page }) => {

    await page.goto('https://demo.nopcommerce.com/');

    await expect(page).toHaveURL('https://demo.nopcommerce.com/');

    await expect(page).toHaveTitle('nopCommerce demo store. Home page title');

    await expect(page.locator('.header-logo')).toBeVisible();

    const searchStoreBox = page.locator('#small-searchterms');

    await expect(searchStoreBox).toBeEnabled();

    const radioButton = page.locator('#pollanswers-1');

    await page.locator('#pollanswers-1').check();

    await expect(radioButton).toBeChecked();

    await page.locator('xpath=//a[text()="Register"]').click();

    await expect(page.locator('h1')).toHaveText('Register');

    await expect(page.locator('h1')).toContainText('Regis');

    await page.locator('#FirstName').fill('Sant');

    await expect(page.locator('#FirstName')).toHaveValue('Sant');

    



});