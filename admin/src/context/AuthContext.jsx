import { createContext, useState, useContext, useEffect } from 'react';
import adminService from '../services/adminService';
import { toast } from 'react-toastify';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in on mount
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('adminToken');
            const userData = localStorage.getItem('adminUser');

            if (token && userData) {
                try {
                    setUser(JSON.parse(userData));
                } catch (error) {
                    console.error('Error parsing user data:', error);
                    localStorage.removeItem('adminToken');
                    localStorage.removeItem('adminUser');
                }
            }
            setLoading(false);
        };

        checkAuth();
    }, []);

    const login = async (email, password) => {
        try {
            const response = await adminService.login({ email, password });

            if (response.success) {
                const { token, user: userData } = response;

                // Check if user has admin role
                if (userData.role !== 'admin') {
                    toast.error('Access denied. Admin privileges required.');
                    return { success: false, message: 'Insufficient permissions' };
                }

                // Store token and user data
                localStorage.setItem('adminToken', token);
                localStorage.setItem('adminUser', JSON.stringify(userData));

                setUser(userData);
                toast.success('Login successful!');
                return { success: true };
            } else {
                toast.error(response.message || 'Login failed');
                return { success: false, message: response.message };
            }
        } catch (error) {
            console.error('Login error:', error);
            const message = error.response?.data?.message || 'Login failed. Please try again.';
            toast.error(message);
            return { success: false, message };
        }
    };

    const logout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        setUser(null);
        toast.info('Logged out successfully');
    };

    const updateUser = (userData) => {
        setUser(userData);
        localStorage.setItem('adminUser', JSON.stringify(userData));
    };

    const value = {
        user,
        loading,
        login,
        logout,
        updateUser,
        isAuthenticated: !!user,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
