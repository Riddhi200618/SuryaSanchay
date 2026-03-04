import React from 'react';

export const StatCard = ({ title, value, icon: Icon, color = "green" }) => {
    const colorStyles = {
        green: "text-emerald-600",
        red: "text-red-600",
        amber: "text-amber-500",
    };

    const textClass = colorStyles[color] || "text-gray-800";

    return (
        <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-between min-h-[160px] hover:shadow-md transition-shadow">
            <h3 className="text-gray-500 dark:text-gray-400 font-inter text-[15px] font-medium mb-4">{title}</h3>

            <div className="flex justify-between items-end mt-auto">
                <h2 className={`text-[42px] font-bold tracking-tight leading-none ${textClass}`}>{value}</h2>
                <Icon className={`w-9 h-9 ${textClass}`} strokeWidth={1.5} />
            </div>
        </div>
    );
};
