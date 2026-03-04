import React from 'react';
import { SolarForecastChart } from '../components/SolarForecastChart';
import { EfficiencyIndicator } from '../components/EfficiencyIndicator';
import { WeeklyForecast } from '../components/WeeklyForecast';
import { ShieldCheck, Download, Activity, Sun, RefreshCw } from 'lucide-react';

export const Solar = () => {
    return (
        <div className="space-y-6 max-w-[1000px] mx-auto w-full pb-10">
            {/* Page Header */}
            <div>
                <h1 className="text-[34px] font-playfair font-bold text-gray-900 dark:text-gray-100 leading-tight">Solar Analysis</h1>
                <p className="text-gray-500 dark:text-gray-400 text-[15px] mt-1">Real-time solar analysis and forecasting</p>
            </div>

            {/* Download Button */}
            <button className="w-full bg-[#E6A817] hover:bg-[#d49915] text-white py-3.5 rounded-xl font-medium flex items-center justify-center space-x-2 transition-colors shadow-sm">
                <Download className="w-5 h-5" />
                <span>Download Forecast</span>
            </button>

            {/* Panel Efficiency Card */}
            <div className="bg-white dark:bg-gray-800 rounded-[20px] p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#E6A817]"></div>

                <div className="flex items-center space-x-2 mb-8">
                    <Activity className="w-5 h-5 text-[#E6A817]" />
                    <h3 className="text-[17px] font-medium text-gray-900 dark:text-gray-100">Panel Efficiency</h3>
                </div>

                <div className="flex items-baseline space-x-3">
                    <h2 className="text-[48px] font-bold text-[#E6A817] leading-none tracking-tight">92<span className="text-[36px]">%</span></h2>
                    <div className="flex items-center text-[#3ebc5e] font-semibold">
                        <Activity className="w-5 h-5 rotate-[45deg]" /> {/* Pseudo arrow up */}
                    </div>
                </div>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Optimal performance</p>
            </div>

            {/* Data Source Card */}
            <div className="bg-white dark:bg-gray-800 rounded-[20px] p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden flex justify-between items-center">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#3ebc5e]"></div>

                <div className="flex items-center space-x-3">
                    <Sun className="w-5 h-5 text-gray-400" />
                    <h3 className="text-[17px] font-medium text-gray-900 dark:text-gray-100">Data Source: NASA POWER API</h3>
                </div>
                <button className="p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-full transition-colors">
                    <RefreshCw className="w-5 h-5 text-gray-500" />
                </button>
            </div>

            {/* Placeholder for Graphs below */}
            <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700 min-h-[300px] flex items-center justify-center">
                <p className="text-gray-500">Irradiance Chart goes here</p>
            </div>
        </div>
    );
};
