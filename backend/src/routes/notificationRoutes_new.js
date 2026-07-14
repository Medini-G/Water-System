const express = require('express');
const router = express.Router();

console.log('📱 Loading NEW notification routes...');

// Simple test route
router.get('/test', (req, res) => {
    console.log('Test route hit!');
    res.json({ message: 'Test route works!' });
});

// Get status
router.get('/status', (req, res) => {
    console.log('Status route hit!');
    res.json({ 
        isMonitoring: true,
        message: 'Status endpoint works!'
    });
});

console.log('✓ NEW Notification routes loaded');

module.exports = router;
