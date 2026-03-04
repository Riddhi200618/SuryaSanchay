import React from 'react';
import { Sun, Cloud, CloudRain } from 'lucide-react';

const forecastData = [
    { day: 'Mon', date: '12th', condition: 'sunny', wM2: 950 },
    { day: 'Tue', date: '13th', condition: 'cloudy', wM2: 650 },
    { day: 'Wed', date: '14th', condition: 'sunny', wM2: 920 },
    { day: 'Thu', date: '15th', condition: 'rainy', wM2: 300 },
    { day: 'Fri', date: '16th', condition: 'sunny', wM2: 980 },
    { day: 'Sat', date: '17th', condition: 'sunny', wM2: 910 },
    { day: 'Sun', date: '18th', condition: 'cloudy', wM2: 700 },
];

export const WeeklyForecast = () => {
    const getIcon = (condition) => {
        switch (condition) {
            case 'sunny': return <Sun className="w-6 h-6 text-brand-amber" />;
            case 'cloudy': return <Cloud className="w-6 h-6 text-gray-400" />;
            case 'rainy': return <CloudRain className="w-6 h-6 text-blue-400" />;
            default: return <Sun className="w-6 h-6 text-brand-amber" />;
        }
    };

    return (
        <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20">
            <h3 className="text-lg font-playfair font-semibold text-brand-brown dark:text-brand-cream mb-6">7-Day Generation Forecast</h3>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {forecastData.map((day, idx) => (
                    <div key={idx} className="flex flex-col items-center justify-center p-4 rounded-xl bg-brand-cream dark:bg-brand-brown/50 border border-brand-warm-white dark:border-opacity-10 hover:border-brand-amber dark:hover:border-brand-amber transition-colors">
                        <span className="text-sm font-semibold text-brand-brown dark:text-brand-cream">{day.day}</span>
                        <span className="text-xs text-brand-sage mb-3">{day.date}</span>
                        <div className="mb-3">{getIcon(day.condition)}</div>
                        <span className="text-sm font-bold text-brand-terracotta">{day.wM2}</span>
                        <span className="text-[10px] text-brand-sage">W/m²</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
