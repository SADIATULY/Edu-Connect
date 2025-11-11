// server/src/routes/admissionRoutes.js

const express = require('express');
const router = express.Router();
const admissionController = require('../controllers/admissionController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Route to create a new admission application
router.post('/applications', authMiddleware, admissionController.createApplication);

// Route to get all admission applications for a user
router.get('/applications', authMiddleware, admissionController.getUserApplications);

// Alias route for getting user's own applications (more explicit naming)
router.get('/my-applications', authMiddleware, admissionController.getUserApplications);

// Route to get a specific admission application by ID
router.get('/applications/:id', authMiddleware, admissionController.getApplicationById);

// Route to update an admission application
router.put('/applications/:id', authMiddleware, admissionController.updateApplication);

// Route to delete an admission application
router.delete('/applications/:id', authMiddleware, admissionController.deleteApplication);

// Admin routes for managing all admission applications
router.get('/admin/applications', authMiddleware, roleMiddleware('admin'), admissionController.getAllApplications);
router.get('/admin/applications/:id', authMiddleware, roleMiddleware('admin'), admissionController.getApplicationByIdAdmin);
router.put('/admin/applications/:id', authMiddleware, roleMiddleware('admin'), admissionController.updateApplicationAdmin);
router.delete('/admin/applications/:id', authMiddleware, roleMiddleware('admin'), admissionController.deleteApplicationAdmin);

module.exports = router;