import { Outlet, Link, useLocation } from 'react-router-dom';
import { Droplet, LayoutDashboard, Bell, Settings, LogOut, BarChart3, AlertTriangle, Shield, BellRing, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
    const location = useLocation();
    const { logout } = useAuth();

    const handleLogout = async () => {
        try {
            // Check if in demo mode
            const demoUser = localStorage.getItem('demoUser');
            if (demoUser) {
                localStorage.removeItem('demoUser');
                window.location.href = '/login';
                return;
            }
            
            await logout();
        } catch (error) {
            console.error('Failed to log out', error);
        }
    };

    const navItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Analytics', path: '/analytics', icon: BarChart3 },
        { name: 'Leak Detection', path: '/leak-detection', icon: AlertTriangle },
        { name: 'My Alerts', path: '/alerts', icon: BellRing },
        { name: 'Auto-Alert Monitor', path: '/auto-alerts', icon: Activity },
        { name: 'Admin Panel', path: '/admin', icon: Shield },
        { name: 'Notifications', path: '/notifications', icon: Bell },
        { name: 'Settings', path: '/settings', icon: Settings },
    ];

    return (
        <div className="flex h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm z-10">
                <div className="h-16 flex items-center px-6 border-b border-slate-100">
                    <Droplet className="w-6 h-6 text-blue-500 mr-3" />
                    <span className="text-xl font-bold font-sans text-slate-800 tracking-tight">AquaSense</span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Menu</div>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive
                                    ? 'bg-blue-50 text-blue-700 font-medium shadow-sm border border-blue-100/50'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-200 bg-slate-50/50">
                    <button onClick={handleLogout} className="flex items-center space-x-3 text-slate-600 hover:text-red-600 hover:bg-red-50 w-full px-3 py-2.5 rounded-lg transition-colors border border-transparent">
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Sign out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
                    <h1 className="text-xl font-semibold text-slate-800">
                        {navItems.find(item => item.path === location.pathname)?.name || 'Overview'}
                    </h1>
                    <div className="flex items-center space-x-4">
                        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-100">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-medium shadow-sm">
                            M
                        </div>
                    </div>
                </header>
                <div className="flex-1 overflow-auto p-8 max-w-7xl mx-auto w-full">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
