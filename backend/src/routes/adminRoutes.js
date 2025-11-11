const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Admin Dashboard
router.get('/dashboard', authMiddleware, roleMiddleware('admin'), adminController.getDashboard);

// User Management
router.get('/users', authMiddleware, roleMiddleware('admin'), adminController.getUsers);
router.get('/users/:id', authMiddleware, roleMiddleware('admin'), adminController.getUserById);
router.post('/users', authMiddleware, roleMiddleware('admin'), adminController.createUser);
router.put('/users/:id', authMiddleware, roleMiddleware('admin'), adminController.updateUser);
router.delete('/users/:id', authMiddleware, roleMiddleware('admin'), adminController.deleteUser);

// Content Management
router.get('/content', authMiddleware, roleMiddleware('admin'), adminController.getContent);
router.post('/content', authMiddleware, roleMiddleware('admin'), adminController.createContent);
router.put('/content/:id', authMiddleware, roleMiddleware('admin'), adminController.updateContent);
router.delete('/content/:id', authMiddleware, roleMiddleware('admin'), adminController.deleteContent);

// Result Management
router.get('/results', authMiddleware, roleMiddleware('admin'), adminController.getResults);
router.post('/results', authMiddleware, roleMiddleware('admin'), adminController.createResult);
router.put('/results/:id', authMiddleware, roleMiddleware('admin'), adminController.updateResult);
router.delete('/results/:id', authMiddleware, roleMiddleware('admin'), adminController.deleteResult);

// Admission Management
router.get('/admissions', authMiddleware, roleMiddleware('admin'), adminController.getAdmissions);
router.post('/admissions', authMiddleware, roleMiddleware('admin'), adminController.createAdmission);
router.put('/admissions/:id', authMiddleware, roleMiddleware('admin'), adminController.updateAdmission);
router.delete('/admissions/:id', authMiddleware, roleMiddleware('admin'), adminController.deleteAdmission);
router.put('/admissions/bulk-update', authMiddleware, roleMiddleware('admin'), adminController.bulkUpdateAdmissions);

// News Management
router.get('/news', authMiddleware, roleMiddleware('admin'), adminController.getNews);
router.post('/news', authMiddleware, roleMiddleware('admin'), adminController.createNews);
router.put('/news/:id', authMiddleware, roleMiddleware('admin'), adminController.updateNews);
router.delete('/news/:id', authMiddleware, roleMiddleware('admin'), adminController.deleteNews);

// Textbook Management
router.get('/textbooks', authMiddleware, roleMiddleware('admin'), adminController.getTextbooks);
router.post('/textbooks', authMiddleware, roleMiddleware('admin'), adminController.createTextbook);
router.put('/textbooks/:id', authMiddleware, roleMiddleware('admin'), adminController.updateTextbook);
router.delete('/textbooks/:id', authMiddleware, roleMiddleware('admin'), adminController.deleteTextbook);

// Analytics
router.get('/analytics', authMiddleware, roleMiddleware('admin'), adminController.getAnalytics);

// Settings
router.get('/settings', authMiddleware, roleMiddleware('admin'), adminController.getSettings);
router.put('/settings', authMiddleware, roleMiddleware('admin'), adminController.updateSettings);

module.exports = router;