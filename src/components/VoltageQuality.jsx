import React from 'react';
import { Zap, Activity } from 'lucide-react';

export const VoltageQuality = ({ currentVoltage = 235, status = 'Stable' }) => {
    const getStatusColor = () => {
        switch (status) {
            case 'Stable': return 'text-green-500 bg-green-50 dark:bg-green-900/20';
            case 'Fluctuating': return 'text-amber-500 bg-amber-50 dark:bg-amber-900/20';
            case 'Low': return 'text-red-500 bg-red-50 dark:bg-red-900/20';
            default: return 'text-brand-sage bg-brand-cream dark:bg-brand-brown/50';
        }
    };

    return (
        <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-playfair font-semibold text-brand-brown dark:text-brand-cream border-b border-brand-warm-white dark:border-opacity-20 pb-4 w-full">Line Voltage Quality</h3>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center py-4">
                <div className="relative mb-6">
                    <svg className="w-32 h-32 transform -rotate-90">
                        <circle
                            cx="64"
                            cy="64"
                            r="60"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="transparent"
                            className="text-gray-200 dark:text-gray-700"
                        />
                        <circle
                            cx="64"
                            cy="64"
                            r="60"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 60}
                            strokeDashoffset={2 * Math.PI * 60 * (1 - (currentVoltage / 300))}
                            className="text-brand-terracotta"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold text-brand-brown dark:text-brand-cream">{currentVoltage}</span>
                        <span className="text-sm text-brand-sage">Volts</span>
                    </div>
                </div>

                <div className={`px-4 py-2 rounded-full flex items-center space-x-2 ${getStatusColor()}`}>
                    <Activity className="w-4 h-4" />
                    <span className="font-semibold text-sm">{status} Input</span>
                </div>
            </div>

            <p className="text-xs font-inter text-brand-sage text-center mt-4">
                Target stable range is 220V - 240V. Auto-pump shutoff enabled below 200V.
            </p>
        </div>
    );
};
