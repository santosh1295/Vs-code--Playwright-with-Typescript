import{test,expect} from '@playwright/test';

test('Verify Input Box', async ({page}) => {

    await page.goto('https://omayo.blogspot.com/');

    // await page.evaluate(() => window.scrollBy(0, 700));

    // await page.waitForTimeout(2000);

    const inputBox = await page.locator("//h2[text()='HTML Form']");

    await inputBox.scrollIntoViewIfNeeded();

    await expect(inputBox).toBeVisible();

    await expect(inputBox).toBeEnabled();


    



});