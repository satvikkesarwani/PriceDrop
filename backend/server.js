const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const trackerRoutes = require('./routes/tracker');
const cronService = require('./services/cronService');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());

const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));
app.use('/api', trackerRoutes);
app.use('/api/user', require('./routes/user'));

// Serve Frontend in Production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../frontend/dist')));

    // Catch-all to serve index.html for SPA
    app.use((req, res, next) => {
        // Only serve index.html for non-API routes
        if (!req.path.startsWith('/api')) {
            return res.sendFile(path.join(__dirname, '../frontend/dist', 'index.html'));
        }
        next();
    });
}

// Start Cron Job
cronService.startTracking();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
