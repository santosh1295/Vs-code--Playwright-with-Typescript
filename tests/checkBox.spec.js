const {test, expect} = require('@playwright/test');

test('Verify Check Boxes', async ({page}) => {
    await page.goto('https://omayo.blogspot.com/');

    //single check box

    // await page.locator("//div[@id='HTML33']//input[1]").check();

    const checkBox1 = await page.locator("//div[@id='HTML33']//input[1]");   

    await checkBox1.check();

    await page.waitForTimeout(1000);

    await expect(checkBox1).toBeChecked();

    await expect(checkBox1.isChecked()).toBeTruthy();

    // expect(await page.locator("//div[@id='HTML33']//input[2]").isChecked()).toBeFalsy();

    await page.waitForTimeout(1000);  

    //multiple check boxes

    const checkBoxLocators = [
        await page.locator("//div[@id='HTML33']//input[1]"),
        await page.locator("//div[@id='HTML33']//input[2]"),
        await page.locator("//div[@id='HTML33']//input[3]")
    ];

    for (const checkBox of checkBoxLocators) {
        await checkBox.check();
        await page.waitForTimeout(1000);
        await expect(checkBox).toBeChecked();
    }

    // uncheck the check boxes

    for (const checkBox of checkBoxLocators) {

        if (await checkBox.isChecked()) {
            await checkBox.uncheck();
        }
        await expect(checkBox).not.toBeChecked();
    }

    await page.waitForTimeout(3000);

});