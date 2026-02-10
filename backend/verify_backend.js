const scraper = require('./services/scraper');
const emailService = require('./services/emailService');
const dotenv = require('dotenv');

dotenv.config();

const runVerification = async () => {
    console.log('--- Starting Backend Verification ---');

    // 1. Test Scraper
    console.log('\nTesting Scraper...');
    const testUrl = 'https://www.amazon.in/dp/B0CHX1W1XY'; // iPhone 15 or similar valid URL
    // Note: Amazon URLs might need to be fresh or specific. 
    // If this fails, we might need a different product.
    // Try a book URL which is usually more stable:
    const bookUrl = 'https://www.amazon.in/Psychology-Money-Morgan-Housel/dp/9390166268';

    try {
        console.log(`Scraping URL: ${bookUrl}`);
        const data = await scraper.scrapeProduct(bookUrl);
        if (data) {
            console.log('✅ Scraper Success:');
            console.log(JSON.stringify(data, null, 2));
        } else {
            console.error('❌ Scraper Failed: Returned null');
        }
    } catch (error) {
        console.error('❌ Scraper Error:', error);
    }

    // 2. Test Email (Mock Send)
    console.log('\nTesting Email Service (Mock)...');
    // We won't actually send email to avoid spam/config issues unless env is set, 
    // but we can check if the function handles it.
    if (!process.env.EMAIL_USER) {
        console.log('⚠️  Email credentials not set in .env. Skipping real email send.');
    } else {
        try {
            const product = {
                title: 'Test Product',
                currentPrice: 500,
                targetPrice: 400,
                email: 'test@example.com',
                url: 'http://example.com',
                image: 'http://example.com/image.jpg'
            };
            const result = await emailService.sendPriceDropAlert(product, 350);
            if (result) {
                console.log('✅ Email Service returned success');
            } else {
                console.log('❌ Email Service returned failure');
            }
        } catch (error) {
            console.error('❌ Email Service Error:', error);
        }
    }

    console.log('\n--- Verification Complete ---');
};

runVerification();
