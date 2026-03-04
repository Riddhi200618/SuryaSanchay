import React, { useState, useEffect } from 'react';
import { Clock, Sun } from 'lucide-react';

export const GoldenHourCountdown = () => {
    const [timeLeft, setTimeLeft] = useState('02:45:30');

    // In a real app, this would calculate time until peak solar irradiance.
    useEffect(() => {
        // Simple placeholder countdown effect
        const timer = setInterval(() => {
            // Logic for real downcounter would go here.
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="bg-gradient-to-br from-brand-amber to-brand-terracotta p-6 rounded-2xl shadow-md text-white flex flex-col justify-between relative overflow-hidden h-full">
            <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-2">
                    <Sun className="w-6 h-6" />
                    <h3 className="text-lg font-playfair font-semibold">Next Golden Hour</h3>
                </div>
                <p className="text-white/80 text-sm mb-6">Peak solar generation efficiency expected between 11:30 AM to 1:30 PM.</p>

                <div className="flex items-center space-x-3 bg-black/20 self-start px-4 py-2 rounded-xl backdrop-blur-sm w-fit mt-auto">
                    <Clock className="w-5 h-5" />
                    <span className="text-2xl font-bold tracking-wider font-mono">{timeLeft}</span>
                </div>
            </div>

            {/* Background Decor */}
            <Sun className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-10" />
        </div>
    );
};
