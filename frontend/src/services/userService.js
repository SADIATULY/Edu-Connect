// userService.js

import api from './api';

const userService = {
    // Function to get user profile
    getUserProfile: async () => {
        try {
            const response = await api.get('/users/profile');
            return response.data;
        } catch (error) {
            console.error('getUserProfile error:', error.response?.data || error.message);
            if (error.response?.status === 401) {
                throw new Error('Authentication required. Please log in.');
            } else if (error.response?.status === 404) {
                throw new Error('User profile not found');
            }
            throw new Error(error.response?.data?.message || 'Error fetching user profile');
        }
    },

    // Function to update user profile
    updateUserProfile: async (userData) => {
        try {
            const response = await api.put('/users/profile', userData);
            return response.data;
        } catch (error) {
            console.error('updateUserProfile error:', error.response?.data || error.message);
            if (error.response?.status === 401) {
                throw new Error('Authentication required. Please log in.');
            } else if (error.response?.status === 404) {
                throw new Error('User profile not found');
            }
            throw new Error(error.response?.data?.message || 'Error updating user profile');
        }
    },

    // Function to fetch user textbooks
    getUserTextbooks: async (userId) => {
        try {
            const response = await api.get(`/users/${userId}/textbooks`);
            return response.data;
        } catch (error) {
            throw new Error('Error fetching user textbooks');
        }
    },

    // Function to check user results
    getUserResults: async () => {
        try {
            const response = await api.get('/results/my-results');
            return response.data;
        } catch (error) {
            console.error('getUserResults error:', error.response?.data || error.message);
            if (error.response?.status === 401) {
                throw new Error('Authentication required. Please log in.');
            } else if (error.response?.status === 404) {
                throw new Error('No results found');
            }
            throw new Error(error.response?.data?.message || 'Error fetching user results');
        }
    },

    // Function to manage admission applications
    manageAdmissions: async (userId, admissionData) => {
        try {
            const response = await api.post(`/users/${userId}/admissions`, admissionData);
            return response.data;
        } catch (error) {
            throw new Error('Error managing admissions');
        }
    }
};

export { userService };
export default userService;