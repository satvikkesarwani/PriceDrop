const scraper = require('./services/scraper');

const testScraper = async () => {
    // Flipkart example
    const flipkartUrl = 'https://www.flipkart.com/apple-iphone-15-black-128-gb/p/itm6ac648551528a';
    console.log(`Testing Flipkart: ${flipkartUrl}`);
    const flipkartData = await scraper.scrapeProduct(flipkartUrl);
    console.log('Flipkart Result:', flipkartData);

    // Amazon example
    const amazonUrl = 'https://www.amazon.in/dp/B0CHX1W1XY';
    console.log(`Testing Amazon: ${amazonUrl}`);
    const amazonData = await scraper.scrapeProduct(amazonUrl);
    console.log('Amazon Result:', amazonData);
};

testScraper();
