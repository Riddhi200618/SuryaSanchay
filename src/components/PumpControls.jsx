import React, { useState } from 'react';
import { Play, Square, Settings2, CheckCircle2 } from 'lucide-react';

export const PumpControls = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeAction, setActiveAction] = useState(null);

    const handleAction = (action) => {
        setActiveAction(action);
        setTimeout(() => {
            setActiveAction(null);
            setIsModalOpen(false);
        }, 1500);
    };

    return (
        <>
            <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 flex flex-col h-full">
                <h3 className="text-lg font-playfair font-semibold text-brand-brown dark:text-brand-cream border-b border-brand-warm-white dark:border-opacity-20 pb-4 mb-4">
                    Manual Controls
                </h3>

                <p className="text-sm text-brand-sage mb-6 flex-1">
                    Override automatic scheduling. Use caution when operating outside the calculated Golden Hour to prevent battery/grid drain.
                </p>

                <div className="space-y-3 mt-auto">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="w-full flex items-center justify-center space-x-2 bg-brand-terracotta hover:bg-brand-terracotta/90 text-white py-3 rounded-xl transition-colors font-medium"
                    >
                        <Settings2 className="w-5 h-5" />
                        <span>Open Override Panel</span>
                    </button>
                </div>
            </div>

            {/* Manual Override Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-brand-brown max-w-md w-full rounded-2xl p-6 shadow-2xl scale-100 transition-transform">
                        <h3 className="text-xl font-playfair font-bold text-brand-brown dark:text-brand-cream mb-2">Emergency Override</h3>
                        <p className="text-sm text-brand-sage mb-6">Confirm authorization to manually operate the village water pump system.</p>

                        {activeAction ? (
                            <div className="flex flex-col items-center justify-center py-8">
                                <CheckCircle2 className="w-16 h-16 text-green-500 mb-4 animate-bounce" />
                                <p className="text-lg font-semibold text-brand-brown dark:text-brand-cream">
                                    {activeAction} command sent.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <button
                                    onClick={() => handleAction('Start')}
                                    className="w-full flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-xl transition-colors font-medium shadow-sm hover:shadow"
                                >
                                    <Play className="w-5 h-5" />
                                    <span>Force Start Pump</span>
                                </button>
                                <button
                                    onClick={() => handleAction('Stop')}
                                    className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white py-3.5 rounded-xl transition-colors font-medium shadow-sm hover:shadow"
                                >
                                    <Square className="w-5 h-5" />
                                    <span>Force Stop Pump</span>
                                </button>
                                <div className="relative py-3 flex items-center">
                                    <div className="flex-grow border-t border-brand-warm-white dark:border-opacity-20"></div>
                                    <span className="flex-shrink-0 mx-4 text-brand-sage text-xs uppercase tracking-wider">or</span>
                                    <div className="flex-grow border-t border-brand-warm-white dark:border-opacity-20"></div>
                                </div>
                                <button
                                    onClick={() => handleAction('Generate')}
                                    className="w-full flex items-center justify-center space-x-2 bg-brand-amber hover:bg-brand-amber/90 text-white py-3.5 rounded-xl transition-colors font-medium shadow-sm hover:shadow"
                                >
                                    <Settings2 className="w-5 h-5" />
                                    <span>Generate New Schedule</span>
                                </button>
                            </div>
                        )}

                        {!activeAction && (
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="w-full mt-6 py-2 text-sm text-brand-sage hover:text-brand-brown dark:hover:text-brand-cream transition-colors"
                            >
                                Cancel & Close
                            </button>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};
