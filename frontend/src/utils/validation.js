// client/src/utils/validation.js

export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const validatePassword = (password) => {
    return password.length >= 6; // Minimum length of 6 characters
};

export const validateUsername = (username) => {
    const regex = /^[a-zA-Z0-9_]{3,20}$/; // Alphanumeric and underscores, 3-20 characters
    return regex.test(username);
};

export const validateRequiredField = (value) => {
    return value.trim() !== '';
};

export const validateForm = (formData) => {
    const errors = {};

    if (!validateRequiredField(formData.username)) {
        errors.username = 'Username is required';
    } else if (!validateUsername(formData.username)) {
        errors.username = 'Username must be 3-20 characters long and can only contain letters, numbers, and underscores';
    }

    if (!validateRequiredField(formData.email)) {
        errors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
        errors.email = 'Email is not valid';
    }

    if (!validateRequiredField(formData.password)) {
        errors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
        errors.password = 'Password must be at least 6 characters long';
    }

    return errors;
};