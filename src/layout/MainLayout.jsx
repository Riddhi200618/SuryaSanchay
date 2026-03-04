import React from 'react';
import { Header } from './Header';

export const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-[#F7F3E8] dark:bg-gray-950 transition-colors duration-300 flex flex-col font-inter">
            <Header />
            <main className="flex-1 p-6 md:p-10 w-full mx-auto">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};
