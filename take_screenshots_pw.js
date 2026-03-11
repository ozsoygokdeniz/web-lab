import { chromium } from 'playwright';
import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

(async () => {
    const screenshotsDir = path.join(__dirname, 'screenshots');
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir);
    }

    console.log("Launching browser...");
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        console.log("Navigating to http://localhost:5173...");
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
    } catch (err) {
        console.error("Failed to load Vite server on 5173. Ensure npm run dev is active.", err);
        await browser.close();
        process.exit(1);
    }

    console.log("Capturing Mobile Screenshot (375x812)...");
    await page.setViewportSize({ width: 375, height: 812 });
    // Wait to allow any responsive CSS transitions
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotsDir, 'screenshot-mobile.png'), fullPage: true });

    console.log("Capturing Tablet Screenshot (768x1024)...");
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotsDir, 'screenshot-tablet.png'), fullPage: true });

    console.log("Capturing Desktop Screenshot (1280x800)...");
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotsDir, 'screenshot-desktop.png'), fullPage: true });

    await browser.close();
    console.log('Screenshots saved successfully!');
})();
