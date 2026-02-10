const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const testLoginFix = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const dbService = require('../services/dbService');
        const User = require('../models/User');

        const testEmail = "TestUSER@Example.com";
        const normalizedEmail = testEmail.toLowerCase().trim();

        // 1. Cleanup
        await User.deleteOne({ email: normalizedEmail });
        console.log("Cleaned up test user");

        // 2. Create user via service with casing
        await dbService.createUser({ name: "Test User", email: testEmail });
        console.log("Created user with mixed casing");

        // 3. Try to find user with secondary casing
        const foundUser = await dbService.getUserByEmail("testuser@example.com");
        if (foundUser) {
            console.log("✅ SUCCESS: User found with secondary casing!");
        } else {
            console.log("❌ FAILURE: User NOT found with secondary casing.");
        }

        process.exit(0);
    } catch (err) {
        console.error("Test Error:", err);
        process.exit(1);
    }
};

testLoginFix();
