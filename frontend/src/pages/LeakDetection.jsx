import { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, MapPin, Activity, Zap } from 'lucide-react';
import { API_BASE_URL } from '../App';

export default function LeakDetection() {
    const [leaks, setLeaks] = useState([]);
    const [isSimulating, setIsSimulating] = useState(false);
    const [aiStatus, setAiStatus] = useState('monitoring');
    const [predictions, setPredictions] = useState([]);
    const [showPredictions, setShowPredictions] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [settings, setSettings] = useState({
        flowRateThresholds: {
            normal: { min: 0, max: 50 },
            warning: { min: 50, max: 100 },
            critical: { min: 100, max: 999 }
        },
        alertSensitivity: 'medium',
        predictionWindow: 48
    });

    useEffect(() => {
        // Initial leak data
        setLeaks([
            {
                id: 1,
                location: 'Pipeline Zone B',
                severity: 'high',
                flowRate: 5.8,
                detected: '2 hours ago',
                status: 'active'
            },
            {
                id: 2,
                location: 'Household ID 204',
                severity: 'medium',
                flowRate: 2.3,
                detected: '5 hours ago',
                status: 'investigating'
            }
        ]);

        // Fetch alert history from backend
        fetchAlertHistory();

        // Poll for new alerts every 15 seconds
        const pollInterval = setInterval(() => {
            fetchAlertHistory();
        }, 15000);

        // Fetch predictions from backend
        fetchPredictions();
        fetchSettings();

        // Poll for predictions every 30 seconds
        const predictionInterval = setInterval(() => {
            fetchPredictions();
        }, 30000);

        return () => {
            clearInterval(pollInterval);
            clearInterval(predictionInterval);
        };
    }, []);

    const fetchPredictions = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/analysis/predictions`);
            if (response.ok) {
                const data = await response.json();
                setPredictions(data.predictions || []);
                console.log('✓ Predictions fetched:', data.predictions?.length || 0);
            }
        } catch (error) {
            console.log('Could not fetch predictions:', error.message);
        }
    };

    const fetchSettings = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/analysis/settings`);
            if (response.ok) {
                const data = await response.json();
                setSettings(data);
                console.log('✓ Settings fetched');
            }
        } catch (error) {
            console.log('Could not fetch settings:', error.message);
        }
    };

    const handleSaveSettings = async () => {
        console.log('Saving settings:', settings);
        
        try {
            const response = await fetch(`${API_BASE_URL}/api/analysis/settings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings)
            });
            
            if (response.ok) {
                const data = await response.json();
                window.alert('✓ Settings saved successfully!\n\nPredictions will be regenerated with new parameters.');
                setShowSettings(false);
                // Refresh predictions
                setTimeout(() => fetchPredictions(), 2000);
            } else {
                throw new Error('Failed to save settings');
            }
        } catch (error) {
            console.error('Error saving settings:', error);
            window.alert('⚠️ Could not save settings. Backend may be offline.\n\nSettings saved locally only.');
        }
    };

    const fetchAlertHistory = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/notifications/history?limit=10`);
            if (response.ok) {
                const data = await response.json();
                if (data.alerts && data.alerts.length > 0) {
                    // Convert backend alerts to frontend format
                    const backendLeaks = data.alerts
                        .filter(alert => alert.type === 'leak')
                        .map(alert => ({
                            id: alert.id,
                            location: alert.location,
                            severity: alert.severity,
                            flowRate: parseFloat(alert.flowRate),
                            detected: getTimeAgo(alert.detected),
                            status: alert.status
                        }));
                    
                    // Merge with existing leaks (avoid duplicates)
                    setLeaks(prev => {
                        const existingIds = prev.map(l => l.id);
                        const newLeaks = backendLeaks.filter(l => !existingIds.includes(l.id));
                        return [...newLeaks, ...prev];
                    });
                }
            }
        } catch (error) {
            console.log('Could not fetch alert history:', error.message);
        }
    };

    const getTimeAgo = (timestamp) => {
        const now = new Date();
        const then = new Date(timestamp);
        const diffMs = now - then;
        const diffMins = Math.floor(diffMs / 60000);
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
        
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        
        const diffDays = Math.floor(diffHours / 24);
        return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    };

    const simulateLeak = async () => {
        setIsSimulating(true);
        setAiStatus('analyzing');

        // Simulate AI detection delay
        setTimeout(() => {
            const newLeak = {
                id: Date.now(),
                location: `Zone ${String.fromCharCode(65 + Math.floor(Math.random() * 5))}`,
                severity: Math.random() > 0.5 ? 'high' : 'medium',
                flowRate: (Math.random() * 8 + 1).toFixed(1),
                detected: 'Just now',
                status: 'active'
            };
            
            setLeaks(prev => [newLeak, ...prev]);
            setAiStatus('alert');
            setIsSimulating(false);

            // Send notification
            fetch(`${API_BASE_URL}/api/notifications/leak`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newLeak)
            }).catch(err => console.log('Notification simulation:', err.message));

            // Reset AI status
            setTimeout(() => setAiStatus('monitoring'), 3000);
        }, 2000);
    };

    const getSeverityColor = (severity) => {
        switch(severity) {
            case 'high': return 'text-red-600 bg-red-100 border-red-200';
            case 'medium': return 'text-orange-600 bg-orange-100 border-orange-200';
            case 'low': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
            default: return 'text-slate-600 bg-slate-100 border-slate-200';
        }
    };

    const handleInvestigate = (leakId, location) => {
        console.log('Investigating leak:', leakId, location);
        
        // Update leak status to investigating
        setLeaks(prev => prev.map(leak => 
            leak.id === leakId ? { ...leak, status: 'investigating' } : leak
        ));
        
        // Show alert with investigation details
        alert(`🔍 Investigation Started\n\nLocation: ${location}\nLeak ID: ${leakId}\n\nA technician has been dispatched to investigate this leak.\n\nYou will receive updates via SMS and email.`);
    };

    const handleDismiss = (leakId, location) => {
        console.log('Dismissing leak:', leakId, location);
        
        // Confirm before dismissing
        const confirmed = window.confirm(`Are you sure you want to dismiss this leak alert?\n\nLocation: ${location}\n\nThis will remove the alert from your dashboard.`);
        
        if (confirmed) {
            // Remove leak from list
            setLeaks(prev => prev.filter(leak => leak.id !== leakId));
            
            // Show success message
            alert(`✓ Alert Dismissed\n\nThe leak alert for ${location} has been removed from your dashboard.`);
        }
    };

    const showAICapabilityDetails = (capability) => {
        if (capability === 'Predictive Analysis') {
            // Show predictions panel
            setShowPredictions(true);
            return;
        }
        
        const details = {
            'Pattern Recognition': {
                title: '🧠 Pattern Recognition',
                description: 'Our AI system uses advanced machine learning algorithms to identify abnormal water flow patterns in real-time.',
                features: [
                    '• Analyzes flow data from all sensors 24/7',
                    '• Detects deviations from normal patterns',
                    '• Learns from historical data',
                    '• 99.2% accuracy rate',
                    '• Response time: < 30 seconds'
                ]
            },
            'Auto Alerts': {
                title: '🔔 Auto Alerts',
                description: 'Instant multi-channel notifications ensure rapid response to detected anomalies.',
                features: [
                    '• SMS alerts to registered users',
                    '• Email notifications with details',
                    '• Dashboard real-time updates',
                    '• Mobile app push notifications',
                    '• Average response time: 5 minutes'
                ]
            }
        };

        const info = details[capability];
        if (info) {
            const message = `${info.title}\n\n${info.description}\n\n${info.features.join('\n')}\n\n✓ This feature is currently active and monitoring your system.`;
            window.alert(message);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Leak Detection System</h2>
                    <p className="text-slate-500 mt-1">AI-powered anomaly detection and monitoring</p>
                </div>
                <button 
                    onClick={simulateLeak}
                    disabled={isSimulating}
                    className="px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {isSimulating ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                            Simulating...
                        </>
                    ) : (
                        <>
                            <Zap className="w-4 h-4" />
                            Simulate Leak
                        </>
                    )}
                </button>
            </div>

            {/* AI Status Panel */}
            <div className={`p-6 rounded-2xl border-2 transition-all ${
                aiStatus === 'alert' 
                    ? 'bg-red-50 border-red-300' 
                    : aiStatus === 'analyzing'
                    ? 'bg-yellow-50 border-yellow-300'
                    : 'bg-green-50 border-green-300'
            }`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            aiStatus === 'alert' 
                                ? 'bg-red-200' 
                                : aiStatus === 'analyzing'
                                ? 'bg-yellow-200'
                                : 'bg-green-200'
                        }`}>
                            {aiStatus === 'alert' ? (
                                <AlertTriangle className="w-6 h-6 text-red-700" />
                            ) : aiStatus === 'analyzing' ? (
                                <Activity className="w-6 h-6 text-yellow-700 animate-pulse" />
                            ) : (
                                <CheckCircle className="w-6 h-6 text-green-700" />
                            )}
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-slate-800">
                                {aiStatus === 'alert' ? '⚠️ Anomaly Detected!' : 
                                 aiStatus === 'analyzing' ? '🔍 Analyzing Flow Patterns...' : 
                                 '✓ AI System Active'}
                            </h3>
                            <p className="text-sm text-slate-600">
                                {aiStatus === 'alert' ? 'Abnormal water flow detected - immediate attention required' : 
                                 aiStatus === 'analyzing' ? 'Processing sensor data from all zones' : 
                                 'Monitoring 24/7 for unusual patterns'}
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-bold text-slate-800">{leaks.length}</p>
                        <p className="text-sm text-slate-500">Active Alerts</p>
                    </div>
                </div>
            </div>

            {/* Leak Alerts */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-800">Detected Leaks & Anomalies</h3>
                
                {leaks.length === 0 ? (
                    <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <p className="text-lg font-medium text-slate-700">No leaks detected</p>
                        <p className="text-slate-500 mt-2">All systems operating normally</p>
                    </div>
                ) : (
                    leaks.map(leak => (
                        <div key={leak.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between">
                                <div className="flex items-start gap-4 flex-1">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                        leak.severity === 'high' ? 'bg-red-100' : 'bg-orange-100'
                                    }`}>
                                        <AlertTriangle className={`w-6 h-6 ${
                                            leak.severity === 'high' ? 'text-red-600' : 'text-orange-600'
                                        }`} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h4 className="text-lg font-semibold text-slate-800">{leak.location}</h4>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase border ${getSeverityColor(leak.severity)}`}>
                                                {leak.severity}
                                            </span>
                                            {leak.status === 'investigating' && (
                                                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-blue-100 text-blue-700 border border-blue-200">
                                                    🔍 Investigating
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-6 text-sm text-slate-600">
                                            <span className="flex items-center gap-2">
                                                <Activity className="w-4 h-4" />
                                                Flow: {leak.flowRate} gal/min
                                            </span>
                                            <span className="flex items-center gap-2">
                                                <MapPin className="w-4 h-4" />
                                                {leak.location}
                                            </span>
                                            <span>Detected: {leak.detected}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button 
                                        onClick={() => handleInvestigate(leak.id, leak.location)}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                                    >
                                        <Activity className="w-4 h-4" />
                                        Investigate
                                    </button>
                                    <button 
                                        onClick={() => handleDismiss(leak.id, leak.location)}
                                        className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors"
                                    >
                                        Dismiss
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* AI Analytics Info */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-2xl border border-purple-200">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">🤖 AI Detection Capabilities</h3>
                <p className="text-sm text-slate-600 mb-4">Click on any capability to learn more</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                        onClick={() => showAICapabilityDetails('Pattern Recognition')}
                        className="bg-white/80 hover:bg-white p-4 rounded-xl text-left transition-all hover:shadow-lg hover:scale-105 border-2 border-transparent hover:border-purple-300 cursor-pointer"
                    >
                        <p className="font-medium text-slate-700 mb-1 flex items-center gap-2">
                            🧠 Pattern Recognition
                        </p>
                        <p className="text-sm text-slate-600">Identifies abnormal flow patterns in real-time</p>
                        <p className="text-xs text-purple-600 mt-2 font-medium">Click to learn more →</p>
                    </button>
                    <button
                        onClick={() => showAICapabilityDetails('Predictive Analysis')}
                        className="bg-white/80 hover:bg-white p-4 rounded-xl text-left transition-all hover:shadow-lg hover:scale-105 border-2 border-transparent hover:border-purple-300 cursor-pointer"
                    >
                        <p className="font-medium text-slate-700 mb-1 flex items-center gap-2">
                            🔮 Custom Analysis
                        </p>
                        <p className="text-sm text-slate-600">View AI predictions for next 48 hours</p>
                        <p className="text-xs text-purple-600 mt-2 font-medium">
                            {predictions.length > 0 ? `${predictions.length} predictions available →` : 'Click to view →'}
                        </p>
                    </button>
                    <button
                        onClick={() => showAICapabilityDetails('Auto Alerts')}
                        className="bg-white/80 hover:bg-white p-4 rounded-xl text-left transition-all hover:shadow-lg hover:scale-105 border-2 border-transparent hover:border-purple-300 cursor-pointer"
                    >
                        <p className="font-medium text-slate-700 mb-1 flex items-center gap-2">
                            🔔 Auto Alerts
                        </p>
                        <p className="text-sm text-slate-600">Instant notifications to users and authorities</p>
                        <p className="text-xs text-purple-600 mt-2 font-medium">Click to learn more →</p>
                    </button>
                </div>
            </div>

            {/* Predictions Panel */}
            {showPredictions && (
                <div className="bg-white p-6 rounded-2xl border-2 border-purple-400 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            🔮 Predictive Analysis Results
                        </h3>
                        <div className="flex gap-2">
                            <button
                                onClick={() => {
                                    setShowSettings(true);
                                    fetchSettings();
                                }}
                                className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                            >
                                ⚙️ Settings
                            </button>
                            <button
                                onClick={() => setShowPredictions(false)}
                                className="px-3 py-1 bg-slate-600 text-white rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                    
                    {predictions.length === 0 ? (
                        <div className="text-center py-8">
                            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                            <p className="text-lg font-medium text-slate-700">No Predictions</p>
                            <p className="text-slate-500 mt-2">System is operating normally. No issues predicted in the next 48 hours.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <div className="grid grid-cols-3 gap-4 mb-4">
                                <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                                    <p className="text-sm text-slate-600">High Risk</p>
                                    <p className="text-2xl font-bold text-red-600">
                                        {predictions.filter(p => p.riskLevel === 'high').length}
                                    </p>
                                </div>
                                <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                                    <p className="text-sm text-slate-600">Medium Risk</p>
                                    <p className="text-2xl font-bold text-orange-600">
                                        {predictions.filter(p => p.riskLevel === 'medium').length}
                                    </p>
                                </div>
                                <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                                    <p className="text-sm text-slate-600">Low Risk</p>
                                    <p className="text-2xl font-bold text-yellow-600">
                                        {predictions.filter(p => p.riskLevel === 'low').length}
                                    </p>
                                </div>
                            </div>
                            
                            {predictions.map(prediction => (
                                <div key={prediction.id} className={`p-4 rounded-xl border-2 ${
                                    prediction.riskLevel === 'high' ? 'bg-red-50 border-red-300' :
                                    prediction.riskLevel === 'medium' ? 'bg-orange-50 border-orange-300' :
                                    'bg-yellow-50 border-yellow-300'
                                }`}>
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                                                    prediction.riskLevel === 'high' ? 'bg-red-200 text-red-800' :
                                                    prediction.riskLevel === 'medium' ? 'bg-orange-200 text-orange-800' :
                                                    'bg-yellow-200 text-yellow-800'
                                                }`}>
                                                    {prediction.riskLevel} RISK
                                                </span>
                                                <span className="text-sm font-medium text-slate-700">
                                                    In {prediction.hoursAhead} hours
                                                </span>
                                                <span className="text-sm text-slate-500">
                                                    {prediction.confidence}% confidence
                                                </span>
                                            </div>
                                            <p className="font-semibold text-slate-800 mb-1">
                                                📍 {prediction.location}
                                            </p>
                                            <p className="text-sm text-slate-600 mb-2">
                                                Predicted Flow: {prediction.predictedFlowRate} gal/min • Type: {prediction.type.replace('_', ' ')}
                                            </p>
                                            <p className="text-sm text-slate-700 bg-white/50 p-2 rounded">
                                                💡 {prediction.recommendation}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Settings Panel */}
            {showSettings && (
                <div className="bg-white p-6 rounded-2xl border-2 border-blue-400 shadow-lg">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            ⚙️ Custom Analysis Settings
                        </h3>
                        <button
                            onClick={() => setShowSettings(false)}
                            className="px-3 py-1 bg-slate-600 text-white rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
                        >
                            Close
                        </button>
                    </div>

                    <div className="space-y-6">
                        {/* Flow Rate Thresholds */}
                        <div className="bg-slate-50 p-4 rounded-xl">
                            <h4 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                💧 Flow Rate Thresholds (gal/min)
                            </h4>
                            
                            <div className="space-y-4">
                                {/* Normal Range */}
                                <div className="bg-white p-4 rounded-lg border border-green-200">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        ✅ Normal Range
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-xs text-slate-600 mb-1">Min</label>
                                            <input
                                                type="number"
                                                value={settings.flowRateThresholds.normal.min}
                                                onChange={(e) => setSettings({
                                                    ...settings,
                                                    flowRateThresholds: {
                                                        ...settings.flowRateThresholds,
                                                        normal: { ...settings.flowRateThresholds.normal, min: parseInt(e.target.value) }
                                                    }
                                                })}
                                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-slate-600 mb-1">Max</label>
                                            <input
                                                type="number"
                                                value={settings.flowRateThresholds.normal.max}
                                                onChange={(e) => setSettings({
                                                    ...settings,
                                                    flowRateThresholds: {
                                                        ...settings.flowRateThresholds,
                                                        normal: { ...settings.flowRateThresholds.normal, max: parseInt(e.target.value) }
                                                    }
                                                })}
                                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Warning Range */}
                                <div className="bg-white p-4 rounded-lg border border-orange-200">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        ⚠️ Warning Range
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-xs text-slate-600 mb-1">Min</label>
                                            <input
                                                type="number"
                                                value={settings.flowRateThresholds.warning.min}
                                                onChange={(e) => setSettings({
                                                    ...settings,
                                                    flowRateThresholds: {
                                                        ...settings.flowRateThresholds,
                                                        warning: { ...settings.flowRateThresholds.warning, min: parseInt(e.target.value) }
                                                    }
                                                })}
                                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-slate-600 mb-1">Max</label>
                                            <input
                                                type="number"
                                                value={settings.flowRateThresholds.warning.max}
                                                onChange={(e) => setSettings({
                                                    ...settings,
                                                    flowRateThresholds: {
                                                        ...settings.flowRateThresholds,
                                                        warning: { ...settings.flowRateThresholds.warning, max: parseInt(e.target.value) }
                                                    }
                                                })}
                                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Critical Range */}
                                <div className="bg-white p-4 rounded-lg border border-red-200">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        🚨 Critical Range
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-xs text-slate-600 mb-1">Min</label>
                                            <input
                                                type="number"
                                                value={settings.flowRateThresholds.critical.min}
                                                onChange={(e) => setSettings({
                                                    ...settings,
                                                    flowRateThresholds: {
                                                        ...settings.flowRateThresholds,
                                                        critical: { ...settings.flowRateThresholds.critical, min: parseInt(e.target.value) }
                                                    }
                                                })}
                                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-slate-600 mb-1">Max</label>
                                            <input
                                                type="number"
                                                value={settings.flowRateThresholds.critical.max}
                                                onChange={(e) => setSettings({
                                                    ...settings,
                                                    flowRateThresholds: {
                                                        ...settings.flowRateThresholds,
                                                        critical: { ...settings.flowRateThresholds.critical, max: parseInt(e.target.value) }
                                                    }
                                                })}
                                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Alert Sensitivity */}
                        <div className="bg-slate-50 p-4 rounded-xl">
                            <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                                🎯 Alert Sensitivity
                            </h4>
                            <select
                                value={settings.alertSensitivity}
                                onChange={(e) => setSettings({ ...settings, alertSensitivity: e.target.value })}
                                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
                            >
                                <option value="low">Low - Major anomalies only</option>
                                <option value="medium">Medium - Standard detection (Recommended)</option>
                                <option value="high">High - All deviations</option>
                            </select>
                            <p className="text-xs text-slate-500 mt-2">
                                {settings.alertSensitivity === 'low' && '• Fewer alerts, only critical issues detected'}
                                {settings.alertSensitivity === 'medium' && '• Balanced detection, recommended for most users'}
                                {settings.alertSensitivity === 'high' && '• More alerts, catches minor deviations'}
                            </p>
                        </div>

                        {/* Prediction Window */}
                        <div className="bg-slate-50 p-4 rounded-xl">
                            <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                                ⏰ Prediction Time Window
                            </h4>
                            <div className="flex items-center gap-4">
                                <input
                                    type="range"
                                    min="12"
                                    max="72"
                                    step="6"
                                    value={settings.predictionWindow}
                                    onChange={(e) => setSettings({ ...settings, predictionWindow: parseInt(e.target.value) })}
                                    className="flex-1"
                                />
                                <span className="text-2xl font-bold text-blue-600 min-w-[80px] text-right">
                                    {settings.predictionWindow}h
                                </span>
                            </div>
                            <div className="flex justify-between text-xs text-slate-500 mt-2">
                                <span>12 hours</span>
                                <span>72 hours</span>
                            </div>
                            <p className="text-xs text-slate-600 mt-2">
                                Predictions will forecast potential issues for the next {settings.predictionWindow} hours
                            </p>
                        </div>

                        {/* Save Button */}
                        <div className="flex gap-3 pt-4">
                            <button
                                onClick={handleSaveSettings}
                                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                            >
                                <CheckCircle className="w-5 h-5" />
                                Save Settings
                            </button>
                            <button
                                onClick={() => {
                                    fetchSettings();
                                    window.alert('✓ Settings reset to current backend values');
                                }}
                                className="px-6 py-3 bg-slate-600 text-white rounded-lg font-medium hover:bg-slate-700 transition-colors"
                            >
                                Reset
                            </button>
                        </div>

                        {/* Info */}
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                            <p className="text-sm text-blue-800">
                                💡 <strong>Tip:</strong> After saving, predictions will be regenerated with your new parameters. 
                                This may take up to 30 seconds.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
