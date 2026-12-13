import{test,expect} from '@playwright/test';

test('Verify the Webtable', async ({page}) => {

    await page.goto('https://practice-automation.com/tables/');

    const table = await page.locator('#tablepress-1_wrapper');

    // count the number of columns in the table
    const tableHeader = await table.locator('thead tr th');
    const totalColumns = await tableHeader.count();
    console.log('Total Columns:', totalColumns);
    expect(totalColumns).toBe(3);

    // count the number of rows in the table
    const rows = await table.locator('tbody tr');
    const totalRows = await rows.count();
    console.log('Total Rows:', totalRows);
    expect(totalRows).toBeGreaterThan(0);

    // count the number of pages in the table
    const pages= await page.locator("nav[aria-label='pagination'] button.dt-paging-button:not(.previous):not(.next)");
    const totalPages = await pages.count();
    console.log('Total Pages:', totalPages);
    expect(totalPages).toBeGreaterThan(0);
    

    // iterate through each page and print the data of the table
    for (let p = 0; p < totalPages; p++) {
        await pages.nth(p).click();
        
       // print the data of the table
        for (let i = 0; i < totalRows; i++) {
            const rowData = await rows.nth(i);

            const cells = await rowData.locator('td');        

            for (let j = 0; j < await cells.count(); j++) {
                const cellData = await cells.nth(j).textContent();
                console.log(cellData);
           }
           console.log('-------------------');
       }
    }

    


});