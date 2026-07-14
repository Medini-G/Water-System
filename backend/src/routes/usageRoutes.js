const express = require('express');
const router = express.Router();

// Mock usage route
router.get('/', (req, res) => {
    res.json({ message: 'Usage routes are working' });
});

module.exports = router;
