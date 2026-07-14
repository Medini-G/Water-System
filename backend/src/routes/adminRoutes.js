const express = require('express');
const router = express.Router();

// Mock admin route
router.get('/', (req, res) => {
    res.json({ message: 'Admin routes are working' });
});

module.exports = router;
