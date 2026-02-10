const Product = require('../models/Product');
const PriceLog = require('../models/PriceLog');
const User = require('../models/User');

const getProductByUrl = async (url) => {
    try {
        return await Product.findOne({ url });
    } catch (error) {
        console.error('Error finding product:', error);
        return null;
    }
};

const createUser = async (userData) => {
    try {
        const user = new User({ ...userData, email: userData.email.toLowerCase().trim() });
        return await user.save();
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};

const getUserByEmail = async (email) => {
    try {
        const normalizedEmail = email.toLowerCase().trim();
        return await User.findOne({ email: normalizedEmail });
    } catch (error) {
        console.error('Error finding user:', error);
        return null;
    }
};



const createOrUpdateProduct = async (productData) => {
    try {
        const { url, email, ...rest } = productData;
        return await Product.findOneAndUpdate(
            { url, email },
            { $set: rest },
            { new: true, upsert: true }
        );
    } catch (error) {
        console.error('Error creating/updating product:', error);
        return null;
    }
};

const updateProductStatus = async (productId, isActive) => {
    try {
        return await Product.findByIdAndUpdate(
            productId,
            { isActive },
            { new: true }
        );
    } catch (error) {
        console.error('Error updating product status:', error);
        return null;
    }
};

const logPrice = async (productId, price) => {
    try {
        const log = new PriceLog({
            product: productId,
            price
        });
        await log.save();
        return log;
    } catch (error) {
        console.error('Error logging price:', error);
        return null;
    }
};

const getAllActiveProducts = async () => {
    try {
        return await Product.find({ isActive: true });
    } catch (error) {
        console.error('Error fetching active products:', error);
        return [];
    }
};

const getProductsByEmail = async (email) => {
    try {
        return await Product.find({ email }).sort({ updatedAt: -1 });
    } catch (error) {
        console.error('Error fetching products by email:', error);
        return [];
    }
};

const deleteProductById = async (productId) => {
    try {
        await Product.findByIdAndDelete(productId);
        await PriceLog.deleteMany({ product: productId });
        return true;
    } catch (error) {
        console.error('Error deleting product:', error);
        return false;
    }
};

const getPriceHistory = async (productId) => {
    try {
        return await PriceLog.find({ product: productId }).sort({ checkedAt: 1 });
    } catch (error) {
        console.error('Error fetching price history:', error);
        return [];
    }
};

const clearAllData = async () => {
    try {
        await Product.deleteMany({});
        await PriceLog.deleteMany({});
        return true;
    } catch (error) {
        console.error('Error clearing data:', error);
        return false;
    }
};

module.exports = {
    getProductByUrl,
    createOrUpdateProduct,
    updateProductStatus,
    logPrice,
    getAllActiveProducts,
    getProductsByEmail,
    deleteProductById,
    getPriceHistory,
    clearAllData,
    createUser,
    getUserByEmail
};
