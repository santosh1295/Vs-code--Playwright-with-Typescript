const{test,expect}= require('@playwright/test');

test('Verify the Home Page', async ({page}) => {
    await page.goto('https://demoblaze.com/');

    const homePageURL = await page.url();

    console.log(homePageURL);

    await expect(page.url()).toBe('https://demoblaze.com/');

    const homePageTitle = await page.title();

    console.log(homePageTitle);

    await expect(page).toHaveTitle('STORE');

    await page.close();
});