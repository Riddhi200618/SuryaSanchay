import React from 'react';
import { Zap, Sun, Droplets, IndianRupee, Clock } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { SolarForecastChart } from '../components/SolarForecastChart';
import { WaterTankIndicator } from '../components/WaterTankIndicator';
import { GoldenHourCountdown } from '../components/GoldenHourCountdown';
import { RecentAlerts } from '../components/RecentAlerts';

export const Dashboard = () => {
    return (
        <div className="space-y-6 max-w-[1000px] mx-auto w-full pb-10">
            {/* Top Solar Safe Card from Mockup */}
            <div className="bg-white dark:bg-gray-800 rounded-[32px] p-8 md:p-10 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-6 sm:space-y-0 sm:space-x-6">
                    <div className="w-20 h-20 bg-[#3ebc5e] rounded-full flex items-center justify-center text-white shrink-0">
                        <Sun className="w-10 h-10" strokeWidth={2} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-white mb-2">Solar Safe</h2>
                        <p className="text-gray-500 dark:text-gray-400 text-lg">Optimal conditions for water pumping</p>
                        <div className="inline-flex items-center space-x-1.5 bg-[#4c8466] text-white text-xs px-3.5 py-1.5 rounded-full mt-4 font-medium">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Updated 2 min ago</span>
                        </div>
                    </div>
                </div>

                <div className="mt-8 md:mt-0 md:border-l md:border-gray-100 dark:border-gray-700 md:pl-10 flex flex-col justify-center space-y-4">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Status Guide</h4>
                    <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 rounded-full bg-[#3ebc5e]"></div>
                        <span className="text-[15px] text-gray-700 dark:text-gray-300">Solar Safe</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 rounded-full bg-amber-500"></div>
                        <span className="text-[15px] text-gray-700 dark:text-gray-300">Use Battery Carefully</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 rounded-full bg-red-600"></div>
                        <span className="text-[15px] text-gray-700 dark:text-gray-300">Stop Heavy Appliances</span>
                    </div>
                </div>
            </div>

            {/* 4 Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <StatCard
                    title="Outages This Month"
                    value="3"
                    icon={Zap}
                    color="red"
                />
                <StatCard
                    title="Solar Hours Today"
                    value="6.5"
                    icon={Sun}
                    color="amber"
                />
                <StatCard
                    title="Water Pumped"
                    value="4500L"
                    icon={Droplets}
                    color="green"
                />
                <StatCard
                    title="Energy Saved"
                    value="₹2340"
                    icon={IndianRupee}
                    color="green"
                />
            </div>

            {/* Remaining Dashboard Components */}
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center">
                <h3 className="text-xl font-playfair font-bold text-gray-800 dark:text-gray-100">Detailed Insights</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <SolarForecastChart />
                </div>
                <div className="space-y-6">
                    <div className="h-48">
                        <GoldenHourCountdown />
                    </div>
                    <WaterTankIndicator fillPercentage={72} />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-[24px] shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-center min-h-[300px]">
                    <p className="text-gray-400 font-inter">Pump Schedule Correlation Map</p>
                </div>
                <div className="lg:col-span-1 min-h-[300px]">
                    <RecentAlerts />
                </div>
            </div>
        </div>
    );
};
