import { useState, useEffect } from 'react';
import { Users, Droplets, AlertCircle, TrendingUp, MapPin, Activity } from 'lucide-react';

export default function AdminDashboard() {
    const [systemStats, setSystemStats] = useState({
        totalUsers: 1247,
        activeConnections: 1189,
        totalDistribution: 45678,
        alertsToday: 8,
        avgConsumption: 36.5,
        systemEfficiency: 94.2
    });

    const [zones, setZones] = useState([
        { id: 1, name: 'Zone A - Downtown', users: 342, usage: 12450, status: 'normal', alerts: 0 },
        { id: 2, name: 'Zone B - Residential', users: 521, usage: 18920, status: 'warning', alerts: 2 },
        { id: 3, name: 'Zone C - Industrial', users: 89, usage: 8934, status: 'normal', alerts: 0 },
        { id: 4, name: 'Zone D - Suburbs', users: 295, usage: 5374, status: 'critical', alerts: 3 }
    ]);

    const [recentAlerts, setRecentAlerts] = useState([
        { id: 1, type: 'leak', location: 'Zone B - Pipeline 12', time: '10 mins ago', severity: 'high' },
        { id: 2, type: 'abnormal', location: 'Household #204', time: '1 hour ago', severity: 'medium' },
        { id: 3, type: 'maintenance', location: 'Zone D - Valve 8', time: '2 hours ago', severity: 'low' }
    ]);

    const [liveData, setLiveData] = useState([]);

    useEffect(() => {
        // Simulate live data updates
        const interval = setInterval(() => {
            const newDataPoint = {
                time: new Date().toLocaleTimeString(),
                flow: Math.floor(Math.random() * 50) + 150
            };
            setLiveData(prev => [...prev.slice(-19), newDataPoint]);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const getStatusColor = (status) => {
        switch(status) {
            case 'normal': return 'bg-green-100 text-green-700 border-green-200';
            case 'warning': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'critical': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    const handleViewZoneDetails = (zone) => {
        console.log('Viewing zone details:', zone);
        
        const statusEmoji = zone.status === 'normal' ? '✅' : zone.status === 'warning' ? '⚠️' : '🚨';
        
        const message = `${statusEmoji} Zone Details\n\n` +
              `Name: ${zone.name}\n` +
              `Status: ${zone.status.toUpperCase()}\n` +
              `Users: ${zone.users.toLocaleString()}\n` +
              `Water Usage: ${zone.usage.toLocaleString()} gallons\n` +
              `Active Alerts: ${zone.alerts}\n` +
              `Avg per User: ${Math.round(zone.usage / zone.users)} gal\n\n` +
              `${zone.alerts > 0 ? '⚠️ Immediate attention required!' : '✓ All systems operating normally'}`;
        
        window.alert(message);
    };

    const handleManageZone = (zone) => {
        console.log('Managing zone:', zone);
        
        const actions = [
            '1. View detailed analytics',
            '2. Adjust pressure settings',
            '3. Schedule maintenance',
            '4. Send notifications to users',
            '5. Generate usage report'
        ];
        
        const message = `🔧 Manage ${zone.name}\n\n` +
              `Available Actions:\n${actions.join('\n')}\n\n` +
              `Current Status: ${zone.status.toUpperCase()}\n` +
              `Active Alerts: ${zone.alerts}\n\n` +
              `Select an action in the full admin panel.`;
        
        window.alert(message);
    };

    const handleReviewAlert = (alertData) => {
        console.log('Reviewing alert:', alertData);
        
        const severityEmoji = alertData.severity === 'high' ? '🚨' : alertData.severity === 'medium' ? '⚠️' : '⚡';
        
        const message = `${severityEmoji} Alert Review\n\n` +
              `Type: ${alertData.type.toUpperCase()}\n` +
              `Location: ${alertData.location}\n` +
              `Severity: ${alertData.severity.toUpperCase()}\n` +
              `Time: ${alertData.time}\n\n` +
              `Actions Taken:\n` +
              `✓ Notification sent to field team\n` +
              `✓ Affected users notified\n` +
              `✓ Monitoring increased\n\n` +
              `${alertData.severity === 'high' ? '⚠️ Requires immediate action!' : '✓ Situation under control'}`;
        
        window.alert(message);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Admin Control Center</h2>
                    <p className="text-slate-500 mt-1">Municipal water distribution monitoring</p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-slate-600 font-medium">System Online</span>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <Users className="w-5 h-5 text-blue-600" />
                        <span className="text-xs font-semibold text-slate-500 uppercase">Users</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{systemStats.totalUsers.toLocaleString()}</p>
                    <p className="text-xs text-green-600 mt-1">↑ 12 new today</p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <Activity className="w-5 h-5 text-green-600" />
                        <span className="text-xs font-semibold text-slate-500 uppercase">Active</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{systemStats.activeConnections.toLocaleString()}</p>
                    <p className="text-xs text-slate-500 mt-1">95.3% online</p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <Droplets className="w-5 h-5 text-cyan-600" />
                        <span className="text-xs font-semibold text-slate-500 uppercase">Distribution</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{systemStats.totalDistribution.toLocaleString()}</p>
                    <p className="text-xs text-slate-500 mt-1">gallons today</p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <AlertCircle className="w-5 h-5 text-red-600" />
                        <span className="text-xs font-semibold text-slate-500 uppercase">Alerts</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{systemStats.alertsToday}</p>
                    <p className="text-xs text-red-600 mt-1">3 critical</p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <TrendingUp className="w-5 h-5 text-purple-600" />
                        <span className="text-xs font-semibold text-slate-500 uppercase">Avg Usage</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{systemStats.avgConsumption}</p>
                    <p className="text-xs text-green-600 mt-1">↓ 8% vs avg</p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <Activity className="w-5 h-5 text-orange-600" />
                        <span className="text-xs font-semibold text-slate-500 uppercase">Efficiency</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{systemStats.systemEfficiency}%</p>
                    <p className="text-xs text-green-600 mt-1">Excellent</p>
                </div>
            </div>

            {/* Live Flow Monitor */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    Live System Flow Rate
                </h3>
                <div className="h-48 flex items-end justify-between gap-1">
                    {liveData.map((data, i) => (
                        <div key={i} className="flex-1 bg-gradient-to-t from-blue-500 to-blue-300 rounded-t transition-all duration-500"
                             style={{ height: `${(data.flow / 200) * 100}%` }}>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between mt-4 text-sm text-slate-500">
                    <span>Real-time monitoring</span>
                    <span className="font-medium text-blue-600">Current: {liveData[liveData.length - 1]?.flow || 0} gal/min</span>
                </div>
            </div>

            {/* Zone Status */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-800">Distribution Zones</h3>
                    <p className="text-sm text-slate-500">Click on zones to view details or manage</p>
                </div>
                <div className="space-y-3">
                    {zones.map(zone => (
                        <div key={zone.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors border-2 border-transparent hover:border-blue-200">
                            <div className="flex items-center gap-4 flex-1">
                                <MapPin className="w-5 h-5 text-slate-400" />
                                <div className="flex-1">
                                    <p className="font-medium text-slate-800">{zone.name}</p>
                                    <p className="text-sm text-slate-500">{zone.users} users • {zone.usage.toLocaleString()} gal • {Math.round(zone.usage / zone.users)} gal/user</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                {zone.alerts > 0 && (
                                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold animate-pulse">
                                        {zone.alerts} alert{zone.alerts > 1 ? 's' : ''}
                                    </span>
                                )}
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(zone.status)}`}>
                                    {zone.status}
                                </span>
                                <button 
                                    onClick={() => handleViewZoneDetails(zone)}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                                >
                                    <Activity className="w-4 h-4" />
                                    View Details
                                </button>
                                <button 
                                    onClick={() => handleManageZone(zone)}
                                    className="px-4 py-2 bg-slate-600 text-white rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
                                >
                                    Manage
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Alerts */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent System Alerts</h3>
                <div className="space-y-3">
                    {recentAlerts.map(alert => (
                        <div key={alert.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-blue-300 transition-colors">
                            <div className="flex items-center gap-4">
                                <AlertCircle className={`w-5 h-5 ${
                                    alert.severity === 'high' ? 'text-red-600' :
                                    alert.severity === 'medium' ? 'text-orange-600' :
                                    'text-yellow-600'
                                }`} />
                                <div>
                                    <p className="font-medium text-slate-800">{alert.location}</p>
                                    <p className="text-sm text-slate-500">
                                        <span className="font-medium capitalize">{alert.type}</span> • {alert.time} • 
                                        <span className={`ml-1 font-bold ${
                                            alert.severity === 'high' ? 'text-red-600' :
                                            alert.severity === 'medium' ? 'text-orange-600' :
                                            'text-yellow-600'
                                        }`}>
                                            {alert.severity.toUpperCase()}
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <button 
                                onClick={() => handleReviewAlert(alert)}
                                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors flex items-center gap-2"
                            >
                                <Activity className="w-4 h-4" />
                                Review
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
