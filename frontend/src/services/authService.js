// authService.js
import api from './api';

const TOKEN_KEY = 'educonnect_token';
const USER_KEY = 'educonnect_user';

const authService = {
    signUp: async (userData) => {
        try {
            const response = await api.post('/auth/signup', userData);
            return response.data;
        } catch (error) {
            console.error('SignUp error:', error);

            // Handle error response
            if (error.response?.data) {
                throw new Error(error.response.data.message || 'Sign up failed');
            } else if (error.request) {
                throw new Error('Unable to connect to server. Please check your internet connection.');
            } else {
                throw new Error(error.message || 'Sign up failed');
            }
        }
    },

    signIn: async (email, password, rememberMe = false) => {
        try {
            const response = await api.post('/auth/signin', { email, password, rememberMe });

            // Store token and user data
            if (response.data.token) {
                localStorage.setItem(TOKEN_KEY, response.data.token);
                localStorage.setItem(USER_KEY, JSON.stringify(response.data.user));

                // Set token in api headers
                api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
            }

            return response.data;
        } catch (error) {
            throw error.response?.data || { message: 'Sign in failed' };
        }
    },

    signOut: async () => {
        try {
            await api.post('/auth/signout');
        } catch (error) {
            console.error('Signout error:', error);
        } finally {
            // Clear local storage
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem(USER_KEY);
            delete api.defaults.headers.common['Authorization'];
        }
    },

    forgotPassword: async (email) => {
        try {
            const response = await api.post('/auth/forgot-password', { email });
            return response.data;
        } catch (error) {
            throw error.response?.data || { message: 'Password reset request failed' };
        }
    },

    resetPassword: async (token, newPassword) => {
        try {
            const response = await api.post(`/auth/reset-password/${token}`, { newPassword });
            return response.data;
        } catch (error) {
            throw error.response?.data || { message: 'Password reset failed' };
        }
    },

    getCurrentUser: () => {
        try {
            const userStr = localStorage.getItem(USER_KEY);
            return userStr ? JSON.parse(userStr) : null;
        } catch (error) {
            return null;
        }
    },

    getToken: () => {
        return localStorage.getItem(TOKEN_KEY);
    },

    isAuthenticated: () => {
        return !!localStorage.getItem(TOKEN_KEY);
    },

    updateUser: (user) => {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    },

    verifyEmail: async (token) => {
        try {
            const response = await api.post('/auth/verify-email', { token });
            return response.data;
        } catch (error) {
            throw error.response?.data || { message: 'Email verification failed' };
        }
    },

    changePassword: async (currentPassword, newPassword) => {
        try {
            const response = await api.post('/auth/change-password', {
                currentPassword,
                newPassword
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || { message: 'Password change failed' };
        }
    }
};

// Initialize token from storage
const token = authService.getToken();
if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export { authService };
export default authService;