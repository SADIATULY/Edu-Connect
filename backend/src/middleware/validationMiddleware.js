// validationMiddleware.js

const { body, validationResult } = require('express-validator');

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const errorMessages = errors.array().map(err => err.msg).join(', ');
        return res.status(400).json({
            success: false,
            message: errorMessages,
            errors: errors.array()
        });
    }
    next();
};

const validateSignUp = [
    body('fullName')
        .notEmpty().withMessage('Full name is required')
        .isLength({ min: 3 }).withMessage('Name must be at least 3 characters'),
    body('email')
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Invalid email format')
        .normalizeEmail(),
    body('phone')
        .notEmpty().withMessage('Phone number is required')
        .matches(/^(\+?880)?01[0-9]{9}$/).withMessage('Invalid phone number format'),
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('confirmPassword')
        .notEmpty().withMessage('Please confirm your password')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Passwords do not match');
            }
            return true;
        }),
    body('role')
        .optional()
        .isIn(['student', 'teacher', 'parent', 'admin']).withMessage('Invalid role'),
    body('grade')
        .optional(),
    body('institution')
        .optional(),
    body('agreeToTerms')
        .custom((value) => {
            if (value !== true && value !== 'true') {
                throw new Error('You must agree to the terms and conditions');
            }
            return true;
        }),
    handleValidationErrors
];

const validateSignIn = [
    body('email')
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Invalid email format')
        .normalizeEmail(),
    body('password')
        .notEmpty().withMessage('Password is required'),
    handleValidationErrors
];

const validateUserProfileUpdate = [
    body('fullName')
        .optional()
        .notEmpty().withMessage('Full name cannot be empty')
        .isLength({ min: 3 }).withMessage('Name must be at least 3 characters'),
    body('email')
        .optional()
        .isEmail().withMessage('Invalid email format')
        .normalizeEmail(),
    body('phone')
        .optional()
        .matches(/^01[0-9]{9}$/).withMessage('Invalid Bangladesh phone number'),
    handleValidationErrors
];

const validateAdmissionApplication = [
    body('studentId')
        .notEmpty().withMessage('Student ID is required'),
    body('program')
        .notEmpty().withMessage('Program is required'),
    handleValidationErrors
];

module.exports = {
    validateSignUp,
    validateSignIn,
    validateUserProfileUpdate,
    validateAdmissionApplication,
    handleValidationErrors,
};