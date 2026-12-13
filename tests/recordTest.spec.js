import { test, expect } from '@playwright/test';

test('test video recording', async ({ page }) => {

  await page.goto('https://demoblaze.com/index.html');

  await page.getByRole('link', { name: 'Log in' }).click();
  
  await page.locator('#loginusername').fill('SantSantusertest');
  
  await page.locator('#loginpassword').fill('testpassword');

  await expect (page.locator('#logInModalLabel')).toHaveText('Log in123');

  await page.waitForTimeout(3000);
 
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.waitForTimeout(3000);
  
});