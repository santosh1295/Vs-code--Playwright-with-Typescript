const{test,expect}=require('@playwright/test');

test('Verify Dropdown', async ({page}) => {

    await page.goto('https://omayo.blogspot.com/');

   await page.locator("#drop1").selectOption({label: 'doc 1'}); //lable:visible text

   await page.waitForTimeout(2000);

   await page.locator("#drop1").selectOption('doc 2'); //visible text

   await page.waitForTimeout(2000);

   await page.locator("#drop1").selectOption({value: 'jkl'}); //value attribute

    await page.waitForTimeout(2000);

    await page.locator("#drop1").selectOption({index: 3}); //index starts with 0

    await page.waitForTimeout(2000);

    await page.selectOption("#drop1", 'doc 1'); //visible text - shortcut option

   await page.waitForTimeout(3000);

});