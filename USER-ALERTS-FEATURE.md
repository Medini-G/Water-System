# 🔔 User Alerts & Notifications Feature

## Overview
A comprehensive alert management system that allows users to customize their water usage notifications, view recent alerts, and download monthly analysis reports.

## Features

### 1. Alert Preferences Management
Users can customize which alerts they want to receive:

- ✅ **Water Usage Alerts** - Daily usage notifications
- ✅ **High Usage Alerts** - Alerts when usage exceeds threshold
- ✅ **Supply Schedule** - Water supply schedule notifications
- ✅ **Monthly Reports** - Receive monthly analysis reports
- ✅ **Leak Detection** - Leak and anomaly alerts

### 2. Customizable Usage Threshold
- Set your own daily water usage threshold (50-300 gallons)
- Visual slider for easy adjustment
- Get alerted when usage exceeds your limit
- Real-time threshold display

### 3. Notification Channels
Choose how you want to receive alerts:
- 📧 **Email Notifications** - Detailed reports via email
- 💬 **SMS Notifications** - Quick text alerts

### 4. Recent Alerts Dashboard
- View all recent alerts in one place
- Color-coded by severity (info, warning, critical)
- Mark alerts as read with a single click
- Timestamp showing when alert was received
- Unread count badge

### 5. Monthly Analysis Reports
- Download detailed monthly water usage reports
- View usage statistics and savings percentage
- PDF format reports (simulated)
- Historical reports available

### 6. Alert Summary Statistics
- Total alerts received
- Read vs unread count
- Available reports count
- Visual cards with color coding

## How to Use

### Access the Page
1. Login to the application
2. Click **"My Alerts"** in the sidebar navigation
3. Or visit: http://localhost:5174/alerts

### Configure Alert Preferences

1. **Toggle Notifications**:
   - Click the toggle switches to enable/disable specific alerts
   - Green = enabled, Gray = disabled

2. **Set Usage Threshold**:
   - Drag the slider to set your daily usage limit
   - Current value displays in real-time
   - Recommended: 150 gallons/day for average household

3. **Choose Notification Channels**:
   - Enable Email for detailed reports
   - Enable SMS for instant alerts

4. **Save Settings**:
   - Click "Save Preferences" button
   - Confirmation message appears
   - Settings are saved to your profile

### View Recent Alerts

1. **Alert List**:
   - Recent alerts appear in chronological order
   - Unread alerts have blue background
   - Read alerts have gray background

2. **Mark as Read**:
   - Click on any alert to mark it as read
   - Blue dot disappears when read

3. **Alert Types**:
   - 🟠 **Warning** - High usage, attention needed
   - 🔴 **Critical** - Urgent issues, immediate action
   - 🔵 **Info** - General information, schedules

### Download Reports

1. **View Available Reports**:
   - Monthly reports listed with usage stats
   - Shows total gallons and savings percentage

2. **Download Report**:
   - Click "Download" button next to any report
   - Report downloads as PDF (simulated)
   - Contains detailed usage analysis

## Alert Types

### Water Usage Alerts
- **Trigger**: Daily usage summary
- **Frequency**: Once per day
- **Content**: Total gallons used, comparison to average
- **Example**: "Your water usage today: 142 gallons"

### High Usage Alerts
- **Trigger**: Usage exceeds your threshold
- **Frequency**: Real-time when threshold crossed
- **Content**: Current usage vs threshold
- **Example**: "Your usage (178 gal) exceeded threshold of 150 gal"

### Supply Schedule Alerts
- **Trigger**: 1 day before scheduled supply
- **Frequency**: As per supply schedule
- **Content**: Date and time of water supply
- **Example**: "Water supply tomorrow from 6:00 AM to 8:00 PM"

### Monthly Report Alerts
- **Trigger**: End of each month
- **Frequency**: Monthly
- **Content**: Report ready notification
- **Example**: "Your February water usage report is ready"

### Leak Detection Alerts
- **Trigger**: Abnormal flow detected
- **Frequency**: Real-time when detected
- **Content**: Location and severity
- **Example**: "Leak detected in Pipeline Zone B"

## UI Components

### Toggle Switches
- Modern iOS-style toggle switches
- Blue when enabled, gray when disabled
- Smooth animation on toggle
- Accessible keyboard navigation

### Threshold Slider
- Range: 50-300 gallons
- Step: 10 gallons
- Visual feedback with blue accent
- Large display of current value

### Alert Cards
- Color-coded backgrounds
- Severity badges
- Timestamp display
- Click to mark as read
- Unread indicator (blue dot)

### Report Cards
- Purple accent color
- Download button with icon
- Usage statistics display
- Hover effects

### Summary Cards
- Gradient backgrounds
- Icon indicators
- Large number display
- Color-coded by type

## Technical Implementation

### State Management
```javascript
const [alertPreferences, setAlertPreferences] = useState({
    waterUsage: true,
    leakDetection: true,
    supplySchedule: true,
    monthlyReport: true,
    highUsageAlert: true,
    emailNotifications: true,
    smsNotifications: false
});

const [usageThreshold, setUsageThreshold] = useState(150);
const [recentAlerts, setRecentAlerts] = useState([...]);
const [reports, setReports] = useState([...]);
```

### API Integration
- `POST /api/user/alert-preferences` - Save preferences
- `GET /api/user/alerts` - Fetch recent alerts
- `GET /api/user/reports` - Fetch available reports
- `GET /api/user/reports/:id/download` - Download report

### Local Storage
Preferences are saved locally for demo mode:
```javascript
localStorage.setItem('alertPreferences', JSON.stringify(preferences));
```

## Benefits

### For Users
- 🎯 **Customizable** - Control what alerts you receive
- ⚡ **Real-time** - Instant notifications for critical issues
- 📊 **Insights** - Monthly reports with detailed analysis
- 💰 **Savings** - Track water savings over time
- 🔔 **Multi-channel** - Choose email, SMS, or both

### For Water Management
- 📈 **Engagement** - Users stay informed about usage
- 🚨 **Quick Response** - Faster leak detection and reporting
- 📉 **Reduced Waste** - Users adjust behavior based on alerts
- 📱 **Communication** - Direct channel to users
- 📊 **Data Collection** - User preferences inform system improvements

## Future Enhancements

Potential improvements:
- Push notifications for mobile app
- Custom alert schedules (quiet hours)
- Alert history with search and filter
- Export alerts to CSV
- Alert templates customization
- Integration with smart home devices
- Voice alerts via smart speakers
- Predictive alerts based on patterns
- Family member alert sharing
- Alert priority levels

## Testing

### Test Alert Preferences
1. Go to My Alerts page
2. Toggle different alert types
3. Adjust usage threshold slider
4. Click "Save Preferences"
5. Verify confirmation message

### Test Recent Alerts
1. View list of recent alerts
2. Click on unread alert
3. Verify it marks as read
4. Check unread count updates

### Test Report Download
1. Click "Download" on any report
2. Verify download confirmation
3. Check console for download log

## Status
✅ **COMPLETE** - User Alerts feature fully implemented!

## Access
Navigate to: **My Alerts** in the sidebar or visit http://localhost:5174/alerts
