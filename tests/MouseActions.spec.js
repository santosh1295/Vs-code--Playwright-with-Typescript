const{test,expect}=require('@playwright/test');

test('Verify the mouse hover', async ({page})=>{

    await page.goto('https://the-internet.herokuapp.com/hovers');

    await page.locator('.figure').first().hover();

    const user1 = await page.locator('.figure').first().locator('h5');

    await expect(user1).toBeVisible();

  // locate the text using the text locator and verify it is visible
    await expect(page.locator('text=name: user1')).toBeVisible();

    await page.waitForTimeout(3000);

});

test('Verify the right click', async ({page})=>{

    await page.goto('https://the-internet.herokuapp.com/context_menu');

    await page.locator('#hot-spot').click({button:'right'});

    await page.waitForTimeout(3000);

    // handle the alert and verify the text of the alert
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        expect(dialog.message()).toBe('You selected a context menu');
        await dialog.accept();
    });

    await page.waitForTimeout(3000);

});

test('Verify drag and drop', async ({page})=>{

    await page.goto('https://testpages.eviltester.com/pages/interaction/drag-drop/');

    const source = await page.locator('#draggable1');

    const target = await page.locator('#droppable1');

    await source.dragTo(target);

    await page.locator('#draggable2').dragTo(page.locator('#droppable2'));

    await expect(target).toHaveText('Dropped!');

    await page.waitForTimeout(3000);


});

test.only('Verify the double click', async ({page})=>{

    await page.goto('https://testpages.eviltester.com/pages/interaction/javascript-events/');

    await page.locator('#ondoubleclick').dblclick();

    await expect(page.locator('#ondoubleclickstatus')).toHaveText('Event Triggered');

});