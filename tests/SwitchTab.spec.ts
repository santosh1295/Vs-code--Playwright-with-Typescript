import{test,expect}from '@playwright/test';

test('Switch Tab', async ({ browser }) => {
   
    //create browser context and page
    const context = await browser.newContext();

    // Open a new 5 page
    const page1 = await context.newPage();
    const page2 = await context.newPage();
    const page3 = await context.newPage();
    const page4 = await context.newPage();
    const page5 = await context.newPage();

    // navigate to different URLs in each page
    await page1.goto('https://www.google.com/');
    await page2.goto('https://www.amazon.com/');
    await page3.goto('https://www.flipkart.com/');
    await page4.goto('https://www.wikipedia.org/');
    await page5.goto('https://www.microsoft.com/');

    // get all open pages in the context
    const pages = context.pages();

    // switch to third tab (page3) and perform some actions
    const thirdTab = pages[2];

    console.log(`Title of the third tab: ${await thirdTab.title()}`);
    
    await expect(thirdTab).toHaveURL('https://www.flipkart.com/');

    context.close();
});




