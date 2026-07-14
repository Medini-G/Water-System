import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplet, Lock, Mail, ArrowRight, User, Phone, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('admin@example.com');
    const [password, setPassword] = useState('password123');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [useDemoMode, setUseDemoMode] = useState(false);

    const { login, signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Demo mode bypass - skip Firebase authentication
        if (useDemoMode) {
            setLoading(true);
            setTimeout(() => {
                console.log('✓ Demo mode: Bypassing Firebase authentication');
                localStorage.setItem('demoUser', JSON.stringify({ email, name: fullName || 'Demo User' }));
                navigate('/');
            }, 500);
            return;
        }
        
        // Validation for registration
        if (!isLogin) {
            if (password !== confirmPassword) {
                setError('Passwords do not match');
                return;
            }
            if (password.length < 6) {
                setError('Password must be at least 6 characters');
                return;
            }
            if (!fullName.trim()) {
                setError('Full name is required');
                return;
            }
        }

        try {
            setError('');
            setLoading(true);
            
            if (isLogin) {
                await login(email, password);
            } else {
                await signup(email, password);
            }
            
            navigate('/');
        } catch (err) {
            console.error('Authentication error:', err);
            
            // If Firebase fails, suggest demo mode
            if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
                setError('Invalid credentials. Try demo mode or create a new account.');
            } else if (err.code === 'auth/email-already-in-use') {
                setError('Email already in use. Please login instead.');
            } else if (err.code === 'auth/network-request-failed') {
                setError('Network error. Try demo mode to continue without authentication.');
            } else {
                setError(isLogin 
                    ? 'Login failed. Try demo mode to continue.' 
                    : 'Registration failed. Try demo mode to continue.'
                );
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDemoLogin = () => {
        setUseDemoMode(true);
        setEmail('demo@example.com');
        setPassword('demo123');
        setError('');
        setTimeout(() => {
            console.log('✓ Demo mode activated');
            localStorage.setItem('demoUser', JSON.stringify({ email: 'demo@example.com', name: 'Demo User' }));
            navigate('/');
        }, 300);
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError('');
        if (!isLogin) {
            // Switching to login - set demo credentials
            setEmail('admin@example.com');
            setPassword('password123');
        } else {
            // Switching to register - clear fields
            setEmail('');
            setPassword('');
            setConfirmPassword('');
            setFullName('');
            setPhone('');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-blue-100/50 blur-3xl"></div>
                <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-cyan-100/50 blur-3xl"></div>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="mx-auto w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 mb-6">
                    <Droplet className="w-10 h-10 text-white" />
                </div>
                <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-slate-900">
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="mt-2 text-center text-sm text-slate-600">
                    {isLogin ? 'Sign in to access your water analytics' : 'Join the smart water management platform'}
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white/80 backdrop-blur-xl py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-2xl sm:px-10 border border-white">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm font-medium border border-red-100 flex items-start">
                                <svg className="w-5 h-5 mr-3 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                {error}
                            </div>
                        )}

                        {/* Registration-only fields */}
                        {!isLogin && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700">Full Name</label>
                                    <div className="mt-2 relative rounded-xl shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <User className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            className="block w-full pl-10 bg-slate-50/50 border border-slate-200 rounded-xl py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all sm:text-sm"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700">Phone Number (Optional)</label>
                                    <div className="mt-2 relative rounded-xl shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Phone className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            className="block w-full pl-10 bg-slate-50/50 border border-slate-200 rounded-xl py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all sm:text-sm"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-slate-700">Email address</label>
                            <div className="mt-2 relative rounded-xl shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full pl-10 bg-slate-50/50 border border-slate-200 rounded-xl py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all sm:text-sm"
                                    placeholder={isLogin ? "admin@example.com" : "your.email@example.com"}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700">Password</label>
                            <div className="mt-2 relative rounded-xl shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full pl-10 bg-slate-50/50 border border-slate-200 rounded-xl py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all sm:text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                            {!isLogin && (
                                <p className="mt-1 text-xs text-slate-500">Must be at least 6 characters</p>
                            )}
                        </div>

                        {/* Confirm Password - Registration only */}
                        {!isLogin && (
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Confirm Password</label>
                                <div className="mt-2 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        type="password"
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="block w-full pl-10 bg-slate-50/50 border border-slate-200 rounded-xl py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all sm:text-sm"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Remember me & Forgot password - Login only */}
                        {isLogin && (
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded" />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600">Remember me</label>
                                </div>
                                <div className="text-sm">
                                    <a href="#" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">Forgot password?</a>
                                </div>
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                {loading ? (isLogin ? 'Signing in...' : 'Creating account...') : (isLogin ? 'Sign in' : 'Create account')}
                                {!loading && <ArrowRight className="ml-2 w-4 h-4" />}
                            </button>
                        </div>

                        {/* Toggle between Login and Register */}
                        <div className="mt-6">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-200" />
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-slate-500">
                                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                                    </span>
                                </div>
                            </div>
                            <div className="mt-4 text-center">
                                <button
                                    type="button"
                                    onClick={toggleMode}
                                    className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                                >
                                    {isLogin ? 'Create new account' : 'Sign in instead'}
                                </button>
                            </div>
                        </div>

                        {/* Demo credentials hint - Login only */}
                        {isLogin && (
                            <div className="mt-4 space-y-3">
                                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                                    <p className="text-xs text-blue-700 text-center">
                                        <span className="font-semibold">Demo:</span> admin@example.com / password123
                                    </p>
                                </div>
                                
                                {/* Demo Mode Button */}
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-200" />
                                    </div>
                                    <div className="relative flex justify-center text-xs">
                                        <span className="px-2 bg-white text-slate-500">Quick Access</span>
                                    </div>
                                </div>
                                
                                <button
                                    type="button"
                                    onClick={handleDemoLogin}
                                    className="w-full flex justify-center items-center py-3 px-4 border-2 border-green-200 rounded-xl shadow-sm text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all"
                                >
                                    <AlertCircle className="mr-2 w-4 h-4" />
                                    Continue in Demo Mode
                                </button>
                                
                                <p className="text-xs text-center text-slate-500">
                                    Demo mode bypasses authentication for testing
                                </p>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
