const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');
const PRODUCT_FILE = path.join(DATA_DIR, 'product.json');
const PRICE_LOG_FILE = path.join(DATA_DIR, 'price_log.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

// Initialize files if they don't exist
if (!fs.existsSync(PRODUCT_FILE)) {
    fs.writeFileSync(PRODUCT_FILE, '{}');
}
if (!fs.existsSync(PRICE_LOG_FILE)) {
    fs.writeFileSync(PRICE_LOG_FILE, '[]');
}

const readProduct = () => {
    try {
        const data = fs.readFileSync(PRODUCT_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading product file:', error);
        return {};
    }
};

const writeProduct = (data) => {
    try {
        fs.writeFileSync(PRODUCT_FILE, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Error writing product file:', error);
        return false;
    }
};

const readPriceLog = () => {
    try {
        const data = fs.readFileSync(PRICE_LOG_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading price log:', error);
        return [];
    }
};

const appendPriceLog = (priceEntry) => {
    try {
        const logs = readPriceLog();
        logs.push(priceEntry);
        fs.writeFileSync(PRICE_LOG_FILE, JSON.stringify(logs, null, 2));
        return true;
    } catch (error) {
        console.error('Error appending price log:', error);
        return false;
    }
};

const clearAll = () => {
    try {
        fs.writeFileSync(PRODUCT_FILE, '{}');
        fs.writeFileSync(PRICE_LOG_FILE, '[]');
        return true;
    } catch (error) {
        console.error('Error clearing data:', error);
        return false;
    }
};

module.exports = {
    readProduct,
    writeProduct,
    readPriceLog,
    appendPriceLog,
    clearAll
};
