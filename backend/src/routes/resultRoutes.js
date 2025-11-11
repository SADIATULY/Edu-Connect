const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Get results for the authenticated user
router.get('/my-results', authMiddleware, resultController.getMyResults);

// Get all results
router.get('/', authMiddleware, resultController.getAllResults);

// Get a specific result by ID
router.get('/:id', authMiddleware, resultController.getResultById);

// Create a new result (Admin only)
router.post('/', authMiddleware, roleMiddleware('admin'), resultController.createResult);

// Update a result by ID (Admin only)
router.put('/:id', authMiddleware, roleMiddleware('admin'), resultController.updateResult);

// Delete a result by ID (Admin only)
router.delete('/:id', authMiddleware, roleMiddleware('admin'), resultController.deleteResult);

module.exports = router;
