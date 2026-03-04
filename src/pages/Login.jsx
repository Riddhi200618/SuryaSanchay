import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Sun } from 'lucide-react';

export const Login = () => {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            await login(email, password);
        } catch (err) {
            setError('Failed to log in');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-brand-cream dark:bg-[#2A201A] px-4">
            <div className="bg-white dark:bg-brand-brown w-full max-w-md p-8 rounded-2xl shadow-xl border border-brand-warm-white dark:border-opacity-20">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-brand-amber bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                        <Sun className="w-8 h-8 text-brand-amber" />
                    </div>
                    <h1 className="text-3xl font-playfair font-bold text-brand-amber">सूर्य-संचय</h1>
                    <p className="text-sm font-inter text-brand-sage text-center mt-2">Gram Panchayat Gadheshwar</p>
                </div>

                {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm mb-4">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-brand-brown dark:text-brand-cream mb-1">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-amber focus:border-transparent dark:bg-gray-800 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-brand-brown dark:text-brand-cream mb-1">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-amber focus:border-transparent dark:bg-gray-800 dark:text-white"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-brand-terracotta hover:bg-opacity-90 text-white font-medium py-2.5 rounded-lg transition-colors"
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};
