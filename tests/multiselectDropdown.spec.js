const{test, expect}=require('@playwright/test');

test('Verify Multiselect Dropdown', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.selectOption('//select[@id="colors"]', ['Red', 'Blue', 'Green']); //select multiple options by visible text

    const options = await page.$$('//select[@id="colors"]/option'); // Get all selected options
    expect(options.length).toBe(7); // Verify that 7 options are selected

    // const allOptions = await page.$$('//select[@id="colors"]/option');
    // console.log('All Options:', allOptions.length);

    await page.waitForTimeout(2000);


});