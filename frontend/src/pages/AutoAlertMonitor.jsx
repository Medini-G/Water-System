import { useState, useEffect } from 'react';
import { Activity, Bell, CheckCircle, AlertTriangle, Clock, Users } from 'lucide-react';
import { API_BASE_URL } from '../App';

export default function AutoAlertMonitor() {
    const [status, setStatus] = useState(null);
    const [alertHistory, setAlertHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStatus();
        fetchHistory();

        // Poll status every 5 seconds
        const interval = setInterval(() => {
            fetchStatus();
            fetchHistory();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const fetchStatus = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/notifications/status`);
            if (response.ok) {
                const data = await response.json();
                setStatus(data);
                setLoading(false);
            }
        } catch (error) {
            console.log('Could not fetch status:', error.message);
            setLoading(false);
        }
    };

    const fetchHistory = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/notifications/history?limit=20`);
            if (response.ok) {
                const data = await response.json();
                setAlertHistory(data.alerts || []);
            }
        } catch (error) {
            console.log('Could not fetch history:', error.message);
        }
    };

    const toggleMonitoring = async () => {
        console.log('Toggle monitoring clicked, current status:', status?.isMonitoring);
        
        try {
            const endpoint = status?.isMonitoring ? 'stop-monitoring' : 'start-monitoring';
            console.log(`Calling endpoint: ${API_BASE_URL}/api/notifications/${endpoint}`);
            
            const response = await fetch(`${API_BASE_URL}/api/notifications/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });
            
            console.log('Response status:', response.status);
            
            if (response.ok) {
                const data = await response.json();
                console.log('Response data:', data);
                setStatus(data.status);
                alert(`✓ ${data.message}`);
            } else {
                const errorData = await response.json().catch(() => ({}));
                console.error('Error response:', errorData);
                throw new Error(errorData.error || 'Failed to toggle monitoring');
            }
        } catch (error) {
            console.error('Toggle monitoring error:', error);
            
            // Demo mode fallback
            const newStatus = !status?.isMonitoring;
            setStatus({
                ...status,
                isMonitoring: newStatus,
                uptime: newStatus ? 'Active' : 'Inactive'
            });
            
            alert(`⚠️ Backend offline - Demo Mode\n\nMonitoring ${newStatus ? 'started' : 'stopped'} in demo mode.\n\nNote: This is simulated. Start the backend server for real monitoring.`);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Auto-Alert Monitoring</h2>
                    <p className="text-slate-500 mt-1">Real-time AI-powered alert system status</p>
                </div>
                <button
                    onClick={toggleMonitoring}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                        status?.isMonitoring
                            ? 'bg-red-600 hover:bg-red-700 text-white'
                            : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                >
                    {status?.isMonitoring ? (
                        <>
                            <Activity className="w-5 h-5" />
                            Stop Monitoring
                        </>
                    ) : (
                        <>
                            <CheckCircle className="w-5 h-5" />
                            Start Monitoring
                        </>
                    )}
                </button>
            </div>

            {/* Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">System Status</p>
                            <p className={`text-2xl font-bold ${
                                status?.isMonitoring ? 'text-green-600' : 'text-red-600'
                            }`}>
                                {status?.isMonitoring ? 'Active' : 'Inactive'}
                            </p>
                        </div>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            status?.isMonitoring ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                            {status?.isMonitoring ? (
                                <Activity className="w-6 h-6 text-green-600 animate-pulse" />
                            ) : (
                                <AlertTriangle className="w-6 h-6 text-red-600" />
                            )}
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">Total Alerts</p>
                            <p className="text-2xl font-bold text-slate-800">{status?.totalAlerts || 0}</p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                            <Bell className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">Subscribers</p>
                            <p className="text-2xl font-bold text-slate-800">{status?.subscriberCount || 0}</p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                            <Users className="w-6 h-6 text-purple-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500 mb-1">Last Check</p>
                            <p className="text-sm font-medium text-slate-800">
                                {status?.lastCheck ? new Date(status.lastCheck).toLocaleTimeString() : 'N/A'}
                            </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                            <Clock className="w-6 h-6 text-orange-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Alert History */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="p-6 border-b border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-800">Recent Auto-Alerts</h3>
                    <p className="text-sm text-slate-500 mt-1">Automatically detected and sent by the AI system</p>
                </div>
                
                <div className="divide-y divide-slate-200">
                    {alertHistory.length === 0 ? (
                        <div className="p-12 text-center">
                            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                            <p className="text-lg font-medium text-slate-700">No alerts yet</p>
                            <p className="text-slate-500 mt-2">The system is monitoring for anomalies</p>
                        </div>
                    ) : (
                        alertHistory.map((alert) => (
                            <div key={alert.id} className="p-6 hover:bg-slate-50 transition-colors">
                                <div className="flex items-start gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                                        alert.type === 'leak' 
                                            ? 'bg-red-100' 
                                            : 'bg-orange-100'
                                    }`}>
                                        {alert.type === 'leak' ? (
                                            <AlertTriangle className="w-5 h-5 text-red-600" />
                                        ) : (
                                            <Activity className="w-5 h-5 text-orange-600" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-1">
                                            <h4 className="font-semibold text-slate-800">
                                                {alert.type === 'leak' ? '🚨 Leak Detected' : '⚠️ High Usage Alert'}
                                            </h4>
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                                                alert.type === 'leak'
                                                    ? 'bg-red-100 text-red-700'
                                                    : 'bg-orange-100 text-orange-700'
                                            }`}>
                                                {alert.type}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-600 mb-2">
                                            📍 {alert.location}
                                            {alert.flowRate && ` • Flow: ${alert.flowRate} gal/min`}
                                            {alert.usage && ` • Usage: ${alert.usage} gallons`}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            🕐 {new Date(alert.detected).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-1 text-xs text-slate-500">
                                        <span className="flex items-center gap-1">
                                            📱 SMS Sent
                                        </span>
                                        <span className="flex items-center gap-1">
                                            📧 Email Sent
                                        </span>
                                        <span className="flex items-center gap-1">
                                            🖥️ Dashboard Updated
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Info Panel */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">🤖 How Auto-Alerts Work</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="bg-white/80 p-4 rounded-xl">
                        <p className="font-medium text-slate-700 mb-2">1️⃣ Continuous Monitoring</p>
                        <p className="text-slate-600">AI analyzes water flow data from all sensors every 10 seconds</p>
                    </div>
                    <div className="bg-white/80 p-4 rounded-xl">
                        <p className="font-medium text-slate-700 mb-2">2️⃣ Anomaly Detection</p>
                        <p className="text-slate-600">Machine learning identifies unusual patterns and potential leaks</p>
                    </div>
                    <div className="bg-white/80 p-4 rounded-xl">
                        <p className="font-medium text-slate-700 mb-2">3️⃣ Instant Alerts</p>
                        <p className="text-slate-600">Automatic notifications via SMS, email, and dashboard in real-time</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
