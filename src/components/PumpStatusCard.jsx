import React from 'react';
import { Droplets, Power, AlertCircle } from 'lucide-react';

export const PumpStatusCard = ({ status = 'running', dailyRuntime = '4h 15m', lastStarted = '11:30 AM' }) => {
    const isRunning = status === 'running';

    return (
        <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 flex flex-col items-center text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${isRunning
                    ? 'bg-blue-100 text-blue-600 shadow-[0_0_15px_rgba(59,130,246,0.5)] animate-pulse'
                    : 'bg-gray-100 text-gray-400'
                }`}>
                <Droplets className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-playfair font-bold text-brand-brown dark:text-brand-cream mb-1">
                Main Borewell Pump
            </h3>

            <div className="flex items-center space-x-2 mb-6">
                <span className="relative flex h-3 w-3">
                    {isRunning && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>}
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${isRunning ? 'bg-green-500' : 'bg-red-500'}`}></span>
                </span>
                <span className="text-sm font-semibold uppercase tracking-wider text-brand-sage">
                    {isRunning ? 'Running' : 'Stopped'}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full border-t border-brand-warm-white dark:border-opacity-20 pt-4">
                <div>
                    <p className="text-xs text-brand-sage mb-1">Daily Runtime</p>
                    <p className="font-semibold text-brand-brown dark:text-brand-cream">{dailyRuntime}</p>
                </div>
                <div>
                    <p className="text-xs text-brand-sage mb-1">Last Started</p>
                    <p className="font-semibold text-brand-brown dark:text-brand-cream">{lastStarted}</p>
                </div>
            </div>
        </div>
    );
};
