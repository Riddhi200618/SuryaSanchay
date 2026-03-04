import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Sun, Droplets, Zap, FileText, Info, Moon, Bell, Globe } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/solar', label: 'Solar', icon: Sun },
    { path: '/pumping', label: 'Pumping', icon: Droplets },
    { path: '/grid', label: 'Grid', icon: Zap },
    { path: '/reports', label: 'Reports', icon: FileText },
    { path: '/about', label: 'About', icon: Info },
];

export const Header = () => {
    const { theme, toggleTheme, locale, setLocale } = useTheme();
    const { logout, userProfile } = useAuth();

    const handleLanguageChange = (e) => {
        setLocale(e.target.value);
    };

    return (
        <header className="bg-white dark:bg-gray-900 w-full sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 shadow-sm">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center space-x-3">
                    <div className="text-amber-500 font-bold flex flex-col items-center border-2 border-amber-500 rounded-full p-1 opacity-90">
                        {/* Simulating logo from mockup */}
                        <Sun className="w-7 h-7 text-amber-500" strokeWidth={2.5} />
                        <span className="text-[0.4rem] uppercase font-bold text-amber-600">Surya Sanchay</span>
                    </div>
                    <div>
                        <h2 className="text-xl font-poppins font-bold text-gray-800 dark:text-gray-100 leading-tight">
                            Surya-Sanchay
                        </h2>
                        <p className="text-sm font-noto text-gray-500 dark:text-gray-400 mt-0.5">सूर्य-संचय</p>
                    </div>
                </div>

                <div className="flex items-center space-x-5">
                    {/* Language Selector */}
                    <div className="hidden sm:flex items-center space-x-1 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-1.5 rounded-lg transition-colors">
                        <Globe className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                        <select
                            value={locale}
                            onChange={handleLanguageChange}
                            className="bg-transparent text-xs font-bold text-amber-600 uppercase outline-none cursor-pointer"
                        >
                            <option value="en">EN</option>
                            <option value="hi">HI</option>
                            <option value="mr">MR</option>
                        </select>
                    </div>

                    {/* Alerts Toggle */}
                    <button className="relative p-1.5 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-red-600 text-[10px] text-white font-bold flex items-center justify-center rounded-full border-2 border-white dark:border-gray-900 leading-none">
                            4
                        </span>
                    </button>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-1.5 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                        {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>

                    {/* Logout visually hidden for now matching mockup just using globe/bell/moon */}
                </div>
            </div>

            {/* Bottom Nav Bar */}
            <div className="px-6 flex items-center space-x-2 py-3 overflow-x-auto">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center space-x-2 px-4 py-2.5 rounded-full transition-colors font-medium whitespace-nowrap ${isActive
                                    ? 'bg-amber-500 text-white shadow-md'
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`
                            }
                        >
                            <Icon className="w-4 h-4" />
                            <span className="text-sm">{item.label}</span>
                        </NavLink>
                    );
                })}
            </div>
        </header>
    );
};
