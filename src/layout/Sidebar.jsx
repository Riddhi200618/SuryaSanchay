import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Sun, Droplets, Zap, FileText, Info } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/solar', label: 'Solar', icon: Sun },
    { path: '/pumping', label: 'Pumping', icon: Droplets },
    { path: '/grid', label: 'Grid', icon: Zap },
    { path: '/reports', label: 'Reports', icon: FileText },
    { path: '/about', label: 'About', icon: Info },
];

export const Sidebar = ({ isOpen, setIsOpen }) => {
    const { theme } = useTheme();

    return (
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-brand-brown border-r border-brand-warm-white dark:border-opacity-20 shadow-lg transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
            <div className="flex items-center justify-center h-20 border-b border-brand-warm-white dark:border-opacity-20">
                <div className="flex flex-col items-center">
                    <h1 className="text-2xl font-playfair font-bold text-brand-amber text-center">सूर्य-संचय</h1>
                    <span className="text-xs font-inter text-brand-terracotta tracking-wider uppercase mt-1">Surya-Sanchay MIS</span>
                </div>
            </div>

            <nav className="p-4 space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => {
                                if (window.innerWidth < 768) setIsOpen(false);
                            }}
                            className={({ isActive }) =>
                                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${isActive
                                    ? 'bg-brand-amber text-white shadow-md'
                                    : 'text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-brand-brown/50 hover:text-brand-terracotta'
                                }`
                            }
                        >
                            <Icon className="w-5 h-5" />
                            <span className="font-inter font-medium">{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>
        </aside>
    );
};
