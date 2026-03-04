import React from 'react';
import { AlertTriangle, Info, ZapOff } from 'lucide-react';

const mockAlerts = [
    { id: 1, type: 'critical', title: 'Power Outage', message: 'Grid failure detected in Sector 4.', time: '10 mins ago' },
    { id: 2, type: 'warning', title: 'Pump Schedule', message: 'Water pump 2 delayed due to low voltage.', time: '1 hr ago' },
    { id: 3, type: 'info', title: 'Solar Generation', message: 'Peak generation reached today.', time: '3 hrs ago' },
];

export const RecentAlerts = () => {
    return (
        <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-playfair font-semibold text-brand-brown dark:text-brand-cream">Recent Alerts</h3>
                <button className="text-sm text-brand-amber hover:text-brand-terracotta transition-colors font-medium">View All</button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                {mockAlerts.map(alert => (
                    <div key={alert.id} className="flex items-start p-3 rounded-xl hover:bg-brand-cream dark:hover:bg-brand-brown/50 transition-colors cursor-pointer border border-transparent hover:border-brand-warm-white dark:hover:border-opacity-10">
                        <div className={`p-2 rounded-full mr-4 shrink-0 ${alert.type === 'critical' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' :
                                alert.type === 'warning' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' :
                                    'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                            }`}>
                            {alert.type === 'critical' ? <ZapOff className="w-4 h-4" /> :
                                alert.type === 'warning' ? <AlertTriangle className="w-4 h-4" /> :
                                    <Info className="w-4 h-4" />}
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-semibold text-brand-brown dark:text-brand-cream">{alert.title}</h4>
                            <p className="text-xs text-brand-sage mt-1 leading-relaxed">{alert.message}</p>
                        </div>
                        <span className="text-[10px] text-brand-sage ml-2 whitespace-nowrap">{alert.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
