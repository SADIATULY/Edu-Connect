// This file contains functions for managing admin-related operations.

import api from './api';

const adminService = {
    // ========== DASHBOARD ==========

    // Get dashboard statistics
    getDashboardStats: async () => {
        try {
            const response = await api.get('/admin/dashboard');
            return response.data;
        } catch (error) {
            throw new Error('Error fetching dashboard stats: ' + error.message);
        }
    },

    // ========== USER MANAGEMENT ==========

    // Fetch all users with pagination and filters
    fetchAllUsers: async (params = {}) => {
        try {
            const { page = 1, limit = 10, search = '', role = '', status = '', sortBy = 'createdAt', order = 'desc' } = params;
            const response = await api.get('/admin/users', {
                params: { page, limit, search, role, status, sortBy, order }
            });
            return response.data;
        } catch (error) {
            throw new Error('Error fetching users: ' + error.message);
        }
    },

    // Fetch a single user by ID
    fetchUserById: async (userId) => {
        try {
            const response = await api.get(`/admin/users/${userId}`);
            return response.data;
        } catch (error) {
            throw new Error('Error fetching user: ' + error.message);
        }
    },

    // Create a new user
    createUser: async (userData) => {
        try {
            const response = await api.post('/admin/users', userData);
            return response.data;
        } catch (error) {
            throw new Error('Error creating user: ' + error.message);
        }
    },

    // Update user information
    updateUser: async (userId, userData) => {
        try {
            const response = await api.put(`/admin/users/${userId}`, userData);
            return response.data;
        } catch (error) {
            throw new Error('Error updating user: ' + error.message);
        }
    },

    // Delete a user
    deleteUser: async (userId) => {
        try {
            const response = await api.delete(`/admin/users/${userId}`);
            return response.data;
        } catch (error) {
            throw new Error('Error deleting user: ' + error.message);
        }
    },

    // ========== ADMISSION MANAGEMENT ==========

    // Fetch all admissions with filters
    fetchAdmissions: async (params = {}) => {
        try {
            const { page = 1, limit = 10, status = '', search = '', sortBy = 'createdAt', order = 'desc' } = params;
            const response = await api.get('/admin/admissions', {
                params: { page, limit, status, search, sortBy, order }
            });
            return response.data;
        } catch (error) {
            throw new Error('Error fetching admissions: ' + error.message);
        }
    },

    // Update admission status
    updateAdmissionStatus: async (admissionId, status) => {
        try {
            const response = await api.put(`/admin/admissions/${admissionId}`, { status });
            return response.data;
        } catch (error) {
            throw new Error('Error updating admission status: ' + error.message);
        }
    },

    // Bulk update admissions
    bulkUpdateAdmissions: async (admissionIds, status) => {
        try {
            const response = await api.put('/admin/admissions/bulk-update', { admissionIds, status });
            return response.data;
        } catch (error) {
            throw new Error('Error bulk updating admissions: ' + error.message);
        }
    },

    // Delete admission
    deleteAdmission: async (admissionId) => {
        try {
            const response = await api.delete(`/admin/admissions/${admissionId}`);
            return response.data;
        } catch (error) {
            throw new Error('Error deleting admission: ' + error.message);
        }
    },

    // ========== RESULT MANAGEMENT ==========

    // Fetch all results
    fetchResults: async (params = {}) => {
        try {
            const response = await api.get('/admin/results', { params });
            return response.data;
        } catch (error) {
            throw new Error('Error fetching results: ' + error.message);
        }
    },

    // Create result
    createResult: async (resultData) => {
        try {
            const response = await api.post('/admin/results', resultData);
            return response.data;
        } catch (error) {
            throw new Error('Error creating result: ' + error.message);
        }
    },

    // Update result
    updateResult: async (resultId, resultData) => {
        try {
            const response = await api.put(`/admin/results/${resultId}`, resultData);
            return response.data;
        } catch (error) {
            throw new Error('Error updating result: ' + error.message);
        }
    },

    // Delete result
    deleteResult: async (resultId) => {
        try {
            const response = await api.delete(`/admin/results/${resultId}`);
            return response.data;
        } catch (error) {
            throw new Error('Error deleting result: ' + error.message);
        }
    },

    // ========== NEWS MANAGEMENT ==========

    // Fetch all news
    fetchNews: async (params = {}) => {
        try {
            const { page = 1, limit = 10, search = '', sortBy = 'createdAt', order = 'desc' } = params;
            const response = await api.get('/admin/news', {
                params: { page, limit, search, sortBy, order }
            });
            return response.data;
        } catch (error) {
            throw new Error('Error fetching news: ' + error.message);
        }
    },

    // Create news article
    createNews: async (newsData) => {
        try {
            const response = await api.post('/admin/news', newsData);
            return response.data;
        } catch (error) {
            throw new Error('Error creating news: ' + error.message);
        }
    },

    // Update news article
    updateNews: async (newsId, newsData) => {
        try {
            const response = await api.put(`/admin/news/${newsId}`, newsData);
            return response.data;
        } catch (error) {
            throw new Error('Error updating news: ' + error.message);
        }
    },

    // Delete news article
    deleteNews: async (newsId) => {
        try {
            const response = await api.delete(`/admin/news/${newsId}`);
            return response.data;
        } catch (error) {
            throw new Error('Error deleting news: ' + error.message);
        }
    },

    // ========== TEXTBOOK MANAGEMENT ==========

    // Fetch all textbooks
    fetchTextbooks: async (params = {}) => {
        try {
            const { page = 1, limit = 10, search = '', gradeLevel = '', subject = '', sortBy = 'createdAt', order = 'desc' } = params;
            const response = await api.get('/admin/textbooks', {
                params: { page, limit, search, gradeLevel, subject, sortBy, order }
            });
            return response.data;
        } catch (error) {
            throw new Error('Error fetching textbooks: ' + error.message);
        }
    },

    // Create textbook
    createTextbook: async (textbookData) => {
        try {
            const response = await api.post('/admin/textbooks', textbookData);
            return response.data;
        } catch (error) {
            throw new Error('Error creating textbook: ' + error.message);
        }
    },

    // Update textbook
    updateTextbook: async (textbookId, textbookData) => {
        try {
            const response = await api.put(`/admin/textbooks/${textbookId}`, textbookData);
            return response.data;
        } catch (error) {
            throw new Error('Error updating textbook: ' + error.message);
        }
    },

    // Delete textbook
    deleteTextbook: async (textbookId) => {
        try {
            const response = await api.delete(`/admin/textbooks/${textbookId}`);
            return response.data;
        } catch (error) {
            throw new Error('Error deleting textbook: ' + error.message);
        }
    },

    // ========== ANALYTICS ==========

    // Fetch platform analytics
    fetchAnalytics: async (params = {}) => {
        try {
            const response = await api.get('/admin/analytics', { params });
            return response.data;
        } catch (error) {
            throw new Error('Error fetching analytics: ' + error.message);
        }
    },

    // ========== SETTINGS ==========

    // Fetch settings
    fetchSettings: async () => {
        try {
            const response = await api.get('/admin/settings');
            return response.data;
        } catch (error) {
            throw new Error('Error fetching settings: ' + error.message);
        }
    },

    // Update platform settings
    updateSettings: async (settingsData) => {
        try {
            const response = await api.put('/admin/settings', settingsData);
            return response.data;
        } catch (error) {
            throw new Error('Error updating settings: ' + error.message);
        }
    },

    // ========== UTILITY FUNCTIONS ==========

    // Export data to CSV
    exportToCSV: (data, filename) => {
        const csvContent = 'data:text/csv;charset=utf-8,' + data;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },

    // Format date for display
    formatDate: (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    },

    // Legacy compatibility methods
    getStats: function () {
        return this.getDashboardStats();
    },

    getRecentUsers: async () => {
        try {
            const response = await api.get('/admin/users', { params: { limit: 5, sortBy: 'createdAt', order: 'desc' } });
            return response.data.data || [];
        } catch (error) {
            throw new Error('Error fetching recent users: ' + error.message);
        }
    },

    getRecentActivities: async () => {
        try {
            // This can be extended based on your activity logging system
            const response = await api.get('/admin/admissions', { params: { limit: 5, sortBy: 'createdAt', order: 'desc' } });
            return response.data.data || [];
        } catch (error) {
            throw new Error('Error fetching recent activities: ' + error.message);
        }
    }
};

export { adminService };
export default adminService;