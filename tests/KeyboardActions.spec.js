const{test,expect}=require('@playwright/test');

test('Verify the Keyboard Actions', async ({page})=>{

    await page.goto('https://the-internet.herokuapp.com/key_presses');

    await page.locator('#target').click();

    await page.keyboard.type('Hello World');

    await expect(page.locator('#result')).toHaveText('You entered: D');

    await page.keyboard.press('Enter');

    await page.waitForTimeout(3000);


});

test.only('Verify the Keyboard Actions with copypaste', async ({page})=>{

    await page.goto('https://omayo.blogspot.com/');

    await page.getByText('The cat was playing in the garden.').scrollIntoViewIfNeeded();

    const text = await page.getByText('The cat was playing in the garden.').innerText();

    await page.getByText('The cat was playing in the garden.').click();

    await page.waitForTimeout(3000);

    await page.keyboard.down('Control');

    await page.keyboard.press('KeyA');

    await page.keyboard.press('KeyC');

    await page.keyboard.up('Control');

    await page.waitForTimeout(3000);

    await page.locator('#ta1').click();

    await page.keyboard.down('Control');

    await page.keyboard.press('KeyV');

    const trimmed = text.trim();

    await page.waitForTimeout(2000);

    await expect(page.locator('#ta1')).toHaveValue(trimmed);





});