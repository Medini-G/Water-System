import { useState, useEffect } from 'react';
import { Bell, TrendingUp, Droplets, Calendar, Download, Mail, MessageSquare, CheckCircle2, Phone } from 'lucide-react';
import { API_BASE_URL } from '../App';

export default function UserAlerts() {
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
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('user@example.com');
    const [testSmsStatus, setTestSmsStatus] = useState('');
    const [recentAlerts, setRecentAlerts] = useState([
        {
            id: 1,
            type: 'usage',
            title: 'High Water Usage Alert',
            message: 'Your water usage today (178 gal) exceeded your threshold of 150 gal',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
            read: false,
            severity: 'warning'
        },
        {
            id: 2,
            type: 'schedule',
            title: 'Water Supply Schedule',
            message: 'Water supply tomorrow from 6:00 AM to 8:00 PM',
            timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
            read: true,
            severity: 'info'
        },
        {
            id: 3,
            type: 'report',
            title: 'Monthly Analysis Report Ready',
            message: 'Your February water usage report is ready to download',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
            read: false,
            severity: 'info'
        }
    ]);

    const [reports, setReports] = useState([
        { id: 1, month: 'February 2026', usage: 4289, savings: 12, status: 'ready' },
        { id: 2, month: 'January 2026', usage: 4876, savings: 8, status: 'ready' },
        { id: 3, month: 'December 2025', usage: 5123, savings: 5, status: 'ready' }
    ]);

    const handlePreferenceChange = (key) => {
        setAlertPreferences(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const handleThresholdChange = (e) => {
        setUsageThreshold(parseInt(e.target.value));
    };

    const savePreferences = async () => {
        // Validate phone number if SMS is enabled
        if (alertPreferences.smsNotifications && !phoneNumber) {
            alert('Please enter a phone number to enable SMS notifications');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/user/alert-preferences`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    ...alertPreferences, 
                    usageThreshold,
                    phoneNumber,
                    email
                })
            });
            
            if (response.ok) {
                console.log('Preferences saved:', alertPreferences);
                alert('Alert preferences saved successfully!');
            } else {
                throw new Error('Failed to save preferences');
            }
        } catch (error) {
            console.log('Demo mode: Preferences saved locally');
            localStorage.setItem('alertPreferences', JSON.stringify({
                ...alertPreferences,
                usageThreshold,
                phoneNumber,
                email
            }));
            alert('Alert preferences saved!');
        }
    };

    const sendTestSMS = async () => {
        if (!phoneNumber) {
            alert('Please enter a phone number first');
            return;
        }

        setTestSmsStatus('sending');
        
        try {
            console.log('Sending test SMS to:', phoneNumber);
            console.log('API URL:', `${API_BASE_URL}/api/notifications/test-sms`);
            
            const response = await fetch(`${API_BASE_URL}/api/notifications/test-sms`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ 
                    phoneNumber: phoneNumber.trim(),
                    message: 'Test alert from Smart Water Analytics: Your notification system is working!'
                })
            });

            console.log('Response status:', response.status);
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('Error response:', errorText);
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();
            console.log('Success response:', data);
            
            setTestSmsStatus('success');
            alert('✓ Test SMS sent successfully! Check the backend console for the SMS log.');
            
        } catch (error) {
            console.error('SMS Error:', error);
            
            // Demo mode fallback - simulate SMS without backend
            if (error.message.includes('Failed to fetch') || error.message.includes('Server error')) {
                console.log('📱 DEMO MODE: Simulating SMS');
                console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
                console.log(`📞 To: ${phoneNumber}`);
                console.log(`💬 Message: Test alert from Smart Water Analytics`);
                console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
                console.log('✓ SMS simulated successfully (Demo Mode)');
                console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
                
                setTestSmsStatus('success');
                alert('✓ Test SMS simulated successfully!\n\n📱 Demo Mode Active\n\nIn production, this would send a real SMS to: ' + phoneNumber + '\n\nCheck the browser console for the simulated SMS log.');
            } else {
                setTestSmsStatus('error');
                alert(`⚠ SMS test failed: ${error.message}\n\nCheck the browser console for details.`);
            }
        }

        setTimeout(() => setTestSmsStatus(''), 3000);
    };

    const downloadReport = (reportId, month) => {
        console.log(`Downloading report for ${month}`);
        alert(`Report for ${month} downloaded!`);
    };

    const markAsRead = (id) => {
        setRecentAlerts(prev =>
            prev.map(alert => alert.id === id ? { ...alert, read: true } : alert)
        );
    };

    const formatTimestamp = (timestamp) => {
        const now = new Date();
        const diff = now - timestamp;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (hours < 1) return 'Just now';
        if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        return `${days} day${days > 1 ? 's' : ''} ago`;
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'warning': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'critical': return 'bg-red-100 text-red-700 border-red-200';
            case 'info': return 'bg-blue-100 text-blue-700 border-blue-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    const unreadCount = recentAlerts.filter(a => !a.read).length;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Alert Preferences</h2>
                    <p className="text-slate-500 mt-1">Manage your notifications and reports</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">
                    <Bell className="w-5 h-5" />
                    <span className="font-semibold">{unreadCount} Unread</span>
                </div>
            </div>

            {/* Alert Preferences */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-blue-600" />
                    Notification Settings
                </h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <Droplets className="w-5 h-5 text-blue-600" />
                            <div>
                                <p className="font-medium text-slate-800">Water Usage Alerts</p>
                                <p className="text-sm text-slate-500">Get notified about your daily usage</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={alertPreferences.waterUsage}
                                onChange={() => handlePreferenceChange('waterUsage')}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <TrendingUp className="w-5 h-5 text-orange-600" />
                            <div>
                                <p className="font-medium text-slate-800">High Usage Alerts</p>
                                <p className="text-sm text-slate-500">Alert when usage exceeds threshold</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={alertPreferences.highUsageAlert}
                                onChange={() => handlePreferenceChange('highUsageAlert')}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <Calendar className="w-5 h-5 text-green-600" />
                            <div>
                                <p className="font-medium text-slate-800">Supply Schedule</p>
                                <p className="text-sm text-slate-500">Water supply schedule notifications</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={alertPreferences.supplySchedule}
                                onChange={() => handlePreferenceChange('supplySchedule')}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <Download className="w-5 h-5 text-purple-600" />
                            <div>
                                <p className="font-medium text-slate-800">Monthly Reports</p>
                                <p className="text-sm text-slate-500">Receive monthly analysis reports</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={alertPreferences.monthlyReport}
                                onChange={() => handlePreferenceChange('monthlyReport')}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                </div>

                {/* Usage Threshold */}
                <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <label className="block text-sm font-medium text-slate-800 mb-2">
                        Daily Usage Threshold (gallons)
                    </label>
                    <div className="flex items-center gap-4">
                        <input
                            type="range"
                            min="50"
                            max="300"
                            step="10"
                            value={usageThreshold}
                            onChange={handleThresholdChange}
                            className="flex-1 h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="text-2xl font-bold text-blue-700 min-w-[80px]">{usageThreshold} gal</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-2">
                        You'll be alerted when your daily usage exceeds this amount
                    </p>
                </div>

                {/* Notification Channels */}
                <div className="mt-6">
                    <h4 className="text-sm font-semibold text-slate-700 mb-3">Notification Channels</h4>
                    
                    {/* Email Section */}
                    <div className="mb-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <Mail className="w-5 h-5 text-blue-600" />
                                <span className="font-medium text-slate-700">Email Notifications</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={alertPreferences.emailNotifications}
                                    onChange={() => handlePreferenceChange('emailNotifications')}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                        </div>
                        {alertPreferences.emailNotifications && (
                            <div>
                                <label className="block text-xs font-medium text-slate-600 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your.email@example.com"
                                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        )}
                    </div>

                    {/* SMS Section */}
                    <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-green-600" />
                                <span className="font-medium text-slate-700">SMS Notifications</span>
                                <span className="px-2 py-0.5 bg-green-200 text-green-700 text-xs font-bold rounded-full">INSTANT</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={alertPreferences.smsNotifications}
                                    onChange={() => handlePreferenceChange('smsNotifications')}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                            </label>
                        </div>
                        
                        {/* Phone Number Input - Always visible when SMS is enabled */}
                        {alertPreferences.smsNotifications ? (
                            <div className="space-y-3 mt-4">
                                <div>
                                    <label className="block text-xs font-medium text-slate-700 mb-2">
                                        Phone Number <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Phone className="h-4 w-4 text-slate-400" />
                                        </div>
                                        <input
                                            type="tel"
                                            value={phoneNumber}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                            placeholder="+1 (555) 123-4567"
                                            className="w-full pl-10 pr-3 py-2.5 bg-white border-2 border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                            autoComplete="tel"
                                        />
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1.5">Include country code (e.g., +1 for US)</p>
                                </div>
                                
                                <button
                                    type="button"
                                    onClick={sendTestSMS}
                                    disabled={!phoneNumber || testSmsStatus === 'sending'}
                                    className={`w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                                        testSmsStatus === 'success' 
                                            ? 'bg-green-600 text-white shadow-lg' 
                                            : testSmsStatus === 'error'
                                            ? 'bg-red-600 text-white'
                                            : 'bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg'
                                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                                >
                                    {testSmsStatus === 'sending' ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                                            Sending Test SMS...
                                        </>
                                    ) : testSmsStatus === 'success' ? (
                                        <>
                                            <CheckCircle2 className="w-4 h-4" />
                                            SMS Sent Successfully!
                                        </>
                                    ) : testSmsStatus === 'error' ? (
                                        <>
                                            <MessageSquare className="w-4 h-4" />
                                            Failed - Try Again
                                        </>
                                    ) : (
                                        <>
                                            <MessageSquare className="w-4 h-4" />
                                            Send Test SMS
                                        </>
                                    )}
                                </button>
                                
                                <div className="p-3 bg-white rounded-lg border border-green-200">
                                    <p className="text-xs text-green-700 font-medium mb-1">✓ Instant Alerts Enabled</p>
                                    <p className="text-xs text-slate-600">You'll receive SMS for critical alerts like leaks and high usage</p>
                                    <p className="text-xs text-blue-600 mt-2">💡 Demo Mode: SMS will be simulated in browser console</p>
                                </div>
                            </div>
                        ) : (
                            <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200">
                                <p className="text-xs text-slate-600">Enable SMS to receive instant alerts on your phone</p>
                            </div>
                        )}
                    </div>
                </div>

                <button
                    onClick={savePreferences}
                    className="mt-6 w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                    Save Preferences
                </button>
            </div>

            {/* Recent Alerts */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-800">Recent Alerts</h3>
                    {unreadCount > 0 && (
                        <button
                            onClick={() => {
                                setRecentAlerts(prev => prev.map(alert => ({ ...alert, read: true })));
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                        >
                            Mark All as Read
                        </button>
                    )}
                </div>
                <div className="space-y-3">
                    {recentAlerts.map(alert => (
                        <div
                            key={alert.id}
                            className={`p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md ${
                                alert.read ? 'bg-slate-50 border-slate-200' : 'bg-blue-50 border-blue-200'
                            }`}
                            onClick={() => {
                                console.log('Marking alert as read:', alert.id);
                                markAsRead(alert.id);
                            }}
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="font-semibold text-slate-800">{alert.title}</h4>
                                        {!alert.read && (
                                            <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                                        )}
                                        {alert.read && (
                                            <span className="text-xs text-green-600 font-medium">✓ Read</span>
                                        )}
                                    </div>
                                    <p className="text-sm text-slate-600 mb-2">{alert.message}</p>
                                    <p className="text-xs text-slate-400">{formatTimestamp(alert.timestamp)}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getSeverityColor(alert.severity)}`}>
                                    {alert.severity}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Monthly Reports */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <Download className="w-5 h-5 text-purple-600" />
                    Monthly Analysis Reports
                </h3>
                <div className="space-y-3">
                    {reports.map(report => (
                        <div key={report.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <Download className="w-6 h-6 text-purple-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-800">{report.month}</p>
                                    <p className="text-sm text-slate-600">
                                        {report.usage.toLocaleString()} gallons • {report.savings}% savings
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => downloadReport(report.id, report.month)}
                                className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
                            >
                                <Download className="w-4 h-4" />
                                Download
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Alert Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <Bell className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-blue-800">{recentAlerts.length}</p>
                            <p className="text-sm text-blue-600">Total Alerts</p>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-green-800">{recentAlerts.filter(a => a.read).length}</p>
                            <p className="text-sm text-green-600">Read</p>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                            <Download className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-purple-800">{reports.length}</p>
                            <p className="text-sm text-purple-600">Reports Available</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
