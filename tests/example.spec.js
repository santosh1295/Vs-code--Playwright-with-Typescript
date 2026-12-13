// @ts-check
import { test, expect, chromium } from '@playwright/test';

test('has title', async ({}) => {

  //launch a new browser instance
  const browser = await chromium.launch();
  // Create a new browser context
  const context = await browser.newContext();
  // Create a new page in the context weeef
  const page = await context.newPage();

  // Navigate to the Playwright website
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test.skip('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
