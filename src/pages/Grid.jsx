import React from 'react';
import { AlertTriangle, Calendar, Clock } from 'lucide-react';

export const Grid = () => {
    return (
        <div className="space-y-6 max-w-[1000px] mx-auto w-full pb-10">
            {/* Page Header */}
            <div>
                <h1 className="text-[34px] font-playfair font-bold text-gray-900 dark:text-gray-100 leading-tight">Grid Analysis</h1>
                <p className="text-gray-500 dark:text-gray-400 text-[15px] mt-1">Monitor electricity reliability and faults</p>
            </div>

            {/* Current Voltage Card */}
            <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <p className="text-gray-500 font-medium mb-1">Current Voltage</p>
                        <h2 className="text-[44px] font-bold text-gray-900 dark:text-white leading-none">235V</h2>
                    </div>
                    <div className="bg-[#4c8466] text-white text-[13px] font-semibold px-4 py-1.5 rounded-full">
                        Optimal Range
                    </div>
                </div>

                {/* Voltage Range Slider */}
                <div className="mt-8">
                    <div className="flex justify-between text-gray-500 text-sm mb-3">
                        <span>Min: 220V</span>
                        <span>Max: 240V</span>
                    </div>

                    <div className="w-full h-8 relative rounded-full overflow-hidden flex">
                        {/* 200V - 220V Range (Gray) */}
                        <div className="h-full w-[20%] bg-[#e0d6cd]"></div>
                        {/* 220V - 240V Range (Green) */}
                        <div className="h-full w-[60%] bg-[#c2d6bc]"></div>
                        {/* 240V - 250V Range (Gray) */}
                        <div className="h-full w-[20%] bg-[#e0d6cd]"></div>

                        {/* Current Voltage Indicator Dot */}
                        <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#E6A817]" style={{ left: '70%' }}></div>
                    </div>

                    <div className="flex justify-between text-gray-500 text-sm mt-3">
                        <span>200V</span>
                        <span className="text-[#4c8466]">Optimal: 220-240V</span>
                        <span>250V</span>
                    </div>
                </div>
            </div>

            {/* Upcoming Outages Title */}
            <div className="flex items-center space-x-3 mt-10 mb-4 px-2">
                <AlertTriangle className="w-6 h-6 text-[#E6A817]" />
                <h2 className="text-[24px] font-medium text-gray-900 dark:text-gray-100 tracking-tight">Upcoming Outages</h2>
            </div>

            {/* Upcoming Outages Cards */}
            <div className="space-y-4">
                <div className="bg-white dark:bg-gray-800 rounded-[20px] p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#E6A817]"></div>

                    <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center space-x-2">
                            <Calendar className="w-5 h-5 text-[#E6A817]" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Tomorrow</h3>
                        </div>
                        <div className="bg-[#5a7a5a] text-white text-xs font-semibold px-3 py-1 rounded-full">
                            2 hours
                        </div>
                    </div>

                    <div className="space-y-3 pl-1 text-[15px] text-gray-500 dark:text-gray-400">
                        <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>2:00 PM - 4:00 PM</span>
                        </div>
                        <p>Reason: Scheduled Maintenance</p>
                        <p>Area: Gadheshwar</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-[20px] p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#E6A817]"></div>

                    <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center space-x-2">
                            <Calendar className="w-5 h-5 text-[#E6A817]" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Feb 24</h3>
                        </div>
                        <div className="bg-[#5a7a5a] text-white text-xs font-semibold px-3 py-1 rounded-full">
                            2 hours
                        </div>
                    </div>

                    <div className="space-y-3 pl-1 text-[15px] text-gray-500 dark:text-gray-400">
                        <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>10:00 AM - 12:00 PM</span>
                        </div>
                        <p>Reason: Line Upgrade</p>
                        <p>Area: Sector 4</p>
                    </div>
                </div>
            </div>

            {/* Outage Log Table Placeholder */}
            <div className="mt-8 bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700 min-h-[300px] flex items-center justify-center">
                <p className="text-gray-500">Outage Log goes here...</p>
            </div>
        </div>
    );
};
