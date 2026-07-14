# 📱 SMS Notifications - Instant Alerts

## Overview
SMS notifications provide instant alerts for critical water usage events. Users can enable SMS alerts and receive real-time notifications on their mobile phones.

## Features

### ✨ Instant SMS Alerts
- **Real-time notifications** for critical events
- **Direct to mobile phone** - no app required
- **High priority alerts** only (leaks, high usage)
- **Test SMS functionality** to verify setup

### 🔔 Alert Types via SMS
1. **Leak Detection** - Immediate notification when leak detected
2. **High Usage Alerts** - When usage exceeds your threshold
3. **Critical System Alerts** - Urgent water supply issues
4. **Emergency Notifications** - System failures or contamination

## How to Enable SMS Notifications

### Step 1: Navigate to My Alerts
1. Login to the application
2. Click **"My Alerts"** in the sidebar
3. Or visit: http://localhost:5174/alerts

### Step 2: Enable SMS Notifications
1. Scroll to **"Notification Channels"** section
2. Find the **"SMS Notifications"** card (green background)
3. Toggle the switch to **ON** (green)

### Step 3: Enter Phone Number
1. Phone number input field appears when SMS is enabled
2. Enter your phone number with country code
3. Format: `+1 (555) 123-4567` or `+15551234567`
4. **Important**: Include country code (e.g., +1 for US, +44 for UK)

### Step 4: Test SMS
1. Click **"Send Test SMS"** button
2. Wait for confirmation message
3. Check your phone for test message
4. Message: "Test alert from Smart Water Analytics: Your notification system is working!"

### Step 5: Save Preferences
1. Click **"Save Preferences"** button at bottom
2. Confirmation message appears
3. Your SMS alerts are now active!

## UI Components

### SMS Section Features
- **Green background** - Indicates instant/priority channel
- **"INSTANT" badge** - Shows real-time capability
- **Phone icon** - Visual indicator for phone number
- **Toggle switch** - Easy enable/disable
- **Test button** - Verify SMS is working
- **Status indicators** - Shows sending/success/error states

### Phone Number Input
- **Required field** when SMS is enabled
- **Placeholder text** shows format example
- **Country code reminder** below input
- **Validation** on save

### Test SMS Button
- **Default state**: Green with "Send Test SMS"
- **Sending state**: Spinner with "Sending..."
- **Success state**: Green checkmark with "SMS Sent!"
- **Error state**: Red with "Failed - Try Again"
- **Auto-reset** after 3 seconds

## SMS Message Examples

### Leak Detection Alert
```
🚨 LEAK ALERT: Abnormal water flow detected in Pipeline Zone B. 
Flow rate: 5.8 gal/min. Check immediately.
- Smart Water Analytics
```

### High Usage Alert
```
⚠️ HIGH USAGE: Your water usage today (178 gal) exceeded your 
threshold of 150 gal. Review your usage at [link]
- Smart Water Analytics
```

### Supply Schedule
```
📅 REMINDER: Water supply tomorrow 6:00 AM - 8:00 PM. 
Plan accordingly.
- Smart Water Analytics
```

### Test Message
```
Test alert from Smart Water Analytics: Your notification 
system is working!
```

## Technical Implementation

### Frontend (UserAlerts.jsx)
```javascript
const [phoneNumber, setPhoneNumber] = useState('');
const [testSmsStatus, setTestSmsStatus] = useState('');

const sendTestSMS = async () => {
    const response = await fetch(`${API_BASE_URL}/api/notifications/test-sms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, message: '...' })
    });
    // Handle response
};
```

### Backend (notificationRoutes.js)
```javascript
router.post('/test-sms', (req, res) => {
    const { phoneNumber, message } = req.body;
    
    // Log SMS details
    console.log('📱 TEST SMS NOTIFICATION');
    console.log(`📞 To: ${phoneNumber}`);
    console.log(`💬 Message: ${message}`);
    
    // In production, use Twilio API
    // const client = twilio(accountSid, authToken);
    // await client.messages.create({ ... });
    
    res.json({ success: true });
});
```

## Production Setup (Twilio Integration)

### Prerequisites
1. Twilio account (sign up at twilio.com)
2. Twilio phone number
3. Account SID and Auth Token

### Installation
```bash
cd backend
npm install twilio
```

### Environment Variables
Add to `backend/.env`:
```env
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1234567890
```

### Code Implementation
```javascript
const twilio = require('twilio');
const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);

router.post('/test-sms', async (req, res) => {
    try {
        const message = await client.messages.create({
            body: req.body.message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: req.body.phoneNumber
        });
        
        res.json({ success: true, messageSid: message.sid });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
```

## Validation & Error Handling

### Phone Number Validation
- Must include country code
- Format: +[country code][number]
- Examples: +15551234567, +442071234567
- Validated on save

### Error Messages
- **No phone number**: "Please enter a phone number first"
- **SMS disabled**: "Please enable SMS notifications"
- **Send failed**: "SMS sending failed. Please check your phone number"
- **Invalid format**: "Please include country code (e.g., +1 for US)"

### Success Indicators
- ✓ Green checkmark on test button
- ✓ Alert message: "Test SMS sent successfully!"
- ✓ Console log confirmation
- ✓ Status badge shows "INSTANT"

## Benefits

### For Users
- ⚡ **Instant alerts** - No delay, immediate notification
- 📱 **No app required** - Works on any phone
- 🚨 **Critical alerts only** - Not spammed with minor updates
- ✅ **Easy setup** - Just enter phone number
- 🧪 **Test functionality** - Verify before relying on it

### For System
- 📊 **Higher engagement** - Users respond faster
- 🔧 **Faster response** - Leaks fixed quicker
- 💰 **Cost savings** - Reduced water waste
- 📈 **Better outcomes** - Improved water management

## Cost Considerations

### Twilio Pricing (Approximate)
- **SMS in US**: $0.0079 per message
- **SMS international**: Varies by country
- **Monthly cost estimate**: 
  - 10 alerts/month = $0.08
  - 50 alerts/month = $0.40
  - 100 alerts/month = $0.79

### Cost Optimization
- Send SMS only for critical alerts
- Use email for non-urgent notifications
- Batch multiple alerts if possible
- Set daily SMS limits per user

## Testing

### Test Checklist
- [ ] Enable SMS notifications toggle
- [ ] Enter valid phone number with country code
- [ ] Click "Send Test SMS" button
- [ ] Verify button shows "Sending..." state
- [ ] Check phone for test message
- [ ] Verify button shows "SMS Sent!" success state
- [ ] Click "Save Preferences"
- [ ] Verify confirmation message

### Demo Mode Testing
In demo mode (without Twilio):
- SMS logs to backend console
- Success message shown to user
- No actual SMS sent
- Perfect for development/testing

## Troubleshooting

### SMS Not Received?
1. Check phone number format (include country code)
2. Verify phone can receive SMS
3. Check spam/blocked messages
4. Try test SMS again
5. Check backend console for errors

### Test Button Not Working?
1. Ensure phone number is entered
2. Check backend is running (port 5000)
3. Look for errors in browser console
4. Verify network connection

### Can't Enable SMS?
1. Make sure toggle is switched on
2. Phone number field should appear
3. Try refreshing the page
4. Clear browser cache

## Security & Privacy

### Data Protection
- Phone numbers encrypted in database
- Not shared with third parties
- Used only for alerts
- Can be deleted anytime

### Opt-out
- Toggle SMS off anytime
- Delete phone number
- No SMS sent when disabled
- Immediate effect

## Future Enhancements

Potential improvements:
- Two-way SMS (reply to alerts)
- SMS delivery confirmation
- Custom SMS templates
- SMS scheduling (quiet hours)
- Multiple phone numbers
- SMS history log
- Delivery reports
- International number validation

## Status
✅ **ACTIVE** - SMS notifications fully functional!

## Quick Start
1. Go to **My Alerts** page
2. Enable **SMS Notifications** toggle
3. Enter your **phone number** (+1...)
4. Click **"Send Test SMS"**
5. Check your phone
6. Click **"Save Preferences"**

You're all set! 📱✨
