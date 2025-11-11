import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Check if user is already logged in
        const currentUser = authService.getCurrentUser();
        if (currentUser) {
            setUser(currentUser);
        }
        setLoading(false);
    }, []);

    const login = async (email, password, rememberMe = false) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authService.signIn(email, password, rememberMe);
            setUser(response.user);
            return response;
        } catch (err) {
            setError(err.message || 'Login failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const signup = async (userData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authService.signUp(userData);
            return response;
        } catch (err) {
            setError(err.message || 'Signup failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            await authService.signOut();
            setUser(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const updateUserData = (userData) => {
        setUser(userData);
        authService.updateUser(userData);
    };

    const setToken = (token) => {
        localStorage.setItem('token', token);
    };

    const value = {
        user,
        setUser,
        setToken,
        loading,
        error,
        login,
        signup,
        logout,
        updateUserData,
        isAuthenticated: authService.isAuthenticated(),
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};