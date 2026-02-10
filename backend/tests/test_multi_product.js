const mongoose = require('mongoose');
const dbService = require('../services/dbService');
const Product = require('../models/Product');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const runTest = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Cleanup
        await Product.deleteMany({});
        console.log('Cleaned up test data');

        const user1 = 'user1@example.com';
        const user2 = 'user2@example.com';
        const urlA = 'https://www.amazon.in/dp/A';
        const urlB = 'https://www.amazon.in/dp/B';

        // 1. User 1 tracks product A
        await dbService.createOrUpdateProduct({
            url: urlA,
            email: user1,
            title: 'Product A',
            currentPrice: 1000,
            targetPrice: 800,
            platform: 'amazon'
        });

        // 2. User 1 tracks product B
        await dbService.createOrUpdateProduct({
            url: urlB,
            email: user1,
            title: 'Product B',
            currentPrice: 2000,
            targetPrice: 1500,
            platform: 'amazon'
        });

        // 3. User 2 tracks product A (independent)
        await dbService.createOrUpdateProduct({
            url: urlA,
            email: user2,
            title: 'Product A (User 2)',
            currentPrice: 1000,
            targetPrice: 900,
            platform: 'amazon'
        });

        // Verify counts
        const user1Products = await dbService.getProductsByEmail(user1);
        const user2Products = await dbService.getProductsByEmail(user2);

        console.log(`User 1 products count: ${user1Products.length} (Expected: 2)`);
        console.log(`User 2 products count: ${user2Products.length} (Expected: 1)`);

        if (user1Products.length === 2 && user2Products.length === 1) {
            console.log('✅ MULTI-PRODUCT TRACKING TEST PASSED');
        } else {
            console.error('❌ MULTI-PRODUCT TRACKING TEST FAILED');
        }

        process.exit(0);
    } catch (error) {
        console.error('Test error:', error);
        process.exit(1);
    }
};

runTest();
