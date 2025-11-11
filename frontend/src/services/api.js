// API configuration and axios instance

import axios from 'axios';

// Base API URL - Update with your backend URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Create axios instance with default configuration
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 seconds
});

// Request interceptor to add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('educonnect_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle common error scenarios
        if (error.response) {
            // Server responded with error status
            const { status } = error.response;

            if (status === 401) {
                // Unauthorized - clear token and redirect to login
                localStorage.removeItem('educonnect_token');
                localStorage.removeItem('educonnect_user');
                // Optionally redirect to login page
                // window.location.href = '/signin';
            } else if (status === 403) {
                // Forbidden - user doesn't have permission
                console.error('Access forbidden');
            } else if (status === 404) {
                // Not found
                console.error('Resource not found');
            } else if (status >= 500) {
                // Server error
                console.error('Server error');
            }
        } else if (error.request) {
            // Request was made but no response received
            console.error('Network error - no response from server');
        } else {
            // Something else happened
            console.error('Request error:', error.message);
        }

        return Promise.reject(error);
    }
);

// Export the configured axios instance as default
export default api;

// Also export the base URL for direct use if needed
export { API_URL };