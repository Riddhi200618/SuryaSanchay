import React from 'react';
import { Droplets } from 'lucide-react';

export const WaterTankIndicator = ({ fillPercentage = 65 }) => {
    return (
        <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
                <h3 className="text-lg font-playfair font-semibold text-brand-brown dark:text-brand-cream flex items-center">
                    <Droplets className="w-5 h-5 mr-2 text-blue-500" />
                    Village Water Tank
                </h3>
                <p className="text-sm text-brand-sage mt-1">Current fill level required for evening distribution.</p>

                <div className="mt-4 flex items-baseline space-x-2">
                    <span className="text-3xl font-bold text-brand-brown dark:text-brand-cream">{fillPercentage}%</span>
                    <span className="text-sm text-brand-sage font-medium">Capacity</span>
                </div>
            </div>

            {/* Tank Graphic */}
            <div className="relative w-24 h-32 rounded-lg border-4 border-gray-200 dark:border-gray-700 overflow-hidden bg-gray-50 dark:bg-gray-800">
                <div
                    className="absolute bottom-0 w-full bg-blue-400 dark:bg-blue-500 transition-all duration-1000 ease-in-out relative flex items-start justify-center overflow-hidden"
                    style={{ height: `${fillPercentage}%` }}
                >
                    {/* Waves animation effect could go here */}
                    <div className="absolute top-0 w-[200%] h-4 bg-blue-300 dark:bg-blue-400 opacity-50 rounded-[100%] -mt-2 animate-[pulse_2s_ease-in-out_infinite]"></div>
                </div>

                {/* Markers */}
                <div className="absolute bottom-[25%] left-0 w-2 border-b-2 border-gray-300"></div>
                <div className="absolute bottom-[50%] left-0 w-3 border-b-2 border-gray-300"></div>
                <div className="absolute bottom-[75%] left-0 w-2 border-b-2 border-gray-300"></div>
            </div>
        </div>
    );
};
