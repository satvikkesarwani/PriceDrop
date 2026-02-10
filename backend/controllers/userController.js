const dbService = require('../services/dbService');

const loginUser = async (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    try {
        const existingUser = await dbService.getUserByEmail(email);

        if (existingUser) {
            // User exists, return their info
            return res.status(200).json({
                message: 'Logged in successfully',
                user: existingUser
            });
        }

        // Create new user
        const newUser = await dbService.createUser({ name, email });
        res.status(201).json({
            message: 'User created successfully',
            user: newUser
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

module.exports = {
    loginUser
};
