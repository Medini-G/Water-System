import { useState } from 'react';
import { User, HelpCircle, Bell, Shield, Database, Info } from 'lucide-react';

export default function Settings() {
    const [activeTab, setActiveTab] = useState('profile');
    const [profile, setProfile] = useState({
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        role: 'Administrator',
        zone: 'Zone A'
    });

    console.log('Settings component rendered, activeTab:', activeTab);

    const tabs = [
        { id: 'profile', name: 'Profile', icon: User },
        { id: 'analysis', name: 'Analysis Settings', icon: Database },
        { id: 'notifications', name: 'Notifications', icon: Bell },
        { id: 'security', name: 'Security', icon: Shield },
        { id: 'help', name: 'Help & Support', icon: HelpCircle }
    ];

    const handleSaveProfile = () => {
        console.log('Saving profile:', profile);
        window.alert('✓ Profile updated successfully!');
    };

    return (
        <div className="space-y-6">
            {/* Debug indicator */}
            <div className="bg-green-100 border-2 border-green-500 p-4 rounded-lg">
                <p className="text-green-800 font-bold">✓ Settings Component is Loaded</p>
                <p className="text-green-700 text-sm">Active Tab: {activeTab}</p>
            </div>
            
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Settings</h2>
                <p className="text-slate-500 mt-1">Manage your account and application preferences</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-slate-200 overflow-x-auto">
                {tabs.map(tab => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors whitespace-nowrap ${
                                activeTab === tab.id
                                    ? 'text-blue-600 border-b-2 border-blue-600'
                                    : 'text-slate-500 hover:text-slate-700'
                            }`}
                        >
                            <Icon className="w-4 h-4" />
                            {tab.name}
                        </button>
                    );
                })}
            </div>

            {/* Profile Tab */}
            {activeTab === 'profile' && (
                <div className="space-y-4">
                    {/* Debug indicator for Profile tab */}
                    <div className="bg-blue-100 border-2 border-blue-500 p-3 rounded-lg">
                        <p className="text-blue-800 font-bold">✓ Profile Tab is Active and Rendering</p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
                            <User className="w-5 h-5 text-blue-600" />
                            Profile Information
                        </h3>
                        
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={profile.name}
                                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    value={profile.email}
                                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    value={profile.phone}
                                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Role</label>
                                <select
                                    value={profile.role}
                                    onChange={(e) => setProfile({...profile, role: e.target.value})}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                >
                                    <option>Administrator</option>
                                    <option>Manager</option>
                                    <option>Operator</option>
                                    <option>Viewer</option>
                                </select>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Assigned Zone</label>
                                <select
                                    value={profile.zone}
                                    onChange={(e) => setProfile({...profile, zone: e.target.value})}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                >
                                    <option>Zone A</option>
                                    <option>Zone B</option>
                                    <option>Zone C</option>
                                    <option>Zone D</option>
                                    <option>All Zones</option>
                                </select>
                            </div>
                        </div>
                        
                        <button
                            onClick={handleSaveProfile}
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                        >
                            Save Changes
                        </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Analysis Settings Tab */}
            {activeTab === 'analysis' && (
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <Database className="w-5 h-5 text-blue-600" />
                            Analysis Configuration
                        </h3>
                        
                        <div className="space-y-4">
                            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                                <h4 className="font-semibold text-slate-800 mb-2">Data Collection Interval</h4>
                                <select className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-white">
                                    <option>Every 3 seconds (Real-time)</option>
                                    <option>Every 10 seconds</option>
                                    <option>Every 30 seconds</option>
                                    <option>Every 1 minute</option>
                                </select>
                            </div>
                            
                            <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                                <h4 className="font-semibold text-slate-800 mb-2">Historical Data Retention</h4>
                                <select className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-white">
                                    <option>7 days</option>
                                    <option>30 days</option>
                                    <option>90 days</option>
                                    <option>1 year</option>
                                </select>
                            </div>
                            
                            <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                                <h4 className="font-semibold text-slate-800 mb-2">AI Model Sensitivity</h4>
                                <input type="range" min="1" max="10" defaultValue="5" className="w-full" />
                                <div className="flex justify-between text-xs text-slate-600 mt-2">
                                    <span>Low (1)</span>
                                    <span>Medium (5)</span>
                                    <span>High (10)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200">
                        <h4 className="font-semibold text-slate-800 mb-3">📊 Analysis Features</h4>
                        <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                                <span className="text-slate-700">Enable predictive analysis</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                                <span className="text-slate-700">Pattern recognition</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                                <span className="text-slate-700">Anomaly detection</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
                                <span className="text-slate-700">Advanced machine learning models</span>
                            </label>
                        </div>
                    </div>
                </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-blue-600" />
                        Notification Preferences
                    </h3>
                    
                    <div className="space-y-6">
                        <div>
                            <h4 className="font-semibold text-slate-800 mb-3">Email Notifications</h4>
                            <div className="space-y-2">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                                    <span className="text-slate-700">Leak detection alerts</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                                    <span className="text-slate-700">High usage warnings</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
                                    <span className="text-slate-700">Daily summary reports</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
                                    <span className="text-slate-700">Weekly analytics</span>
                                </label>
                            </div>
                        </div>
                        
                        <div>
                            <h4 className="font-semibold text-slate-800 mb-3">SMS Notifications</h4>
                            <div className="space-y-2">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                                    <span className="text-slate-700">Critical alerts only</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
                                    <span className="text-slate-700">All alerts</span>
                                </label>
                            </div>
                        </div>
                        
                        <div>
                            <h4 className="font-semibold text-slate-800 mb-3">Dashboard Notifications</h4>
                            <div className="space-y-2">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                                    <span className="text-slate-700">Real-time alerts</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                                    <span className="text-slate-700">Sound notifications</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-blue-600" />
                            Security Settings
                        </h3>
                        
                        <div className="space-y-6">
                            <div>
                                <h4 className="font-semibold text-slate-800 mb-3">Change Password</h4>
                                <div className="space-y-3">
                                    <input
                                        type="password"
                                        placeholder="Current Password"
                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg"
                                    />
                                    <input
                                        type="password"
                                        placeholder="New Password"
                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg"
                                    />
                                    <input
                                        type="password"
                                        placeholder="Confirm New Password"
                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg"
                                    />
                                    <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">
                                        Update Password
                                    </button>
                                </div>
                            </div>
                            
                            <div className="border-t border-slate-200 pt-6">
                                <h4 className="font-semibold text-slate-800 mb-3">Two-Factor Authentication</h4>
                                <p className="text-sm text-slate-600 mb-3">Add an extra layer of security to your account</p>
                                <button className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700">
                                    Enable 2FA
                                </button>
                            </div>
                            
                            <div className="border-t border-slate-200 pt-6">
                                <h4 className="font-semibold text-slate-800 mb-3">Active Sessions</h4>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-slate-800">Current Session</p>
                                            <p className="text-sm text-slate-500">Windows • Chrome • 192.168.1.100</p>
                                        </div>
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                                            Active
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Help Tab */}
            {activeTab === 'help' && (
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-blue-600" />
                            Help & Support
                        </h3>
                        
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                                    <h4 className="font-semibold text-slate-800 mb-2">📚 Documentation</h4>
                                    <p className="text-sm text-slate-600 mb-3">
                                        Access comprehensive guides and tutorials
                                    </p>
                                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                                        View Docs →
                                    </button>
                                </div>
                                
                                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                                    <h4 className="font-semibold text-slate-800 mb-2">💬 Contact Support</h4>
                                    <p className="text-sm text-slate-600 mb-3">
                                        Get help from our support team
                                    </p>
                                    <button className="text-green-600 hover:text-green-700 font-medium text-sm">
                                        Contact Us →
                                    </button>
                                </div>
                                
                                <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                                    <h4 className="font-semibold text-slate-800 mb-2">🎥 Video Tutorials</h4>
                                    <p className="text-sm text-slate-600 mb-3">
                                        Watch step-by-step video guides
                                    </p>
                                    <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
                                        Watch Videos →
                                    </button>
                                </div>
                                
                                <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
                                    <h4 className="font-semibold text-slate-800 mb-2">❓ FAQ</h4>
                                    <p className="text-sm text-slate-600 mb-3">
                                        Find answers to common questions
                                    </p>
                                    <button className="text-orange-600 hover:text-orange-700 font-medium text-sm">
                                        View FAQ →
                                    </button>
                                </div>
                            </div>
                            
                            <div className="border-t border-slate-200 pt-6">
                                <h4 className="font-semibold text-slate-800 mb-4">Quick Tips</h4>
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="font-medium text-slate-800">Monitor your dashboard regularly</p>
                                            <p className="text-sm text-slate-600">Check for alerts and anomalies daily</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="font-medium text-slate-800">Set up custom thresholds</p>
                                            <p className="text-sm text-slate-600">Customize alerts based on your needs</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="font-medium text-slate-800">Enable SMS notifications</p>
                                            <p className="text-sm text-slate-600">Get instant alerts for critical issues</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-xl border border-slate-200">
                                <h4 className="font-semibold text-slate-800 mb-2">System Information</h4>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-slate-600">Version</p>
                                        <p className="font-medium text-slate-800">v2.1.0</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-600">Last Updated</p>
                                        <p className="font-medium text-slate-800">March 5, 2026</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-600">License</p>
                                        <p className="font-medium text-slate-800">Enterprise</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-600">Support</p>
                                        <p className="font-medium text-slate-800">24/7 Available</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
