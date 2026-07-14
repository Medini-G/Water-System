export default function Test() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-blue-200">
                    <h1 className="text-4xl font-bold text-green-600 mb-4">✓ Tailwind CSS is Working!</h1>
                    <p className="text-lg text-slate-600 mb-6">If you can see colors, rounded corners, and proper spacing, Tailwind CSS is configured correctly.</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="bg-blue-100 p-4 rounded-lg border-2 border-blue-300">
                            <p className="font-bold text-blue-800">Blue Card</p>
                            <p className="text-sm text-blue-600">Tailwind colors work</p>
                        </div>
                        <div className="bg-green-100 p-4 rounded-lg border-2 border-green-300">
                            <p className="font-bold text-green-800">Green Card</p>
                            <p className="text-sm text-green-600">Spacing works</p>
                        </div>
                        <div className="bg-purple-100 p-4 rounded-lg border-2 border-purple-300">
                            <p className="font-bold text-purple-800">Purple Card</p>
                            <p className="text-sm text-purple-600">Borders work</p>
                        </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-xl">
                        <p className="font-semibold text-slate-800 mb-3">System Check:</p>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-slate-700">
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                React components loading
                            </li>
                            <li className="flex items-center gap-2 text-slate-700">
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                Tailwind CSS working
                            </li>
                            <li className="flex items-center gap-2 text-slate-700">
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                Routing functional
                            </li>
                            <li className="flex items-center gap-2 text-slate-700">
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                PostCSS configured
                            </li>
                        </ul>
                    </div>

                    <div className="mt-6 flex gap-3">
                        <a href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                            Go to Dashboard
                        </a>
                        <a href="/login" className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-300 transition-colors">
                            Go to Login
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
