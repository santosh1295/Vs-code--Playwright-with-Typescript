const{expect,test}=require('@playwright/test');

test('Verify Alerts',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async dialog =>{
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('I am an alert box!');
        await dialog.accept();
      

    })

    await page.click("//button[@id='alertBtn']");
    await page.waitForTimeout(5000);

});

test('Verify Confirm Alert',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async dialog =>{
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe('Press a button!');
        await dialog.dismiss();
    })

    await page.click("//button[@id='confirmBtn']");
    await page.waitForTimeout(5000);
});

test('Verify Prompt Alert',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    page.on('dialog', async dialog =>{
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toBe('Please enter your name:');
        expect(dialog.defaultValue()).toBe('Harry Potter');
        await dialog.accept('Santosh');
    })

    await page.click("//button[@id='promptBtn']");
    await page.waitForTimeout(5000);
}); 
