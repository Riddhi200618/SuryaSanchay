import React from 'react';
import { Shield, Server, MapPin } from 'lucide-react';

export const About = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-playfair font-bold text-brand-brown dark:text-brand-cream">System Information</h1>
                    <p className="text-brand-sage font-inter text-sm mt-1">Surya-Sanchay MIS specifications & deployment details.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-brand-brown p-8 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-brand-cream dark:bg-brand-brown/50 rounded-full flex items-center justify-center mb-4 border border-brand-warm-white dark:border-opacity-20">
                        <MapPin className="w-8 h-8 text-brand-terracotta" />
                    </div>
                    <h3 className="text-xl font-playfair font-bold text-brand-brown dark:text-brand-cream mb-2">Location</h3>
                    <p className="text-sm font-inter text-brand-sage">Gram Panchayat Gadheshwar</p>
                    <p className="text-xs font-inter text-brand-sage mt-1">Maharashtra, India</p>
                </div>

                <div className="bg-white dark:bg-brand-brown p-8 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-brand-cream dark:bg-brand-brown/50 rounded-full flex items-center justify-center mb-4 border border-brand-warm-white dark:border-opacity-20">
                        <Server className="w-8 h-8 text-brand-amber" />
                    </div>
                    <h3 className="text-xl font-playfair font-bold text-brand-brown dark:text-brand-cream mb-2">Infrastructure</h3>
                    <p className="text-sm font-inter text-brand-sage">15kW Solar Installation</p>
                    <p className="text-xs font-inter text-brand-sage mt-1">5HP Main Borewell Pump</p>
                </div>

                <div className="bg-white dark:bg-brand-brown p-8 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-brand-cream dark:bg-brand-brown/50 rounded-full flex items-center justify-center mb-4 border border-brand-warm-white dark:border-opacity-20">
                        <Shield className="w-8 h-8 text-brand-sage" />
                    </div>
                    <h3 className="text-xl font-playfair font-bold text-brand-brown dark:text-brand-cream mb-2">Software</h3>
                    <p className="text-sm font-inter text-brand-sage">Version 1.0.0-beta</p>
                    <p className="text-xs font-inter text-brand-sage mt-1">Built with React & Firebase</p>
                </div>
            </div>

            <div className="bg-brand-amber/10 p-6 rounded-2xl border border-brand-amber/20 flex flex-col items-center justify-center text-center mt-8">
                <h2 className="text-2xl font-playfair font-bold text-brand-amber mb-2">सूर्य-संचय</h2>
                <p className="text-brand-brown dark:text-brand-cream max-w-2xl text-sm font-inter leading-relaxed">
                    The Smart Solar Management Information System is developed specifically to assist rural governance in Maharashtra to manage electricity reliability, correlate pump schedules with solar output, and generate transparent infrastructure reports for the village.
                </p>
            </div>
        </div>
    );
};
