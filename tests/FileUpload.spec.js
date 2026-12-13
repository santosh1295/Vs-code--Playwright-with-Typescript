const{test,expect}=require('@playwright/test');

test('Verify the File Upload functionality', async ({page}) => {

    await page.goto('https://omayo.blogspot.com/');

    await page.getByText('UploadFile').scrollIntoViewIfNeeded();

    const filePath = 'C:\\Users\\Santosh Chougule\\OneDrive\\Desktop\\removeDigit.txt';

    await page.setInputFiles('#uploadfile', filePath);

    await page.waitForTimeout(3000);


});