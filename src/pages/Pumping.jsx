import React from 'react';
import { Download, Power, Activity, Sun, Droplets, Clock } from 'lucide-react';

export const Pumping = () => {
    return (
        <div className="space-y-6 max-w-[1000px] mx-auto w-full pb-10">
            {/* Page Header */}
            <div>
                <h1 className="text-[34px] font-playfair font-bold text-gray-900 dark:text-gray-100 leading-tight">Water Pumping</h1>
                <p className="text-gray-500 dark:text-gray-400 text-[15px] mt-1">Optimize water pumping during solar peaks</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <button className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium flex items-center justify-center space-x-2 transition-colors border-2 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <Power className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span>Manual Override</span>
                </button>
                <button className="w-full sm:w-auto bg-[#6B8E6B] hover:bg-[#5a7a5a] text-white px-6 py-3.5 rounded-xl font-medium flex items-center justify-center space-x-2 transition-colors shadow-sm">
                    <Download className="w-5 h-5" />
                    <span>Download Schedule</span>
                </button>
            </div>

            {/* Live Pump Status Card */}
            <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-[#4c8466]"></div>

                <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-6 mb-8">
                    <div className="flex items-center space-x-3">
                        <Power className="w-6 h-6 text-[#4c8466]" />
                        <h2 className="text-[22px] font-medium text-gray-900 dark:text-gray-100">Live Pump Status</h2>
                    </div>
                    <div className="bg-[#4c8466] text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                        Running
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-6">
                    {/* Current Voltage */}
                    <div>
                        <p className="text-gray-500 font-medium mb-1">Current Voltage</p>
                        <div className="flex items-baseline space-x-1.5 mb-2">
                            <span className="text-[44px] font-bold text-gray-900 dark:text-white leading-none">235</span>
                            <span className="text-[24px] text-gray-400 font-medium">V</span>
                        </div>
                        <div className="flex items-center space-x-1 text-[#3ebc5e] font-medium text-sm">
                            <Activity className="w-4 h-4" />
                            <span>Optimal</span>
                        </div>
                    </div>

                    {/* Solar Generation */}
                    <div>
                        <p className="text-gray-500 font-medium mb-1">Solar Generation</p>
                        <div className="flex items-baseline space-x-1.5 mb-2">
                            <span className="text-[44px] font-bold text-[#E6A817] leading-none">850</span>
                            <span className="text-[24px] text-gray-400 font-medium">W</span>
                        </div>
                        <div className="flex items-center space-x-1 text-[#E6A817]">
                            <Sun className="w-5 h-5" />
                        </div>
                    </div>

                    {/* Water Flow Rate */}
                    <div>
                        <p className="text-gray-500 font-medium mb-1">Water Flow Rate</p>
                        <div className="flex items-baseline space-x-1.5 mb-2">
                            <span className="text-[44px] font-bold text-[#4c8466] leading-none">45</span>
                            <span className="text-[24px] text-gray-400 font-medium">L/min</span>
                        </div>
                        <div className="flex items-center space-x-1 text-[#4c8466]">
                            <Droplets className="w-5 h-5" />
                        </div>
                    </div>

                    {/* Running Duration */}
                    <div>
                        <p className="text-gray-500 font-medium mb-1">Running Duration</p>
                        <div className="flex items-baseline space-x-1.5 mb-2">
                            <span className="text-[44px] font-bold text-gray-800 dark:text-gray-100 leading-none">00:35:12</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-400">
                            <Clock className="w-5 h-5" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Additional cards below if necessary */}
        </div>
    );
};
