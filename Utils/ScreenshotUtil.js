export class ScreenshotUtil {
    static async takeScreenshot(page, screenshotName) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const screenshotPath = `screenshots/${screenshotName}_${timestamp}.png`;
        await page.screenshot({ path: screenshotPath, fullPage: true });
        
    }


}