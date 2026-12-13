import {test,expect} from '@playwright/test';

test('Verify Radio Buttons', async ({page}) => {

    await page.goto('https://omayo.blogspot.com/');

    const radioButton1 = await page.locator("//input[@id='radio1']"); 

    await radioButton1.check();

    // await page.check("//input[@id='radio1']");

    await page.waitForTimeout(3000);

    await expect(radioButton1).toBeChecked();

    const radioButton2 = await page.locator("//input[@id='radio2']");

    await page.waitForTimeout(3000);

    await radioButton2.check();    
});