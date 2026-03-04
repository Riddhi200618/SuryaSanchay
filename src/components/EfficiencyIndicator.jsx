import React from 'react';
import { Activity } from 'lucide-react';

export const EfficiencyIndicator = ({ efficiency = 92 }) => {
    return (
        <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-playfair font-semibold text-brand-brown dark:text-brand-cream flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-brand-sage" />
                    Panel Efficiency
                </h3>
                <span className="text-xs font-semibold text-brand-terracotta bg-brand-terracotta/10 px-2 py-1 rounded-full">Optimal</span>
            </div>

            <div className="flex items-end space-x-2">
                <span className="text-4xl font-bold text-brand-brown dark:text-brand-cream">{efficiency}%</span>
                <span className="text-sm text-brand-sage pb-1">current conversion</span>
            </div>

            <div className="mt-6 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div
                    className="bg-brand-amber h-2.5 rounded-full"
                    style={{ width: `${efficiency}%` }}
                ></div>
            </div>

            <p className="text-xs text-brand-sage mt-4 leading-relaxed">
                Efficiency is currently tracking 4% above the monthly average due to clear skies and optimal 24°C panel temperature.
            </p>
        </div>
    );
};
