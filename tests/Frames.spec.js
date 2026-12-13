import {test, expect}from '@playwright/test';
import { url } from 'node:inspector';

test('Verify the Frames', async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');

    // const allFrames = await page.frames();

    // console.log('Total Frames:', allFrames.length);

    //2nd frame
    const frame2 = await page.frameLocator('//frame[@src="frame_1.html"]').locator('[name="mytext1"]');

    await frame2.fill('Hello Frame A');

    await page.waitForTimeout(3000);

});

test.only('Verify the Inner Frames', async ({page}) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

    const parentFrame = await page.frameLocator('//frame[@src="frame_3.html"]');

    await parentFrame.locator('[name="mytext3"]').fill('Hello Frame B');

    await page.waitForTimeout(3000);

    //nested frame

    const childframe = await parentFrame.frameLocator('//iframe[@src="https://docs.google.com/forms/d/e/1FAIpQLSf5WiH3jEQApYku0Rl_nreU6_YMuLKAH5ffHuASyykQSIBjmg/viewform?embedded=true"]');

    await childframe.locator('[id="i6"]').click();

    await page.waitForTimeout(3000);

});