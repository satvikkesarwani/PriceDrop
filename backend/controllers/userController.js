const dbService = require('../services/dbService');

const loginUser = async (req, res) => {
    const { name, email } = req.body;
    console.log(`Login attempt for: ${email} (${name})`);

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();

    try {
        const existingUser = await dbService.getUserByEmail(normalizedEmail);

        if (existingUser) {
            console.log(`User found: ${normalizedEmail}`);
            return res.status(200).json({
                message: 'Logged in successfully',
                user: existingUser
            });
        }

        console.log(`Creating new user: ${normalizedEmail}`);
        const newUser = await dbService.createUser({ name, email: normalizedEmail });
        res.status(201).json({
            message: 'User created successfully',
            user: newUser
        });

    } catch (error) {
        console.error('CRITICAL Login Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

module.exports = {
    loginUser
};
