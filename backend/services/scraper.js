const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');

puppeteer.use(StealthPlugin());

const scrapeProduct = async (url) => {
    let browser;
    try {
        browser = await puppeteer.launch({
            headless: 'new',
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-accelerated-2d-canvas',
                '--no-first-run',
                '--no-zygote',
                '--disable-gpu',
                '--window-size=1920,1080'
            ]
        });
        const page = await browser.newPage();

        // Set User Agent to a real desktop browser
        const userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36';
        await page.setUserAgent(userAgent);

        // Add headers to mimic real request
        await page.setExtraHTTPHeaders({
            'Accept-Language': 'en-US,en;q=0.9',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
            'Referer': 'https://www.google.com/',
            'Upgrade-Insecure-Requests': '1'
        });

        console.log(`Navigating to ${url}...`);
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });

        // Helper to get text content safely
        const getText = async (selector) => {
            try {
                return await page.$eval(selector, el => el.textContent.trim());
            } catch (e) {
                return null;
            }
        };

        // Helper to get attribute safely
        const getAttr = async (selector, attr) => {
            try {
                return await page.$eval(selector, (el, attribute) => el.getAttribute(attribute), attr);
            } catch (e) {
                return null;
            }
        };

        let title, priceText, image, platform;

        if (url.includes('amazon.in') || url.includes('amazon.com')) {
            platform = 'amazon';
            console.log('Detected platform: Amazon');

            // Scroll to trigger lazy loading
            await page.evaluate(() => window.scrollBy(0, 500));

            // Title Selectors
            const titleSelectors = [
                '#productTitle',
                '#title',
                'h1#title',
                '.product-title-word-break'
            ];

            for (const selector of titleSelectors) {
                title = await getText(selector);
                if (title) break;
            }

            // Price Selectors - Prioritize explicit price blocks
            const priceSelectors = [
                '.a-price-whole',
                '#corePriceDisplay_desktop_feature_div .a-price-whole',
                '#corePrice_desktop .a-price-whole',
                '.a-price .a-offscreen',
                '#priceblock_ourprice',
                '#priceblock_dealprice',
                '.a-text-price .a-offscreen',
                '#apex_desktop .a-price-whole'
            ];

            for (const selector of priceSelectors) {
                priceText = await getText(selector);
                if (priceText) {
                    console.log(`Found price using selector: ${selector} -> ${priceText}`);
                    break;
                }
            }

            // Image Selectors
            const imageSelectors = [
                '#landingImage',
                '#imgTagWrapperId img',
                '#main-image',
                '.a-dynamic-image'
            ];

            for (const selector of imageSelectors) {
                image = await getAttr(selector, 'src');
                if (!image) image = await getAttr(selector, 'data-old-hires');
                if (image) break;
            }

        } else if (url.includes('flipkart.com')) {
            platform = 'flipkart';
            console.log('Detected platform: Flipkart');

            // Title
            title = await getText('.B_NuCI'); // Clean title class
            if (!title) title = await getText('.VU-ZEz');
            if (!title) title = await getText('span.B_NuCI');
            if (!title) title = await getText('.yhB1nd span');
            if (!title) title = await getText('h1._6EBuvT ._35KyD6');
            if (!title) title = await getText('h1');

            // Price
            const priceSelectors = [
                '._30jeq3._16Jk6d', // Common Flipkart price class
                '.Nx9bqj',          // New class seen recently
                'div[data-testid="price"]',
                '._30jeq3',
                '.ceQ4Q1',
                '.C7fEHH div'      // Another variant
            ];

            for (const selector of priceSelectors) {
                priceText = await getText(selector);
                if (priceText) {
                    console.log(`Found price using selector: ${selector} -> ${priceText}`);
                    break;
                }
            }

            // Image
            image = await getAttr('._396cs4', 'src');
            if (!image) image = await getAttr('img.DByuf4', 'src');
            if (!image) image = await getAttr('img._2r_T1I', 'src');
        }

        // --- FALLBACK MECHANISM ---
        // If price is still missing, try Regex on the body text
        if (!priceText) {
            console.log('Standard selectors failed. Attempting regex fallback...');
            try {
                const bodyText = await page.evaluate(() => document.body.innerText);
                // Look for patterns like ₹ 1,234 or Rs. 1,234.00 near keywords like "price" or just isolated
                // This regex looks for symbol followed by numbers and optional commas
                const priceRegex = /[₹Rs]\.?\s?[\d,]+\.?\d*/g;
                const matches = bodyText.match(priceRegex);

                if (matches && matches.length > 0) {
                    // Start from top of matches, usually the first one or one of the first is the main price
                    // We can't be 100% sure, but it's better than N/A. 
                    // Let's filter for reasonable lengths to avoid random text
                    const validMatches = matches.filter(m => m.length < 20 && /\d/.test(m));
                    if (validMatches.length > 0) {
                        priceText = validMatches[0];
                        console.log(`Price found via regex: ${priceText}`);
                    }
                }
            } catch (regexError) {
                console.error("Regex fallback failed:", regexError);
            }
        }

        console.log(`Final Scraped Data: Title=${title?.substring(0, 30)}..., Price=${priceText}, Platform=${platform}`);

        await browser.close();

        if (!title || !priceText) {
            console.log('Failed to scrape essential data (Title or Price missing).');
            return null;
        }

        // Clean price string: Remove non-numeric chars except dot
        // Note: Amazon India often uses commas for thousands, no decimals for whole numbers, or .00
        // Flipkart uses commas.
        // We will remove everything except digits and dots.
        // Be careful with commas: "1,299" -> "1299". "1.299,00" (euro style?) -> typically India is 1,299.00
        let cleanPrice = priceText.replace(/[^\d.]/g, '');

        // Edge case: if there are multiple dots, it might be an issue, but usually scrape is simple.
        // If priceText was "₹1,299.00", cleanPrice is "1299.00" -> parseFloat -> 1299.

        const price = parseFloat(cleanPrice);

        return { title, price, image, platform };

    } catch (error) {
        console.error('Scraping Error:', error);
        if (browser) await browser.close();
        return null;
    }
};

module.exports = { scrapeProduct };
