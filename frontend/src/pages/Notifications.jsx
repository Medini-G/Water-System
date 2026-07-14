import { useState, useEffect } from 'react';
import { Bell, Mail, MessageSquare, Calendar, AlertTriangle, Info, CheckCircle } from 'lucide-react';

export default function Notifications() {
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            type: 'leak',
            icon: 'alert',
            title: 'Leak Detected in Pipeline Zone B',
            message: 'Abnormal water flow detected. Immediate inspection recommended.',
            time: '10 minutes ago',
            read: false,
            channels: ['dashboard', 'sms', 'email']
        },
        {
            id: 2,
            type: 'usage',
            icon: 'info',
            title: 'Abnormal Water Usage Detected',
            message: 'Household ID 204 showing 300% increase in consumption.',
            time: '1 hour ago',
            read: false,
            channels: ['dashboard', 'email']
        },
        {
            id: 3,
            type: 'schedule',
            icon: 'calendar',
            title: 'Water Supply Scheduled Tomorrow',
            message: 'Water supply will be available from 6:00 AM to 8:00 PM.',
            time: '3 hours ago',
            read: true,
            channels: ['dashboard', 'sms']
        },
        {
            id: 4,
            type: 'maintenance',
            icon: 'info',
            title: 'Scheduled Maintenance Complete',
            message: 'Zone C maintenance completed successfully. All systems operational.',
            time: '5 hours ago',
            read: true,
            channels: ['dashboard']
        },
        {
            id: 5,
            type: 'success',
            icon: 'check',
            title: 'Leak Repair Confirmed',
            message: 'Pipeline Zone A leak has been successfully repaired.',
            time: '1 day ago',
            read: true,
            channels: ['dashboard', 'email']
        }
    ]);

    const [filter, setFilter] = useState('all');

    const getIcon = (iconType) => {
        switch(iconType) {
            case 'alert': return <AlertTriangle className="w-5 h-5" />;
            case 'info': return <Info className="w-5 h-5" />;
            case 'calendar': return <Calendar className="w-5 h-5" />;
            case 'check': return <CheckCircle className="w-5 h-5" />;
            default: return <Bell className="w-5 h-5" />;
        }
    };

    const getTypeColor = (type) => {
        switch(type) {
            case 'leak': return 'bg-red-100 text-red-700 border-red-200';
            case 'usage': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'schedule': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'success': return 'bg-green-100 text-green-700 border-green-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    const markAsRead = (id) => {
        console.log('Marking notification as read:', id);
        setNotifications(prev => 
            prev.map(notif => notif.id === id ? { ...notif, read: true } : notif)
        );
    };

    const markAllAsRead = () => {
        console.log('Marking all notifications as read');
        setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
        window.alert('✓ All notifications marked as read!');
    };

    const deleteNotification = (id, event) => {
        event.stopPropagation(); // Prevent marking as read when deleting
        console.log('Deleting notification:', id);
        
        const confirmed = window.confirm('Are you sure you want to delete this notification?');
        if (confirmed) {
            setNotifications(prev => prev.filter(notif => notif.id !== id));
            window.alert('✓ Notification deleted successfully!');
        }
    };

    const clearAllNotifications = () => {
        console.log('Clearing all notifications');
        
        const confirmed = window.confirm(`Are you sure you want to delete all ${notifications.length} notifications?\n\nThis action cannot be undone.`);
        if (confirmed) {
            setNotifications([]);
            window.alert('✓ All notifications cleared!');
        }
    };

    const viewNotificationDetails = (notification) => {
        console.log('Viewing notification details:', notification);
        
        const channelsList = notification.channels.map(ch => {
            if (ch === 'dashboard') return '📱 Dashboard';
            if (ch === 'sms') return '💬 SMS';
            if (ch === 'email') return '📧 Email';
            return ch;
        }).join('\n');
        
        const message = `📬 Notification Details\n\n` +
              `Title: ${notification.title}\n\n` +
              `Message: ${notification.message}\n\n` +
              `Type: ${notification.type.toUpperCase()}\n` +
              `Time: ${notification.time}\n` +
              `Status: ${notification.read ? 'Read ✓' : 'Unread 🔵'}\n\n` +
              `Sent via:\n${channelsList}`;
        
        window.alert(message);
    };

    const filteredNotifications = filter === 'all' 
        ? notifications 
        : notifications.filter(n => !n.read);

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Notifications</h2>
                    <p className="text-slate-500 mt-1">
                        System alerts and updates • {unreadCount} unread
                    </p>
                </div>
                <div className="flex gap-2">
                    {unreadCount > 0 && (
                        <button 
                            onClick={markAllAsRead}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
                        >
                            <CheckCircle className="w-4 h-4" />
                            Mark All Read
                        </button>
                    )}
                    {notifications.length > 0 && (
                        <button 
                            onClick={clearAllNotifications}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                        >
                            Clear All
                        </button>
                    )}
                </div>
            </div>

            {/* Notification Channels Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <Bell className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-800">Dashboard Alerts</p>
                            <p className="text-sm text-slate-600">Real-time notifications</p>
                        </div>
                    </div>
                    <p className="text-2xl font-bold text-blue-700">{notifications.length}</p>
                    <p className="text-xs text-slate-600 mt-1">Total notifications</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                            <MessageSquare className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-800">SMS Alerts</p>
                            <p className="text-sm text-slate-600">Critical notifications</p>
                        </div>
                    </div>
                    <p className="text-2xl font-bold text-green-700">
                        {notifications.filter(n => n.channels.includes('sms')).length}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">SMS sent today</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                            <Mail className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-800">Email Alerts</p>
                            <p className="text-sm text-slate-600">Detailed reports</p>
                        </div>
                    </div>
                    <p className="text-2xl font-bold text-purple-700">
                        {notifications.filter(n => n.channels.includes('email')).length}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Emails sent today</p>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 border-b border-slate-200">
                <button 
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 font-medium transition-colors ${
                        filter === 'all' 
                            ? 'text-blue-600 border-b-2 border-blue-600' 
                            : 'text-slate-500 hover:text-slate-700'
                    }`}
                >
                    All ({notifications.length})
                </button>
                <button 
                    onClick={() => setFilter('unread')}
                    className={`px-4 py-2 font-medium transition-colors ${
                        filter === 'unread' 
                            ? 'text-blue-600 border-b-2 border-blue-600' 
                            : 'text-slate-500 hover:text-slate-700'
                    }`}
                >
                    Unread ({unreadCount})
                </button>
            </div>

            {/* Notifications List */}
            <div className="space-y-3">
                {filteredNotifications.length === 0 ? (
                    <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <p className="text-lg font-medium text-slate-700">All caught up!</p>
                        <p className="text-slate-500 mt-2">No {filter === 'unread' ? 'unread' : ''} notifications</p>
                    </div>
                ) : (
                    filteredNotifications.map(notification => (
                        <div 
                            key={notification.id} 
                            className={`bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all ${
                                notification.read ? 'border-slate-200' : 'border-blue-300 bg-blue-50/30'
                            }`}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center border ${getTypeColor(notification.type)}`}>
                                    {getIcon(notification.icon)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                            <h4 className="text-lg font-semibold text-slate-800 mb-1">
                                                {notification.title}
                                                {!notification.read && (
                                                    <span className="ml-2 w-2 h-2 bg-blue-600 rounded-full inline-block animate-pulse"></span>
                                                )}
                                            </h4>
                                            <p className="text-slate-600">{notification.message}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm text-slate-500">{notification.time}</span>
                                            <div className="flex gap-2">
                                                {notification.channels.map(channel => (
                                                    <span key={channel} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                                                        {channel === 'dashboard' && '📱'}
                                                        {channel === 'sms' && '💬'}
                                                        {channel === 'email' && '📧'}
                                                        {' '}{channel}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => viewNotificationDetails(notification)}
                                                className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                                            >
                                                View Details
                                            </button>
                                            {!notification.read && (
                                                <button
                                                    onClick={() => markAsRead(notification.id)}
                                                    className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                                                >
                                                    Mark Read
                                                </button>
                                            )}
                                            <button
                                                onClick={(e) => deleteNotification(notification.id, e)}
                                                className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Example Notification Templates */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-2xl border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">📢 Notification Examples</h3>
                <div className="space-y-3 text-sm">
                    <div className="bg-white p-4 rounded-xl border border-red-200">
                        <p className="font-medium text-red-700">⚠ Leak Alert</p>
                        <p className="text-slate-600 mt-1">"Leak detected in Pipeline Zone B - Immediate attention required"</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-orange-200">
                        <p className="font-medium text-orange-700">📊 Usage Alert</p>
                        <p className="text-slate-600 mt-1">"Abnormal water usage detected in Household ID 204"</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-blue-200">
                        <p className="font-medium text-blue-700">📅 Schedule Alert</p>
                        <p className="text-slate-600 mt-1">"Water supply scheduled tomorrow 6:00 AM"</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
