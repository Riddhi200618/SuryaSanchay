import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
    { time: '06:00', irradiance: 100 },
    { time: '08:00', irradiance: 400 },
    { time: '10:00', irradiance: 800 },
    { time: '12:00', irradiance: 950 },
    { time: '14:00', irradiance: 850 },
    { time: '16:00', irradiance: 450 },
    { time: '18:00', irradiance: 50 },
];

export const SolarForecastChart = () => {
    return (
        <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-lg font-playfair font-semibold text-brand-brown dark:text-brand-cream">Solar Irradiance Forecast</h3>
                    <p className="text-sm text-brand-sage">NASA POWER API Predictions (W/m²)</p>
                </div>
            </div>

            <div className="flex-1 w-full min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorIrradiance" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#E6A817" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#E6A817" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B8E6B' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B8E6B' }} />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            itemStyle={{ color: '#5C4033', fontWeight: 'bold' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="irradiance"
                            stroke="#E6A817"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorIrradiance)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
