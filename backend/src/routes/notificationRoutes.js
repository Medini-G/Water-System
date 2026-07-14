const express = require('express');
const router = express.Router();
const emailService = require('../services/emailService');

console.log('📱 Loading notification routes...');

// Test route
router.get('/test', (req, res) => {
    console.log('✓ Test route hit!');
    res.json({ message: 'Notification routes are working!' });
});

// Load auto-alert service
let autoAlertService;
try {
    autoAlertService = require('../services/autoAlertService');
    console.log('✓ Auto-alert service loaded');
} catch (error) {
    console.error('❌ Failed to load auto-alert service:', error.message);
    autoAlertService = null;
}

// Get auto-alert service status
router.get('/status', (req, res) => {
    try {
        console.log('📊 Status endpoint hit');
        if (!autoAlertService) {
            return res.status(503).json({ 
                error: 'Auto-alert service not available',
                isMonitoring: false,
                subscriberCount: 0,
                totalAlerts: 0
            });
        }
        const status = autoAlertService.getStatus();
        res.json(status);
    } catch (error) {
        console.error('Error getting status:', error);
        res.status(500).json({ error: 'Failed to get status', details: error.message });
    }
});

// Get alert history
router.get('/history', (req, res) => {
    try {
        if (!autoAlertService) {
            return res.json({ success: true, alerts: [], total: 0 });
        }
        const limit = parseInt(req.query.limit) || 50;
        const history = autoAlertService.getAlertHistory(limit);
        res.json({
            success: true,
            alerts: history,
            total: history.length
        });
    } catch (error) {
        console.error('Error getting history:', error);
        res.status(500).json({ error: 'Failed to get history', details: error.message });
    }
});

// Start monitoring
router.post('/start-monitoring', (req, res) => {
    try {
        console.log('▶️ Start monitoring endpoint hit');
        if (!autoAlertService) {
            return res.status(503).json({ error: 'Auto-alert service not available' });
        }
        autoAlertService.startMonitoring();
        res.json({
            success: true,
            message: 'Auto-alert monitoring started',
            status: autoAlertService.getStatus()
        });
    } catch (error) {
        console.error('Error starting monitoring:', error);
        res.status(500).json({ error: 'Failed to start monitoring', details: error.message });
    }
});

// Stop monitoring
router.post('/stop-monitoring', (req, res) => {
    try {
        console.log('⏸️ Stop monitoring endpoint hit');
        if (!autoAlertService) {
            return res.status(503).json({ error: 'Auto-alert service not available' });
        }
        autoAlertService.stopMonitoring();
        res.json({
            success: true,
            message: 'Auto-alert monitoring stopped',
            status: autoAlertService.getStatus()
        });
    } catch (error) {
        console.error('Error stopping monitoring:', error);
        res.status(500).json({ error: 'Failed to stop monitoring', details: error.message });
    }
});

// Get all notifications
router.get('/', (req, res) => {
    res.json({
        notifications: [
            {
                id: 1,
                type: 'leak',
                title: 'Leak Detected',
                message: 'Pipeline Zone B showing abnormal flow',
                timestamp: new Date(Date.now() - 600000).toISOString(),
                read: false
            },
            {
                id: 2,
                type: 'usage',
                title: 'High Usage Alert',
                message: 'Household #204 exceeding normal consumption',
                timestamp: new Date(Date.now() - 3600000).toISOString(),
                read: false
            }
        ]
    });
});

// Simulate SMS sending
router.post('/test-sms', (req, res) => {
    console.log('📱 TEST-SMS route hit!');
    const { phoneNumber, message } = req.body;
    
    if (!phoneNumber) {
        return res.status(400).json({ error: 'Phone number is required' });
    }
    
    console.log('\n📱 TEST SMS NOTIFICATION');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📞 To: ${phoneNumber}`);
    console.log(`💬 Message: ${message}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    res.json({ 
        success: true, 
        message: 'Test SMS sent successfully',
        phoneNumber: phoneNumber,
        timestamp: new Date().toISOString()
    });
});

// Send test email
router.post('/test-email', async (req, res) => {
    console.log('📧 TEST-EMAIL route hit!');
    const { email, message } = req.body;
    
    if (!email) {
        return res.status(400).json({ error: 'Email address is required' });
    }
    
    try {
        const result = await emailService.sendTestEmail(email, message);
        
        if (result.success) {
            res.json({ 
                success: true, 
                message: 'Test email sent successfully',
                email: email,
                messageId: result.messageId,
                timestamp: new Date().toISOString()
            });
        } else {
            res.status(500).json({ 
                success: false, 
                error: result.error 
            });
        }
    } catch (error) {
        console.error('Error sending test email:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Simulate leak notification
router.post('/leak', (req, res) => {
    const leakData = req.body;
    
    console.log('\n🚨 LEAK ALERT NOTIFICATION 🚨');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📍 Location: ${leakData.location}`);
    console.log(`⚠️  Severity: ${leakData.severity}`);
    console.log(`💧 Flow Rate: ${leakData.flowRate} gal/min`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    res.json({ 
        success: true, 
        message: 'Notifications sent successfully',
        channels: ['sms', 'email', 'dashboard'],
        timestamp: new Date().toISOString()
    });
});

console.log('✓ Notification routes loaded successfully');

module.exports = router;
