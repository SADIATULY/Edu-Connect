const express = require('express');
const {
    getProfile,
    updateProfile
} = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Get user profile
router.get('/profile', authMiddleware, getProfile);

// Update user profile
router.put('/profile', authMiddleware, updateProfile);

// TODO: Implement these routes
// Get user textbooks
// router.get('/textbooks', authMiddleware, getUserTextbooks);

// Get user results
// router.get('/results', authMiddleware, getUserResults);

// Manage admissions
// router.post('/admissions', authMiddleware, manageAdmissions);

// Get user news
// router.get('/news', authMiddleware, getUserNews);

module.exports = router;