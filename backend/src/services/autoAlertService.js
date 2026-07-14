/**
 * Auto Alert Service
 * Handles automated leak detection, usage monitoring, and scheduled notifications
 */

const emailService = require('./emailService');

class AutoAlertService {
    constructor() {
        this.subscribers = [];
        this.alertHistory = [];
        this.isMonitoring = false;
        this.monitoringInterval = null;
        this.usageThresholds = {
            normal: 150,
            warning: 200,
            critical: 300
        };
        
        console.log('🤖 Auto Alert Service initialized');
    }

    // Start monitoring system
    startMonitoring() {
        if (this.isMonitoring) {
            console.log('⚠️  Monitoring already active');
            return;
        }

        this.isMonitoring = true;
        console.log('🚀 Starting auto-alert monitoring...');
        
        // Monitor every 10 seconds for demo purposes (in production: every 5 minutes)
        this.monitoringInterval = setInterval(() => {
            this.checkForAnomalies();
        }, 10000);

        console.log('✓ Auto-alert monitoring started (checking every 10 seconds)');
    }

    // Stop monitoring
    stopMonitoring() {
        if (this.monitoringInterval) {
            clearInterval(this.monitoringInterval);
            this.monitoringInterval = null;
        }
        this.isMonitoring = false;
        console.log('⏸️  Auto-alert monitoring stopped');
    }

    // Check for anomalies (AI simulation)
    checkForAnomalies() {
        console.log('🔍 Checking for anomalies...');
        
        // Simulate random leak detection (10% chance)
        if (Math.random() < 0.1) {
            this.detectLeak();
        }

        // Simulate high usage detection (15% chance)
        if (Math.random() < 0.15) {
            this.detectHighUsage();
        }
    }

    // Detect and alert leak
    detectLeak() {
        const zones = ['Zone A', 'Zone B', 'Zone C', 'Zone D', 'Pipeline Sector 5'];
        const severities = ['high', 'medium', 'low'];
        
        const leak = {
            id: Date.now(),
            type: 'leak',
            location: zones[Math.floor(Math.random() * zones.length)],
            severity: severities[Math.floor(Math.random() * severities.length)],
            flowRate: (Math.random() * 8 + 1).toFixed(1),
            detected: new Date().toISOString(),
            status: 'active'
        };

        console.log('\n🚨 AUTO-ALERT: LEAK DETECTED 🚨');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`📍 Location: ${leak.location}`);
        console.log(`⚠️  Severity: ${leak.severity.toUpperCase()}`);
        console.log(`💧 Flow Rate: ${leak.flowRate} gal/min`);
        console.log(`🕐 Time: ${new Date(leak.detected).toLocaleString()}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        this.sendAlert(leak);
        this.alertHistory.push(leak);
    }

    // Detect high usage
    detectHighUsage() {
        const households = ['Household #101', 'Household #204', 'Household #315', 'Building A-12'];
        const usage = Math.floor(Math.random() * 200 + 200); // 200-400 gallons
        
        const alert = {
            id: Date.now(),
            type: 'high_usage',
            location: households[Math.floor(Math.random() * households.length)],
            usage: usage,
            threshold: this.usageThresholds.warning,
            detected: new Date().toISOString(),
            status: 'active'
        };

        console.log('\n⚠️  AUTO-ALERT: HIGH WATER USAGE ⚠️');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`📍 Location: ${alert.location}`);
        console.log(`💧 Usage: ${alert.usage} gallons`);
        console.log(`📊 Threshold: ${alert.threshold} gallons`);
        console.log(`🕐 Time: ${new Date(alert.detected).toLocaleString()}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        this.sendAlert(alert);
        this.alertHistory.push(alert);
    }

    // Send alert through multiple channels
    sendAlert(alert) {
        // Simulate SMS notification
        this.sendSMS(alert);
        
        // Simulate Email notification
        this.sendEmail(alert);
        
        // Notify all subscribers (WebSocket/SSE in production)
        this.notifySubscribers(alert);
    }

    // Simulate SMS sending
    sendSMS(alert) {
        const message = alert.type === 'leak' 
            ? `🚨 LEAK ALERT: ${alert.location} - Flow: ${alert.flowRate} gal/min. Severity: ${alert.severity}. Immediate action required!`
            : `⚠️ HIGH USAGE: ${alert.location} used ${alert.usage} gallons (threshold: ${alert.threshold}). Please check for leaks.`;

        console.log('📱 SMS SENT');
        console.log(`   To: +1-XXX-XXX-XXXX (All registered users)`);
        console.log(`   Message: "${message}"`);
    }

    // Simulate Email sending
    async sendEmail(alert) {
        const subject = alert.type === 'leak'
            ? `🚨 URGENT: Water Leak Detected - ${alert.location}`
            : `⚠️ High Water Usage Alert - ${alert.location}`;

        console.log('📧 EMAIL NOTIFICATION');
        console.log(`   To: ${process.env.ALERT_EMAIL || '2332J32@kgcas.com'}`);
        console.log(`   Subject: "${subject}"`);
        
        // Send real email using nodemailer
        try {
            let result;
            if (alert.type === 'leak') {
                result = await emailService.sendLeakAlert({
                    location: alert.location,
                    flowRate: alert.flowRate,
                    severity: alert.severity
                });
            } else {
                result = await emailService.sendHighUsageAlert({
                    location: alert.location,
                    usage: alert.usage,
                    threshold: alert.threshold
                });
            }
            
            if (result.success) {
                console.log(`   Status: ✅ Delivered (ID: ${result.messageId})`);
            } else {
                console.log(`   Status: ❌ Failed - ${result.error}`);
            }
        } catch (error) {
            console.log(`   Status: ❌ Error - ${error.message}`);
        }
    }

    // Notify subscribers (for real-time dashboard updates)
    notifySubscribers(alert) {
        console.log(`🔔 Dashboard notification sent to ${this.subscribers.length} active users`);
        
        // In production, use WebSocket or Server-Sent Events
        this.subscribers.forEach(subscriber => {
            if (subscriber.callback) {
                subscriber.callback(alert);
            }
        });
    }

    // Subscribe to alerts
    subscribe(userId, callback) {
        this.subscribers.push({ userId, callback, subscribedAt: new Date() });
        console.log(`✓ User ${userId} subscribed to auto-alerts`);
    }

    // Unsubscribe from alerts
    unsubscribe(userId) {
        this.subscribers = this.subscribers.filter(sub => sub.userId !== userId);
        console.log(`✓ User ${userId} unsubscribed from auto-alerts`);
    }

    // Get alert history
    getAlertHistory(limit = 50) {
        return this.alertHistory.slice(-limit).reverse();
    }

    // Get monitoring status
    getStatus() {
        return {
            isMonitoring: this.isMonitoring,
            subscriberCount: this.subscribers.length,
            totalAlerts: this.alertHistory.length,
            uptime: this.isMonitoring ? 'Active' : 'Inactive',
            lastCheck: new Date().toISOString()
        };
    }

    // Send scheduled water supply notification
    sendScheduleNotification(scheduleData) {
        console.log('\n📅 SCHEDULED NOTIFICATION: WATER SUPPLY');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`📍 Zone: ${scheduleData.zone || 'All Zones'}`);
        console.log(`🕐 Time: ${scheduleData.time || '6:00 AM - 8:00 PM'}`);
        console.log(`📆 Date: ${scheduleData.date || 'Tomorrow'}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        const message = `💧 Water Supply Schedule: ${scheduleData.zone || 'Your area'} will have water supply ${scheduleData.date || 'tomorrow'} from ${scheduleData.time || '6:00 AM to 8:00 PM'}. Plan accordingly.`;
        
        console.log('📱 SMS SENT to all users in zone');
        console.log(`   Message: "${message}"`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        return {
            success: true,
            message: 'Schedule notification sent',
            recipients: 1247,
            timestamp: new Date().toISOString()
        };
    }
}

// Create singleton instance
const autoAlertService = new AutoAlertService();

// Auto-start monitoring when service loads
autoAlertService.startMonitoring();

module.exports = autoAlertService;
