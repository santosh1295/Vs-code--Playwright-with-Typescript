import{test,expect} from '@playwright/test';

test.describe('Trace Tests', () => {
    test('Verify the Trace functionality', async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await expect(page).toHaveTitle('Swag Labs');

        await page.getByPlaceholder('Username').fill('standard_user');

        await page.getByPlaceholder('Password').fill('secret_sauce');

        await page.click('#login-button');

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        await expect(page.getByText('Products123')).toBeVisible();

    });
});