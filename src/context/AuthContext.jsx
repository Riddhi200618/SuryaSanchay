import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut
} from 'firebase/auth';
import { auth, db } from '../services/firebase';
import { doc, getDoc } from 'firebase/firestore';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    // Login function (Mocked for Demo)
    const login = async (email, password) => {
        // Allow any credentials to log in during development
        setCurrentUser({ uid: 'demo-123', email: email });
        setUserProfile({ name: 'Demo Administrator', role: 'officer' });
        localStorage.setItem('surya_mock_auth', 'true');
        return Promise.resolve();
    };

    // Logout function (Mocked for Demo)
    const logout = async () => {
        setCurrentUser(null);
        setUserProfile(null);
        localStorage.removeItem('surya_mock_auth');
        return Promise.resolve();
    };

    useEffect(() => {
        // Check local storage for mock session on mount
        const isAuth = localStorage.getItem('surya_mock_auth');
        if (isAuth) {
            setCurrentUser({ uid: 'demo-123', email: 'admin@village.gov.in' });
            setUserProfile({ name: 'Demo Administrator', role: 'officer' });
        }
        setLoading(false);
    }, []);

    const value = {
        currentUser,
        userProfile,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
