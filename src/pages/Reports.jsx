import React, { useState } from 'react';
import { Download, FileText, Filter, Calendar, Share2 } from 'lucide-react';

export const Reports = () => {
    const [dateRange, setDateRange] = useState('Last 30 Days');
    const [category, setCategory] = useState('All');

    const historicalReports = [
        { id: 1, title: 'Monthly Solar Generation', date: 'Oct 01, 2026', type: 'Solar', size: '1.2 MB' },
        { id: 2, type: 'Water', title: 'Q3 Water Pumping Analytics', date: 'Sep 30, 2026', size: '3.4 MB' },
        { id: 3, type: 'Grid', title: 'September Outage Summary', date: 'Sep 30, 2026', size: '845 KB' },
        { id: 4, type: 'Financial', title: 'Energy Savings Report (Q3)', date: 'Sep 28, 2026', size: '2.1 MB' },
    ];

    const handleGenerate = () => {
        alert('Generating report from Firestore data...');
    };

    const shareOnWhatsApp = (title) => {
        const text = encodeURIComponent(`Gram Panchayat Gadheshwar - Official Report: ${title}`);
        window.open(`https://wa.me/?text=${text}`, '_blank');
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-playfair font-bold text-brand-brown dark:text-brand-cream">Official Reports</h1>
                    <p className="text-brand-sage font-inter text-sm mt-1">Generate and share Gram Panchayat energy analytics.</p>
                </div>
            </div>

            <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20 flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-4">
                    <h3 className="text-lg font-playfair font-semibold text-brand-brown dark:text-brand-cream">New Report Generator</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-brand-sage mb-2 uppercase tracking-wider">Date Range</label>
                            <div className="flex items-center space-x-2 bg-brand-cream dark:bg-brand-brown/50 px-4 py-2.5 rounded-xl border border-brand-warm-white dark:border-opacity-20">
                                <Calendar className="w-4 h-4 text-brand-sage shrink-0" />
                                <select
                                    value={dateRange}
                                    onChange={(e) => setDateRange(e.target.value)}
                                    className="bg-transparent w-full text-sm font-medium text-brand-brown dark:text-brand-cream outline-none cursor-pointer"
                                >
                                    <option>Today</option>
                                    <option>Last 7 Days</option>
                                    <option>Last 30 Days</option>
                                    <option>This Quarter</option>
                                    <option>Custom Range...</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-brand-sage mb-2 uppercase tracking-wider">Category</label>
                            <div className="flex items-center space-x-2 bg-brand-cream dark:bg-brand-brown/50 px-4 py-2.5 rounded-xl border border-brand-warm-white dark:border-opacity-20">
                                <Filter className="w-4 h-4 text-brand-sage shrink-0" />
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="bg-transparent w-full text-sm font-medium text-brand-brown dark:text-brand-cream outline-none cursor-pointer"
                                >
                                    <option>All Operations</option>
                                    <option>Solar Generation</option>
                                    <option>Water Pumping</option>
                                    <option>Grid Reliability</option>
                                    <option>Financial Savings</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-end md:w-48 shrink-0">
                    <button
                        onClick={handleGenerate}
                        className="w-full flex items-center justify-center space-x-2 bg-brand-amber hover:bg-brand-amber/90 text-white font-medium py-3 rounded-xl transition-colors shadow-sm"
                    >
                        <FileText className="w-5 h-5" />
                        <span>Generate PDF</span>
                    </button>
                </div>
            </div>

            {/* Historical Reports */}
            <div className="bg-white dark:bg-brand-brown p-6 rounded-2xl shadow-sm border border-brand-warm-white dark:border-opacity-20">
                <h3 className="text-lg font-playfair font-semibold text-brand-brown dark:text-brand-cream mb-6">Generated Reports Archive</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {historicalReports.map((report) => (
                        <div key={report.id} className="flex items-center justify-between p-4 rounded-xl border border-brand-warm-white dark:border-opacity-10 hover:border-brand-amber dark:hover:border-opacity-50 hover:bg-brand-cream/30 dark:hover:bg-brand-brown/50 transition-all group">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-brand-cream dark:bg-brand-brown/80 rounded-lg text-brand-terracotta">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm text-brand-brown dark:text-brand-cream group-hover:text-brand-terracotta transition-colors">{report.title}</h4>
                                    <div className="flex items-center space-x-3 mt-1">
                                        <span className="text-xs text-brand-sage">{report.date}</span>
                                        <span className="text-xs text-brand-sage">•</span>
                                        <span className="text-xs text-brand-sage font-medium">{report.size}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => shareOnWhatsApp(report.title)}
                                    className="p-2 text-green-600 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/40 rounded-lg transition-colors"
                                    title="Share on WhatsApp"
                                >
                                    <Share2 className="w-4 h-4" />
                                </button>
                                <button
                                    className="p-2 text-brand-brown dark:text-brand-cream bg-brand-cream dark:bg-brand-brown/80 hover:bg-brand-warm-white dark:hover:bg-brand-brown rounded-lg transition-colors"
                                    title="Download PDF"
                                >
                                    <Download className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
