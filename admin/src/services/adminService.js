import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Unauthorized - clear auth and redirect to login
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

const adminService = {
    // ==================== AUTH ====================
    login: async (credentials) => {
        const response = await api.post('/auth/signin', credentials);
        return response.data;
    },

    // ==================== DASHBOARD ====================
    getDashboardStats: async () => {
        const response = await api.get('/admin/dashboard');
        return response.data;
    },

    // ==================== USER MANAGEMENT ====================
    getUsers: async (params = {}) => {
        const response = await api.get('/admin/users', { params });
        return response.data;
    },

    getUserById: async (id) => {
        const response = await api.get(`/admin/users/${id}`);
        return response.data;
    },

    createUser: async (userData) => {
        const response = await api.post('/admin/users', userData);
        return response.data;
    },

    updateUser: async (id, userData) => {
        const response = await api.put(`/admin/users/${id}`, userData);
        return response.data;
    },

    deleteUser: async (id) => {
        const response = await api.delete(`/admin/users/${id}`);
        return response.data;
    },

    // ==================== ADMISSION MANAGEMENT ====================
    getAdmissions: async (params = {}) => {
        const response = await api.get('/admissions/admin/applications', { params });
        // Backend returns array directly, not wrapped in data property
        return Array.isArray(response.data) ? response.data : [];
    },

    getAdmissionById: async (id) => {
        const response = await api.get(`/admissions/admin/applications/${id}`);
        return response.data;
    },

    updateAdmission: async (id, data) => {
        const response = await api.put(`/admissions/admin/applications/${id}`, data);
        return response.data;
    },

    deleteAdmission: async (id) => {
        const response = await api.delete(`/admissions/admin/applications/${id}`);
        return response.data;
    },

    approveAdmission: async (id, adminRemarks = '') => {
        const response = await api.put(`/admissions/admin/applications/${id}`, {
            status: 'Approved',
            adminRemarks
        });
        return response.data;
    },

    rejectAdmission: async (id, adminRemarks = '') => {
        const response = await api.put(`/admissions/admin/applications/${id}`, {
            status: 'Rejected',
            adminRemarks
        });
        return response.data;
    },

    setUnderReview: async (id, adminRemarks = '') => {
        const response = await api.put(`/admissions/admin/applications/${id}`, {
            status: 'Under Review',
            adminRemarks
        });
        return response.data;
    },

    // ==================== RESULT MANAGEMENT ====================
    getResults: async (params = {}) => {
        const response = await api.get('/admin/results', { params });
        return response.data;
    },

    createResult: async (resultData) => {
        const response = await api.post('/admin/results', resultData);
        return response.data;
    },

    updateResult: async (id, resultData) => {
        const response = await api.put(`/admin/results/${id}`, resultData);
        return response.data;
    },

    deleteResult: async (id) => {
        const response = await api.delete(`/admin/results/${id}`);
        return response.data;
    },

    // ==================== NEWS MANAGEMENT ====================
    getNews: async (params = {}) => {
        const response = await api.get('/admin/news', { params });
        return response.data;
    },

    createNews: async (newsData) => {
        const response = await api.post('/admin/news', newsData);
        return response.data;
    },

    updateNews: async (id, newsData) => {
        const response = await api.put(`/admin/news/${id}`, newsData);
        return response.data;
    },

    deleteNews: async (id) => {
        const response = await api.delete(`/admin/news/${id}`);
        return response.data;
    },

    // ==================== TEXTBOOK MANAGEMENT ====================
    getTextbooks: async (params = {}) => {
        const response = await api.get('/admin/textbooks', { params });
        return response.data;
    },

    createTextbook: async (textbookData) => {
        const response = await api.post('/admin/textbooks', textbookData);
        return response.data;
    },

    updateTextbook: async (id, textbookData) => {
        const response = await api.put(`/admin/textbooks/${id}`, textbookData);
        return response.data;
    },

    deleteTextbook: async (id) => {
        const response = await api.delete(`/admin/textbooks/${id}`);
        return response.data;
    },

    // ==================== ANALYTICS ====================
    getAnalytics: async () => {
        const response = await api.get('/admin/analytics');
        return response.data;
    },

    // ==================== FILE UPLOAD ====================
    uploadFile: async (file, type = 'general') => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', type);

        const response = await api.post('/admin/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
};

export default adminService;
