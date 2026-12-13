import{test,expect}from'@playwright/test';

test('Verify the Multiple Elements', async ({page}) => {

    await page.goto('https://demoblaze.com/');

    const allLinks = await page.$$('a');

    for (const link of allLinks) {
        const linkText = await link.textContent();

        console.log(linkText);
    } 

        const count = await allLinks.length;

        console.log('Total number of links on the page: ' + count);

     await page.waitForSelector("//div[@id='tbodyid']//div/h4/a");
     
    const products= await page.$$("//div[@id='tbodyid']//div/h4/a");

    for (const product of products) {
        const productName = await product.textContent();
        console.log(productName);
    }    


});