import{test,expect} from '@playwright/test';

test('Verify the Windows Handle functionality', async ({ page}) => {

    await page.goto('https://the-internet.herokuapp.com/windows');  

    // Verify that we are on the correct page by checking the title

    await expect(page).toHaveTitle('The Internet');
    console.log('Title of the page is: ' + await page.title());

    // Click on the "Click Here" link to open a new window  

    const [newPage] = await Promise.all([

        page.waitForEvent('popup'),
        page.getByText('Click Here').click(),

    ]);

    // Wait for the new window to load completely
    await newPage.waitForLoadState();

    // Switch to the new window and verify its title

    await expect(newPage).toHaveTitle('New Window');
    console.log('Title of the new window is: ' + await newPage.title());

    // Close the new window and switch back to the original window

    await page.bringToFront();

    await newPage.close();

    // Verify that we are back on the original window by checking the title

    await expect(page).toHaveTitle('The Internet');
    console.log('Title of the original window is: ' + await page.title());

});

