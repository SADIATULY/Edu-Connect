// Admission Service - Frontend API calls for admission management

import api from './api';

const admissionService = {
    /**
     * Submit a new admission application
     * @param {Object} applicationData - The admission application data
     * @returns {Promise} Response with created admission
     */
    submitApplication: async (applicationData) => {
        try {
            const response = await api.post('/admissions/applications', applicationData);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Get all admission applications for the current user
     * @returns {Promise} Array of user's admission applications
     */
    getUserApplications: async () => {
        try {
            const response = await api.get('/admissions/applications');
            return response.data;
        } catch (error) {
            console.error('Error fetching user applications:', error);
            throw error;
        }
    },

    /**
     * Get a specific admission application by ID
     * @param {string} id - Application ID
     * @returns {Promise} Admission application details
     */
    getApplicationById: async (id) => {
        try {
            const response = await api.get(`/admissions/applications/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching application:', error);
            throw error;
        }
    },

    /**
     * Update an admission application
     * @param {string} id - Application ID
     * @param {Object} updateData - Data to update
     * @returns {Promise} Updated admission application
     */
    updateApplication: async (id, updateData) => {
        try {
            const response = await api.put(`/admissions/applications/${id}`, updateData);
            return response.data;
        } catch (error) {
            console.error('Error updating application:', error);
            throw error;
        }
    },

    /**
     * Delete an admission application
     * @param {string} id - Application ID
     * @returns {Promise} Deletion confirmation
     */
    deleteApplication: async (id) => {
        try {
            const response = await api.delete(`/admissions/applications/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error deleting application:', error);
            throw error;
        }
    },

    /**
     * Get admission statistics for the user
     * @returns {Promise} Object with admission stats
     */
    getAdmissionStats: async () => {
        try {
            const applications = await admissionService.getUserApplications();

            const stats = {
                total: applications.length,
                pending: applications.filter(app => app.status === 'Pending').length,
                approved: applications.filter(app => app.status === 'Approved').length,
                rejected: applications.filter(app => app.status === 'Rejected').length,
                underReview: applications.filter(app => app.status === 'Under Review').length,
            };

            return stats;
        } catch (error) {
            console.error('Error calculating admission stats:', error);
            throw error;
        }
    },

    /**
     * Check if user has any pending applications
     * @returns {Promise<boolean>} True if user has pending applications
     */
    hasPendingApplications: async () => {
        try {
            const applications = await admissionService.getUserApplications();
            return applications.some(app => app.status === 'Pending' || app.status === 'Under Review');
        } catch (error) {
            console.error('Error checking pending applications:', error);
            return false;
        }
    }
};

export default admissionService;
