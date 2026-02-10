const dotenv = require('dotenv');
const result = dotenv.config();

if (result.error) {
    console.log('Error loading .env:', result.error);
}

console.log('Parsed env:', result.parsed);
console.log('EMAIL_PASS value:', process.env.EMAIL_PASS);
console.log('EMAIL_PASS length:', process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 'undefined');
console.log('EMAIL_PASS JSON:', JSON.stringify(process.env.EMAIL_PASS));
