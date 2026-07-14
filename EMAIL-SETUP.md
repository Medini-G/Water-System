# Email Notification Setup Guide

## Overview
The system now supports real email notifications using **Nodemailer** with Gmail SMTP.

## Features
- ✅ Automated leak detection emails
- ✅ High water usage alert emails
- ✅ Test email functionality
- ✅ Beautiful HTML email templates
- ✅ Real-time email delivery

## Setup Instructions

### 1. Install Dependencies
Already installed: `nodemailer`

### 2. Configure Gmail App Password

#### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security**
3. Enable **2-Step Verification**

#### Step 2: Generate App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select **Mail** and **Other (Custom name)**
3. Enter "AquaSense Water Monitoring"
4. Click **Generate**
5. Copy the 16-character password

### 3. Update Environment Variables

Edit `smart-water-analytics/backend/.env`:

```env
# Email Configuration
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx  # Your 16-character app password
ALERT_EMAIL=2332J32@kgcas.com       # Default recipient
```

### 4. Restart Backend Server

```bash
cd smart-water-analytics/backend
npm start
```

## Email Types

### 1. Leak Alert Email
- **Subject:** 🚨 URGENT: Water Leak Alert
- **Trigger:** Automatic when leak detected
- **Contains:** Location, flow rate, severity, timestamp
- **Template:** Red gradient with urgent styling

### 2. High Usage Alert Email
- **Subject:** ⚠️ High Water Usage Alert
- **Trigger:** Automatic when usage exceeds threshold
- **Contains:** Location, usage amount, threshold, excess
- **Template:** Orange gradient with warning styling

### 3. Test Email
- **Subject:** 🧪 Test Email - AquaSense Water Monitoring
- **Trigger:** Manual via API endpoint
- **Contains:** Custom message, timestamp
- **Template:** Blue gradient with success confirmation

## API Endpoints

### Send Test Email
```http
POST /api/notifications/test-email
Content-Type: application/json

{
  "email": "recipient@example.com",
  "message": "This is a test email"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Test email sent successfully",
  "email": "recipient@example.com",
  "messageId": "<unique-id>",
  "timestamp": "2026-03-06T..."
}
```

## Code Locations

### Backend Files
1. **Email Service:** `backend/src/services/emailService.js`
   - Main email sending logic
   - HTML templates
   - Error handling

2. **Auto Alert Service:** `backend/src/services/autoAlertService.js`
   - Integrated email notifications
   - Automatic leak/usage alerts

3. **Notification Routes:** `backend/src/routes/notificationRoutes.js`
   - `/test-email` endpoint
   - Email testing functionality

## Testing

### Test via Backend Console
```javascript
const emailService = require('./src/services/emailService');

// Test email
emailService.sendTestEmail('test@example.com', 'Hello from AquaSense!');

// Test leak alert
emailService.sendLeakAlert({
  location: 'Zone A',
  flowRate: '5.2',
  severity: 'high'
});
```

### Test via API (Postman/cURL)
```bash
curl -X POST http://localhost:5000/api/notifications/test-email \
  -H "Content-Type: application/json" \
  -d '{"email":"2332J32@kgcas.com","message":"Test from API"}'
```

## Troubleshooting

### Error: "Invalid login"
- ✅ Verify 2FA is enabled
- ✅ Use App Password, not regular password
- ✅ Check EMAIL_USER and EMAIL_PASSWORD in .env

### Error: "Connection timeout"
- ✅ Check internet connection
- ✅ Verify Gmail SMTP is not blocked by firewall
- ✅ Try port 465 instead of 587

### Emails not received
- ✅ Check spam/junk folder
- ✅ Verify recipient email is correct
- ✅ Check backend console for error messages

## Email Template Customization

Edit `backend/src/services/emailService.js` to customize:
- HTML styling
- Email content
- Subject lines
- Color schemes

## Production Recommendations

1. **Use Environment Variables:** Never commit credentials
2. **Rate Limiting:** Implement email rate limits
3. **Queue System:** Use Bull/Redis for email queue
4. **Multiple Recipients:** Support distribution lists
5. **Email Service:** Consider SendGrid/AWS SES for production
6. **Logging:** Log all email attempts and failures
7. **Retry Logic:** Implement automatic retry on failure

## Security Notes

⚠️ **Important:**
- Never commit `.env` file to Git
- Use App Passwords, not account passwords
- Rotate passwords regularly
- Monitor email sending limits (Gmail: 500/day)
- Consider dedicated email service for production

## Next Steps

1. Configure your Gmail credentials in `.env`
2. Restart the backend server
3. Test email functionality via API
4. Monitor auto-alerts for real email delivery
5. Customize email templates as needed

---

**Status:** ✅ Email notifications are now fully integrated and ready to use!
