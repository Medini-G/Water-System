const nodemailer = require('nodemailer');

class EmailService {
    constructor() {
        // Create transporter with Gmail SMTP
        this.transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER || 'your_email@gmail.com',
                pass: process.env.EMAIL_PASSWORD || 'your_app_password'
            }
        });

        // Default recipient email
        this.defaultRecipient = process.env.ALERT_EMAIL || '2332J32@kgcas.com';
    }

    // Send water leak alert email
    async sendLeakAlert(alertData) {
        const mailOptions = {
            from: process.env.EMAIL_USER || 'your_email@gmail.com',
            to: alertData.recipient || this.defaultRecipient,
            subject: '🚨 URGENT: Water Leak Alert',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px 10px 0 0;">
                        <h1 style="color: white; margin: 0;">🚨 Water Leak Detected</h1>
                    </div>
                    <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
                        <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #dc3545;">
                            <h2 style="color: #dc3545; margin-top: 0;">Alert Details</h2>
                            <p><strong>Location:</strong> ${alertData.location}</p>
                            <p><strong>Flow Rate:</strong> ${alertData.flowRate} gal/min (Abnormal)</p>
                            <p><strong>Severity:</strong> <span style="color: #dc3545; font-weight: bold;">${alertData.severity}</span></p>
                            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
                        </div>
                        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107;">
                            <p style="margin: 0; color: #856404;">
                                <strong>⚠️ Action Required:</strong> Please check immediately to prevent water wastage and infrastructure damage.
                            </p>
                        </div>
                    </div>
                </div>
            `
        };

        try {
            const info = await this.transporter.sendMail(mailOptions);
            console.log('✅ Leak Alert Email sent successfully:', info.messageId);
            return { success: true, messageId: info.messageId };
        } catch (error) {
            console.error('❌ Error sending leak alert email:', error.message);
            return { success: false, error: error.message };
        }
    }

    // Send high usage alert email
    async sendHighUsageAlert(alertData) {
        const mailOptions = {
            from: process.env.EMAIL_USER || 'your_email@gmail.com',
            to: alertData.recipient || this.defaultRecipient,
            subject: '⚠️ High Water Usage Alert',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 20px; border-radius: 10px 10px 0 0;">
                        <h1 style="color: white; margin: 0;">⚠️ High Water Usage Detected</h1>
                    </div>
                    <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
                        <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #ff6b6b;">
                            <h2 style="color: #ff6b6b; margin-top: 0;">Usage Details</h2>
                            <p><strong>Location:</strong> ${alertData.location}</p>
                            <p><strong>Water Usage:</strong> ${alertData.usage} gallons</p>
                            <p><strong>Threshold:</strong> ${alertData.threshold} gallons</p>
                            <p><strong>Excess:</strong> <span style="color: #ff6b6b; font-weight: bold;">${alertData.usage - alertData.threshold} gallons over limit</span></p>
                            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
                        </div>
                        <div style="background: #d1ecf1; padding: 15px; border-radius: 8px; border-left: 4px solid #17a2b8;">
                            <p style="margin: 0; color: #0c5460;">
                                <strong>💡 Recommendation:</strong> Please check for potential leaks or unusual water consumption patterns.
                            </p>
                        </div>
                    </div>
                </div>
            `
        };

        try {
            const info = await this.transporter.sendMail(mailOptions);
            console.log('✅ High Usage Alert Email sent successfully:', info.messageId);
            return { success: true, messageId: info.messageId };
        } catch (error) {
            console.error('❌ Error sending high usage alert email:', error.message);
            return { success: false, error: error.message };
        }
    }

    // Send test email
    async sendTestEmail(recipient, customMessage) {
        const mailOptions = {
            from: process.env.EMAIL_USER || 'your_email@gmail.com',
            to: recipient || this.defaultRecipient,
            subject: '🧪 Test Email - AquaSense Water Monitoring',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px 10px 0 0;">
                        <h1 style="color: white; margin: 0;">🧪 Test Email</h1>
                    </div>
                    <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
                        <div style="background: white; padding: 20px; border-radius: 8px;">
                            <p>${customMessage || 'This is a test email from AquaSense Water Monitoring System.'}</p>
                            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
                            <p style="color: #28a745; font-weight: bold;">✅ Email notification system is working correctly!</p>
                        </div>
                    </div>
                </div>
            `
        };

        try {
            const info = await this.transporter.sendMail(mailOptions);
            console.log('✅ Test Email sent successfully:', info.messageId);
            return { success: true, messageId: info.messageId };
        } catch (error) {
            console.error('❌ Error sending test email:', error.message);
            return { success: false, error: error.message };
        }
    }
}

module.exports = new EmailService();
