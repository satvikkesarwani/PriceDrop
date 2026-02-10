const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const cleanupIndexes = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const Product = require('../models/Product');

        console.log('Fetching indexes for products collection...');
        const indexes = await Product.collection.indexes();
        console.log('Current indexes:', indexes);

        // Check for the old unique 'url' index
        // The index name is usually 'url_1'
        try {
            await Product.collection.dropIndex('url_1');
            console.log('Successfully dropped old "url_1" index');
        } catch (e) {
            console.log('Notice: Could not drop "url_1" index (it might not exist or has a different name)');
        }

        // Re-sync indexes from model
        await Product.syncIndexes();
        console.log('Re-synced indexes from model');

        const newIndexes = await Product.collection.indexes();
        console.log('Updated indexes:', newIndexes);

        process.exit(0);
    } catch (error) {
        console.error('Cleanup error:', error);
        process.exit(1);
    }
};

cleanupIndexes();
