import{test,expect}from '@playwright/test';

test('Screenshot Tests', async ({page}) => {

    await page.goto('https://www.saucedemo.com/');

    // full page screenshot
    await page.screenshot({path:'screenshot/screenshot1.png',fullPage:true});

    // element screenshot
    await page.getByPlaceholder('Username').screenshot({path:'screenshot/screenshot2.png'});

    //

});