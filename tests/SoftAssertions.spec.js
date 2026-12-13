const {test, expect} = require('@playwright/test');

test('Verify Soft Assertions', async ({ page }) => {

    await page.goto('https://demoblaze.com/');

    //hard assertions
    await expect(page).toHaveURL('https://demoblaze.com/');

    await expect(page).toHaveTitle('STORE');

    await expect(page.locator('.navbar-brand')).toBeVisible();

    //soft assertions
    await expect.soft(page).toHaveURL('https://demoblaze.com/');

    await expect.soft(page).toHaveTitle('STORE');

    await expect.soft(page.locator('.navbar-brand')).toBeVisible();


});