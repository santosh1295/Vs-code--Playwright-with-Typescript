// const { test,expect } = require("@playwright/test");

import{test,expect} from '@playwright/test';

test('Verify the Locators', async ({page}) => {
    await page.goto('https://demoblaze.com/');

    // await page.locator('id=login2').click(); 
    await page.click('id=login2'); 

    await page.locator('id=loginusername').fill('Santuser');
    // await page.fill('id=loginusername','testuser');
    // await page.type('id=loginusername','testuser');

    await page.locator('id=loginpassword').fill('testpassword');
    // await page.fill('id=loginpassword','testpassword');
    // await page.type('id=loginpassword','testpassword');

    await page.locator('xpath=//button[text()="Log in"]').click();  

    const logoutlink= await page.locator('xpath=//a[@id="logout2"]');

    await expect(logoutlink).toBeVisible();

    await page.close();


});
