const{expect,test}=require('@playwright/test');

test('Verify Auto Suggest Dropdown', async ({page}) => {

    await page.goto('https://www.goibibo.com/bus/');   
    
    await page.locator('//input[@id="autosuggestBusSRPSrcHome"]').fill('Bangalore');

    await page.waitForSelector('//div[@id="downshift-1-menu"]');
    
    const options = await page.$$('//div[@id="downshift-1-menu"]/div'); // Get all options in the dropdown

    for (const option of options) {
        const optionText = await option.textContent();
        if (optionText.includes('Hebbal, Bengaluru')) {
            await option.click();
            break;
        }
    }

    await page.waitForTimeout(1000);
    await page.locator('//input[@id="autosuggestBusSRPDestHome"]').fill('Mysore');

    await page.waitForSelector('//div[@id="downshift-2-menu"]');

    const destOptions = await page.$$('//div[@id="downshift-2-menu"]/div'); // Get all options in the dropdown

    for (const option of destOptions) {
        const optionText = await option.textContent();
        if (optionText.includes('Mysuru')) {
            await option.click();
            break;
        }
    }

    await page.waitForTimeout(1000);

    await page.locator('//button[@data-testid="searchBusBtn"]').click();

    await page.waitForTimeout(2000);






});