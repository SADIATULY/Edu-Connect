// This file contains helper functions for the backend.

const generateResponse = (status, message, data = null) => {
    return {
        status,
        message,
        data
    };
};

const isEmpty = (value) => {
    return value === undefined || value === null || value.trim() === '';
};

const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

const hashPassword = async (password) => {
    const bcrypt = require('bcrypt');
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
};

const comparePassword = async (password, hashedPassword) => {
    const bcrypt = require('bcrypt');
    return await bcrypt.compare(password, hashedPassword);
};

module.exports = {
    generateResponse,
    isEmpty,
    validateEmail,
    hashPassword,
    comparePassword
};