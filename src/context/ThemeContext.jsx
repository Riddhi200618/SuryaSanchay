import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light');

    const [locale, setLocale] = useState(() => {
        return localStorage.getItem('locale') || 'en';
    });

    useEffect(() => {
        localStorage.setItem('theme', theme);
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('locale', locale);
        document.documentElement.lang = locale;
    }, [locale]);

    const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

    const value = {
        theme,
        toggleTheme,
        locale,
        setLocale,
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};
