import { useState, useEffect } from 'react';
import { LineChart, BarChart3, TrendingDown, Droplets } from 'lucide-react';

export default function Analytics() {
    const [timeRange, setTimeRange] = useState('7days');
    const [usageData, setUsageData] = useState([]);
    const [stats, setStats] = useState({
        avgDaily: 142.5,
        peakUsage: 189.3,
        savings: 12.4,
        efficiency: 87
    });

    useEffect(() => {
        // Simulate historical data
        const generateData = () => {
            const days = timeRange === '7days' ? 7 : 30;
            return Array.from({ length: days }, (_, i) => ({
                day: i + 1,
                usage: Math.floor(Math.random() * 100) + 80,
                predicted: Math.floor(Math.random() * 100) + 85
            }));
        };
        setUsageData(generateData());
    }, [timeRange]);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Water Usage Analytics</h2>
                    <p className="text-slate-500 mt-1">Historical consumption patterns and insights</p>
                </div>
                <div className="flex space-x-2">
                    <button 
                        onClick={() => setTimeRange('7days')}
                        className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors ${
                            timeRange === '7days' 
                                ? 'bg-blue-600 text-white' 
                                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                        7 Days
                    </button>
                    <button 
                        onClick={() => setTimeRange('30days')}
                        className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors ${
                            timeRange === '30days' 
                                ? 'bg-blue-600 text-white' 
                                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                        30 Days
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg">
                    <div className="flex items-center justify-between mb-3">
                        <Droplets className="w-8 h-8 opacity-80" />
                        <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">AVG</span>
                    </div>
                    <p className="text-3xl font-bold">{stats.avgDaily}</p>
                    <p className="text-sm opacity-90 mt-1">Gallons/Day</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                        <BarChart3 className="w-8 h-8 text-orange-500" />
                        <span className="text-xs font-semibold bg-orange-100 text-orange-700 px-2 py-1 rounded-full">PEAK</span>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">{stats.peakUsage}</p>
                    <p className="text-sm text-slate-500 mt-1">Gallons/Day</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                        <TrendingDown className="w-8 h-8 text-green-500" />
                        <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-full">SAVED</span>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">{stats.savings}%</p>
                    <p className="text-sm text-slate-500 mt-1">vs Last Month</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                        <LineChart className="w-8 h-8 text-purple-500" />
                        <span className="text-xs font-semibold bg-purple-100 text-purple-700 px-2 py-1 rounded-full">SCORE</span>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">{stats.efficiency}</p>
                    <p className="text-sm text-slate-500 mt-1">Efficiency Score</p>
                </div>
            </div>

            {/* Chart */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-slate-800">Daily Water Consumption</h3>
                    <div className="text-sm text-slate-500">
                        Showing {usageData.length} days
                    </div>
                </div>
                
                {/* Y-axis labels and chart */}
                <div className="flex gap-4">
                    {/* Y-axis */}
                    <div className="flex flex-col justify-between h-80 text-xs text-slate-400 py-2">
                        <span>200</span>
                        <span>150</span>
                        <span>100</span>
                        <span>50</span>
                        <span>0 gal</span>
                    </div>
                    
                    {/* Chart bars */}
                    <div className="flex-1 h-80 flex items-end justify-between gap-2 border-l border-b border-slate-200 pl-4 pb-4">
                        {usageData.map((data, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                                <div 
                                    className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-lg relative group cursor-pointer hover:from-blue-600 hover:to-blue-400 transition-all shadow-sm"
                                    style={{ 
                                        height: `${Math.max((data.usage / 200) * 100, 5)}%`,
                                        minHeight: '20px'
                                    }}
                                >
                                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-10">
                                        <div className="font-bold">{data.usage} gal</div>
                                        <div className="text-xs opacity-75">Day {data.day}</div>
                                    </div>
                                </div>
                                <span className="text-xs text-slate-500 font-medium">D{data.day}</span>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* Legend and stats */}
                <div className="mt-6 flex items-center justify-between px-4">
                    <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-gradient-to-t from-blue-500 to-blue-300 rounded"></div>
                            <span className="text-slate-600">Daily Usage</span>
                        </div>
                    </div>
                    <div className="text-sm text-slate-500">
                        Average: <span className="font-bold text-blue-600">{Math.round(usageData.reduce((sum, d) => sum + d.usage, 0) / usageData.length)} gal/day</span>
                    </div>
                </div>
            </div>

            {/* Water Saving Tips */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-2xl border border-blue-200">
                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-blue-600" />
                    Water Saving Tips
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">💧</span>
                        <div>
                            <p className="font-medium text-slate-700">Fix Leaky Faucets</p>
                            <p className="text-sm text-slate-600">A dripping faucet can waste 3,000 gallons per year</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">🚿</span>
                        <div>
                            <p className="font-medium text-slate-700">Shorter Showers</p>
                            <p className="text-sm text-slate-600">Reduce shower time by 2 minutes to save 10 gallons</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">🌱</span>
                        <div>
                            <p className="font-medium text-slate-700">Water Plants Wisely</p>
                            <p className="text-sm text-slate-600">Water early morning or evening to reduce evaporation</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">🔧</span>
                        <div>
                            <p className="font-medium text-slate-700">Install Efficient Fixtures</p>
                            <p className="text-sm text-slate-600">Low-flow fixtures can reduce usage by 30-50%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
