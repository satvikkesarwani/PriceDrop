const dbService = require('../services/dbService');
const scraper = require('../services/scraper');
const emailService = require('../services/emailService');

const trackProduct = async (req, res) => {
    const { url, targetPrice, email } = req.body;

    if (!url || !targetPrice || !email) {
        return res.status(400).json({ error: 'URL, target price, and email are required.' });
    }

    if (!url.includes('amazon') && !url.includes('flipkart')) {
        return res.status(400).json({ error: 'Only Amazon and Flipkart URLs are supported.' });
    }

    try {
        const scrapedData = await scraper.scrapeProduct(url);

        if (!scrapedData) {
            return res.status(404).json({ error: 'Failed to scrape product. Please check the URL.' });
        }

        const productData = {
            url,
            targetPrice: parseFloat(targetPrice),
            email,
            title: scrapedData.title,
            image: scrapedData.image,
            platform: scrapedData.platform,
            currentPrice: scrapedData.price,
            isActive: true,
            lastChecked: new Date()
        };

        // Save product to DB
        const savedProduct = await dbService.createOrUpdateProduct(productData);

        if (savedProduct) {
            // Log initial price
            await dbService.logPrice(savedProduct._id, scrapedData.price);

            // Check if price is already below target (instant alert)
            console.log(`Checking initial price condition: ${scrapedData.price} <= ${targetPrice}`);
            if (scrapedData.price <= targetPrice) {
                console.log("Initial price is lower than target! Attempting to send email...");
                const emailSent = await emailService.sendPriceDropAlert(savedProduct, scrapedData.price);
                console.log(`Email sent status: ${emailSent}`);
                if (emailSent) {
                    await dbService.updateProductStatus(savedProduct._id, false);
                }
            }

            res.status(200).json(savedProduct);

        } else {
            res.status(500).json({ error: 'Failed to save product.' });
        }

    } catch (error) {
        console.error('Track error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getProductPreview = async (req, res) => {
    console.log('Received preview request:', req.body);
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: 'URL is required.' });
    }

    if (!url.includes('amazon') && !url.includes('flipkart')) {
        return res.status(400).json({ error: 'Only Amazon and Flipkart URLs are supported.' });
    }

    try {
        const scrapedData = await scraper.scrapeProduct(url);

        if (!scrapedData) {
            return res.status(404).json({ error: 'Failed to scrape product. Please check the URL.' });
        }

        res.status(200).json(scrapedData);
    } catch (error) {
        console.error('Preview error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getStatus = async (req, res) => {
    const { email } = req.query;

    if (!email) {
        return res.status(400).json({ error: 'Email is required to fetch status.' });
    }

    try {
        const products = await dbService.getProductsByEmail(email);

        // Enhance with price history for each product
        const productsWithHistory = await Promise.all(products.map(async (p) => {
            const history = await dbService.getPriceHistory(p._id);
            return { product: p, history };
        }));

        res.status(200).json({ products: productsWithHistory });
    } catch (error) {
        console.error('Fetch status error:', error);
        res.status(500).json({ error: 'Failed to fetch status' });
    }
};

const checkNow = async (req, res) => {
    const { productId } = req.body;

    if (!productId) {
        return res.status(400).json({ error: 'Product ID is required.' });
    }

    try {
        // Find product to get its URL and target price
        // Note: dbService doesn't have getProductById, let's use PriceLog product ref logic or add it
        // but wait, dbService.getAllActiveProducts exists, but we need one.
        // I'll assume dbService.getProductById should exist or use Product directly for now
        const Product = require('../models/Product');
        const product = await Product.findById(productId);

        if (!product || !product.url) {
            return res.status(404).json({ error: 'Product not found.' });
        }

        const scrapedData = await scraper.scrapeProduct(product.url);

        if (!scrapedData) {
            return res.status(500).json({ error: 'Failed to get current price.' });
        }

        const currentPrice = scrapedData.price;

        // Update product in DB
        const updatedProduct = await dbService.createOrUpdateProduct({
            url: product.url,
            email: product.email,
            currentPrice,
            lastChecked: new Date()
        });

        await dbService.logPrice(updatedProduct._id, currentPrice);

        let alertTriggered = false;

        if (currentPrice <= product.targetPrice && product.isActive) {
            const emailSent = await emailService.sendPriceDropAlert(updatedProduct, currentPrice);
            if (emailSent) {
                await dbService.updateProductStatus(updatedProduct._id, false);
                alertTriggered = true;
            }
        }

        res.status(200).json({
            alert: alertTriggered,
            currentPrice,
            message: alertTriggered ? "Price dropped! Email alert sent." : "Price checked. No alert necessary."
        });

    } catch (error) {
        console.error('Check now error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const stopTracking = async (req, res) => {
    const { productId } = req.body;

    if (!productId) {
        return res.status(400).json({ error: 'Product ID is required.' });
    }

    try {
        const success = await dbService.deleteProductById(productId);
        if (success) {
            res.status(200).json({ message: 'Tracking stopped and product deleted.' });
        } else {
            res.status(500).json({ error: 'Failed to stop tracking.' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    trackProduct,
    getProductPreview,
    getStatus,
    checkNow,
    stopTracking
};
