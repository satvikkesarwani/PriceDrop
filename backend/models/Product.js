const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true
    },
    platform: {
        type: String,
        enum: ['amazon', 'flipkart'],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    currentPrice: {
        type: Number,
        required: true
    },
    targetPrice: {
        type: Number,
        required: true
    },
    image: String,
    email: {
        type: String,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    lastChecked: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

productSchema.index({ url: 1, email: 1 }, { unique: true });

module.exports = mongoose.model('Product', productSchema);
