import puppeteer from 'puppeteer';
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

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Start development server or build, but since we are running Vite, 
    // we will assume Vite dev server is running on http://localhost:5173
    // Wait, let's just make it connect to http://localhost:5173
    try {
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    } catch (err) {
        console.error("Vite server doesnt seem to be running on 5173. Please run npm run dev.");
        process.exit(1);
    }

    // 1. Mobile (375px)
    await page.setViewport({ width: 375, height: 812 });
    await page.screenshot({ path: path.join(screenshotsDir, 'screenshot-mobile.png'), fullPage: true });

    // 2. Tablet (768px)
    await page.setViewport({ width: 768, height: 1024 });
    await page.screenshot({ path: path.join(screenshotsDir, 'screenshot-tablet.png'), fullPage: true });

    // 3. Desktop (1280px)
    await page.setViewport({ width: 1280, height: 800 });
    await page.screenshot({ path: path.join(screenshotsDir, 'screenshot-desktop.png'), fullPage: true });

    await browser.close();
    console.log('Screenshots saved successfully!');
})();
