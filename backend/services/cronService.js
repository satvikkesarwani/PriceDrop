const cron = require('node-cron');
const dbService = require('./dbService');
const scraper = require('./scraper');
const emailService = require('./emailService');

const startTracking = () => {
    // Schedule task to run every 6 hours
    cron.schedule('0 */6 * * *', async () => {
        console.log('Running scheduled price check...');
        const products = await dbService.getAllActiveProducts();

        if (products.length === 0) {
            console.log('No active products to track.');
            return;
        }

        for (const product of products) {
            try {
                const scrapedData = await scraper.scrapeProduct(product.url);

                if (scrapedData) {
                    const currentPrice = scrapedData.price;

                    // Update product details
                    await dbService.createOrUpdateProduct({
                        url: product.url,
                        currentPrice: currentPrice,
                        title: scrapedData.title,
                        image: scrapedData.image,
                        lastChecked: new Date()
                    });

                    await dbService.logPrice(product._id, currentPrice);

                    if (currentPrice <= product.targetPrice) {
                        console.log(`Price drop detected for ${product.title}! Current: ${currentPrice}, Target: ${product.targetPrice}`);
                        const emailSent = await emailService.sendPriceDropAlert(product, currentPrice);
                        if (emailSent) {
                            await dbService.updateProductStatus(product._id, false);
                            console.log('Tracking stopped after alert.');
                        }
                    }

                } else {
                    console.log(`Failed to scrape product: ${product.title}`);
                }

            } catch (error) {
                console.error(`Error checking product ${product.title}:`, error);
            }
        }
    });

    console.log('Cron job scheduled: checks every 6 hours.');
};

module.exports = { startTracking };
