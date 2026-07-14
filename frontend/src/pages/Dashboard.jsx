import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../App';
import { Droplets, Activity, AlertCircle, TrendingDown, Calendar } from 'lucide-react';

export default function Dashboard() {
    const [usageStats, setUsageStats] = useState({
        totalUsage: 4289,
        flowRate: 1.2,
        activeAlerts: 2
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [liveData, setLiveData] = useState([]);
    const [schedules, setSchedules] = useState([
        {
            id: 1,
            type: 'water-supply',
            title: '💧 Water Supply Tomorrow',
            date: 'Tomorrow',
            time: '6:00 AM - 8:00 PM',
            zone: 'All zones'
        },
        {
            id: 2,
            type: 'maintenance',
            title: '🔧 Maintenance Scheduled',
            date: 'March 10',
            time: '9:00 AM - 3:00 PM',
            zone: 'Zone C'
        }
    ]);
    const [showAddScheduleForm, setShowAddScheduleForm] = useState(false);
    const [newSchedule, setNewSchedule] = useState({
        type: 'water-supply',
        title: '',
        date: '',
        time: '',
        zone: ''
    });

    useEffect(() => {
        // Fetch real data from the backend API
        const fetchDashboardData = async () => {
            try {
                console.log(`Connecting to backend at: ${API_BASE_URL}/api/usage`);
                const response = await fetch(`${API_BASE_URL}/api/usage`);
                
                if (!response.ok) {
                    throw new Error(`Backend error: ${response.status} ${response.statusText}`);
                }
                
                const data = await response.json();
                console.log("✓ Backend connection successful:", data.message);

                // Simulate network loading
                setTimeout(() => setLoading(false), 800);
            } catch (error) {
                console.error("✗ Error connecting to backend:", error.message);
                setError(error.message);
                setLoading(false);
            }
        };

        fetchDashboardData();

        // Live data simulation - updates every 3 seconds
        const interval = setInterval(() => {
            const newFlowRate = (Math.random() * 2 + 0.5).toFixed(1);
            setUsageStats(prev => ({
                ...prev,
                flowRate: parseFloat(newFlowRate),
                totalUsage: prev.totalUsage + Math.floor(Math.random() * 5)
            }));

            setLiveData(prev => {
                const newData = [...prev, parseFloat(newFlowRate)];
                return newData.slice(-20); // Keep last 20 data points
            });
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const handleViewAlert = (alertType, alertMessage) => {
        console.log('Viewing alert:', alertType, alertMessage);
        
        const message = `🚨 Alert Details\n\n` +
              `${alertMessage}\n\n` +
              `Actions Available:\n` +
              `• View detailed analytics\n` +
              `• Dispatch field team\n` +
              `• Send notifications\n` +
              `• Generate report\n\n` +
              `Navigate to Leak Detection or Notifications page for more details.`;
        
        window.alert(message);
    };

    const handleViewSchedule = (schedule) => {
        console.log('Viewing schedule:', schedule);
        
        let message = '';
        
        if (schedule.type === 'water-supply') {
            message = `💧 Water Supply Schedule\n\n` +
                  `Date: ${schedule.date}\n` +
                  `Time: ${schedule.time}\n` +
                  `Zone: ${schedule.zone}\n\n` +
                  `Reminders:\n` +
                  `✓ SMS notification sent\n` +
                  `✓ Email notification sent\n` +
                  `✓ Dashboard alert active\n\n` +
                  `Please plan your water usage accordingly.`;
        } else if (schedule.type === 'maintenance') {
            message = `🔧 Maintenance Schedule\n\n` +
                  `Date: ${schedule.date}\n` +
                  `Time: ${schedule.time}\n` +
                  `Zone: ${schedule.zone}\n\n` +
                  `Work Details:\n` +
                  `• Valve inspection\n` +
                  `• Pressure testing\n` +
                  `• Leak detection scan\n` +
                  `• System calibration\n\n` +
                  `Water supply may be temporarily interrupted.`;
        }
        
        window.alert(message);
    };

    const handleAddSchedule = () => {
        console.log('Opening add schedule form');
        setShowAddScheduleForm(true);
    };

    const handleSaveSchedule = () => {
        console.log('Saving new schedule:', newSchedule);
        
        if (!newSchedule.title || !newSchedule.date || !newSchedule.time || !newSchedule.zone) {
            window.alert('⚠️ Please fill in all fields');
            return;
        }
        
        const scheduleToAdd = {
            id: Date.now(),
            type: newSchedule.type,
            title: newSchedule.title,
            date: newSchedule.date,
            time: newSchedule.time,
            zone: newSchedule.zone
        };
        
        setSchedules(prev => [...prev, scheduleToAdd]);
        
        // Reset form
        setNewSchedule({
            type: 'water-supply',
            title: '',
            date: '',
            time: '',
            zone: ''
        });
        setShowAddScheduleForm(false);
        
        window.alert('✓ Schedule added successfully!');
    };

    const handleCancelSchedule = () => {
        console.log('Canceling add schedule');
        setNewSchedule({
            type: 'water-supply',
            title: '',
            date: '',
            time: '',
            zone: ''
        });
        setShowAddScheduleForm(false);
    };

    const handleDeleteSchedule = (id) => {
        console.log('Deleting schedule:', id);
        const confirmed = window.confirm('Are you sure you want to delete this schedule?');
        if (confirmed) {
            setSchedules(prev => prev.filter(s => s.id !== id));
            window.alert('✓ Schedule deleted successfully!');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">System Overview</h2>
                    <p className="text-slate-500 mt-1">Real-time water analytics from your sensors.</p>
                </div>
                <div className="flex space-x-3 text-sm">
                    <span className="flex items-center text-green-600 font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                        System Online
                    </span>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Usage</h3>
                        <span className="px-2.5 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">-12%</span>
                    </div>
                    <div className="flex items-baseline space-x-2">
                        <Droplets className="w-8 h-8 text-blue-500 mr-2" />
                        <p className="text-4xl font-bold text-slate-800 tracking-tight">{usageStats.totalUsage.toLocaleString()}</p>
                        <span className="text-lg text-slate-500 font-medium">gal</span>
                    </div>
                    <p className="text-sm text-slate-400 mt-2">vs. last month</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Current Flow</h3>
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full">Live</span>
                    </div>
                    <div className="flex items-baseline space-x-2">
                        <Activity className="w-8 h-8 text-green-500 mr-2 animate-pulse" />
                        <p className="text-4xl font-bold text-slate-800 tracking-tight">{usageStats.flowRate}</p>
                        <span className="text-lg text-slate-500 font-medium">gal/min</span>
                    </div>
                    <p className="text-sm text-slate-400 mt-2">Main Valve Sensor</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Active Alerts</h3>
                        <span className="px-2.5 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">Action needed</span>
                    </div>
                    <div className="flex items-baseline space-x-2">
                        <AlertCircle className="w-8 h-8 text-red-500 mr-2" />
                        <p className="text-4xl font-bold text-red-500 tracking-tight">{usageStats.activeAlerts}</p>
                        <span className="text-lg text-slate-500 font-medium">warnings</span>
                    </div>
                    <p className="text-sm text-slate-400 mt-2">Check Leak Detection</p>
                </div>
            </div>

            {/* Live Chart */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-blue-600" />
                        Live Flow Rate Monitor
                    </h2>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        LIVE
                    </span>
                </div>
                <div className="h-64 flex items-end justify-between gap-1">
                    {liveData.length > 0 ? (
                        liveData.map((value, i) => (
                            <div 
                                key={i} 
                                className="flex-1 bg-gradient-to-t from-blue-500 to-blue-300 rounded-t transition-all duration-500"
                                style={{ height: `${(value / 3) * 100}%` }}
                            ></div>
                        ))
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-slate-400">
                            Initializing live data...
                        </div>
                    )}
                </div>
                <div className="flex justify-between mt-4 text-sm text-slate-500">
                    <span>Updates every 3 seconds</span>
                    <span className="font-medium text-blue-600">Current: {usageStats.flowRate} gal/min</span>
                </div>
            </div>

            {/* Quick Actions & Notifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-2xl border border-red-200">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-red-600" />
                        Recent Alerts
                    </h3>
                    <div className="space-y-3">
                        <button
                            onClick={() => handleViewAlert('leak', '⚠ Leak detected in Pipeline Zone B')}
                            className="w-full bg-white p-4 rounded-xl border border-red-200 hover:border-red-400 hover:shadow-md transition-all text-left"
                        >
                            <p className="font-medium text-red-700">⚠ Leak detected in Pipeline Zone B</p>
                            <p className="text-sm text-slate-600 mt-1">2 hours ago • Click to view details</p>
                        </button>
                        <button
                            onClick={() => handleViewAlert('usage', '📊 Abnormal usage in Household #204')}
                            className="w-full bg-white p-4 rounded-xl border border-orange-200 hover:border-orange-400 hover:shadow-md transition-all text-left"
                        >
                            <p className="font-medium text-orange-700">📊 Abnormal usage in Household #204</p>
                            <p className="text-sm text-slate-600 mt-1">5 hours ago • Click to view details</p>
                        </button>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-blue-600" />
                            Upcoming Schedule
                        </h3>
                        <button
                            onClick={handleAddSchedule}
                            className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors"
                        >
                            + Add
                        </button>
                    </div>
                    
                    {showAddScheduleForm && (
                        <div className="mb-4 bg-white p-4 rounded-xl border-2 border-blue-400 shadow-lg">
                            <h4 className="font-semibold text-slate-800 mb-3">Add New Schedule</h4>
                            
                            <div className="space-y-3">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                                    <select
                                        value={newSchedule.type}
                                        onChange={(e) => setNewSchedule({...newSchedule, type: e.target.value})}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="water-supply">💧 Water Supply</option>
                                        <option value="maintenance">🔧 Maintenance</option>
                                        <option value="emergency">🚨 Emergency</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                                    <input
                                        type="text"
                                        value={newSchedule.title}
                                        onChange={(e) => setNewSchedule({...newSchedule, title: e.target.value})}
                                        placeholder="e.g., Water Supply Schedule"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                                    <input
                                        type="date"
                                        value={newSchedule.date}
                                        onChange={(e) => setNewSchedule({...newSchedule, date: e.target.value})}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                                    <input
                                        type="text"
                                        value={newSchedule.time}
                                        onChange={(e) => setNewSchedule({...newSchedule, time: e.target.value})}
                                        placeholder="e.g., 6:00 AM - 8:00 PM"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Zone</label>
                                    <input
                                        type="text"
                                        value={newSchedule.zone}
                                        onChange={(e) => setNewSchedule({...newSchedule, zone: e.target.value})}
                                        placeholder="e.g., Zone A, All zones"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                                
                                <div className="flex gap-2 pt-2">
                                    <button
                                        onClick={handleSaveSchedule}
                                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                                    >
                                        Save Schedule
                                    </button>
                                    <button
                                        onClick={handleCancelSchedule}
                                        className="flex-1 px-4 py-2 bg-slate-600 text-white rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    <div className="space-y-3">
                        {schedules.length === 0 ? (
                            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
                                <Calendar className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                                <p className="text-slate-500 text-sm">No schedules yet. Click + Add to create one.</p>
                            </div>
                        ) : (
                            schedules.map(schedule => (
                                <div key={schedule.id} className="relative group">
                                    <button
                                        onClick={() => handleViewSchedule(schedule)}
                                        className={`w-full bg-white p-4 rounded-xl border hover:shadow-md transition-all text-left ${
                                            schedule.type === 'water-supply' ? 'border-blue-200 hover:border-blue-400' :
                                            schedule.type === 'maintenance' ? 'border-cyan-200 hover:border-cyan-400' :
                                            'border-red-200 hover:border-red-400'
                                        }`}
                                    >
                                        <p className={`font-medium ${
                                            schedule.type === 'water-supply' ? 'text-blue-700' :
                                            schedule.type === 'maintenance' ? 'text-cyan-700' :
                                            'text-red-700'
                                        }`}>
                                            {schedule.title}
                                        </p>
                                        <p className="text-sm text-slate-600 mt-1">
                                            {schedule.date} • {schedule.time}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-1">
                                            Zone: {schedule.zone}
                                        </p>
                                    </button>
                                    <button
                                        onClick={() => handleDeleteSchedule(schedule.id)}
                                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 bg-red-600 text-white rounded text-xs font-medium hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
