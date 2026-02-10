const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const fs = require('fs');

puppeteer.use(StealthPlugin());

const debugScraper = async () => {
    const url = 'https://www.flipkart.com/apple-iphone-15-black-128-gb/p/itm6ac648551528a';
    console.log(`Debugging URL: ${url}`);

    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--window-size=1920,1080']
    });

    try {
        const page = await browser.newPage();
        await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

        await page.setViewport({ width: 1920, height: 1080 });

        await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });

        // Screenshot
        await page.screenshot({ path: 'debug_screenshot.png' });
        console.log('Screenshot saved to debug_screenshot.png');

        // HTML
        const html = await page.content();
        fs.writeFileSync('debug_page.html', html);
        console.log('HTML saved to debug_page.html');

        // Try selectors
        const title = await page.$eval('.B_NuCI', el => el.textContent).catch(() => 'Not Found');
        console.log('Title (.B_NuCI):', title);

        const title2 = await page.$eval('span.B_NuCI', el => el.textContent).catch(() => 'Not Found');
        console.log('Title (span.B_NuCI):', title2);

        const title3 = await page.$eval('.VU-ZEz', el => el.textContent).catch(() => 'Not Found');
        console.log('Title (.VU-ZEz):', title3);

        const price = await page.$eval('._30jeq3._16Jk6d', el => el.textContent).catch(() => 'Not Found');
        console.log('Price (._30jeq3._16Jk6d):', price);

        const price2 = await page.$eval('.Nx9bqj', el => el.textContent).catch(() => 'Not Found');
        console.log('Price (.Nx9bqj):', price2);


    } catch (error) {
        console.error('Debug Error:', error);
    } finally {
        await browser.close();
    }
};

debugScraper();
