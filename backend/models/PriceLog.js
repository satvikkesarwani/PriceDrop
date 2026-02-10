const mongoose = require('mongoose');

const priceLogSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    checkedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('PriceLog', priceLogSchema);
