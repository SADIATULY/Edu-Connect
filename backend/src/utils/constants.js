// This file contains constant values used throughout the backend.

const USER_ROLES = {
    USER: 'user',
    ADMIN: 'admin',
};

const API_ENDPOINTS = {
    AUTH: {
        SIGN_IN: '/api/auth/signin',
        SIGN_UP: '/api/auth/signup',
        FORGOT_PASSWORD: '/api/auth/forgot-password',
    },
    USER: {
        PROFILE: '/api/user/profile',
        TEXTBOOKS: '/api/user/textbooks',
        RESULTS: '/api/user/results',
        ADMISSIONS: '/api/user/admissions',
        AI_ASSISTANT: '/api/user/ai-assistant',
        NEWS: '/api/user/news',
    },
    ADMIN: {
        DASHBOARD: '/api/admin/dashboard',
        USER_MANAGEMENT: '/api/admin/users',
        CONTENT_MANAGEMENT: '/api/admin/content',
        RESULT_MANAGEMENT: '/api/admin/results',
        ADMISSION_MANAGEMENT: '/api/admin/admissions',
        ANALYTICS: '/api/admin/analytics',
        SETTINGS: '/api/admin/settings',
    },
};

const MESSAGES = {
    SUCCESS: {
        SIGN_IN: 'Successfully signed in!',
        SIGN_UP: 'Account created successfully!',
        PASSWORD_RESET: 'Password reset link sent to your email!',
    },
    ERROR: {
        SIGN_IN: 'Invalid email or password.',
        SIGN_UP: 'Error creating account. Please try again.',
        PASSWORD_RESET: 'Error sending password reset link. Please try again.',
    },
};

module.exports = {
    USER_ROLES,
    API_ENDPOINTS,
    MESSAGES,
};