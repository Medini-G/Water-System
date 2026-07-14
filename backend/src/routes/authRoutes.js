const express = require('express');
const { auth, db } = require('../config/firebaseAdmin');
const router = express.Router();

// Synchronize user from frontend registration to backend/Firestore
router.post('/sync-user', async (req, res) => {
    try {
        const { uid, email, role } = req.body;
        if (!uid || !email) {
            return res.status(400).json({ error: 'Missing uid or email' });
        }

        const userRef = db.collection('users').doc(uid);
        const userDoc = await userRef.get();

        if (!userDoc.exists) {
            await userRef.set({
                email,
                role: role || 'user',
                createdAt: new Date().toISOString()
            });
        }

        res.status(200).json({ message: 'User synchronized successfully' });
    } catch (error) {
        console.error('Error syncing user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
