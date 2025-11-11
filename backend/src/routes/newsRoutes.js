const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Get all news articles
router.get('/', newsController.getAllNews);

// Get a single news article by ID
router.get('/:id', newsController.getNewsById);

// Create a new news article (Admin only)
router.post('/', authMiddleware, roleMiddleware('admin'), newsController.createNews);

// Update a news article by ID (Admin only)
router.put('/:id', authMiddleware, roleMiddleware('admin'), newsController.updateNews);

// Delete a news article by ID (Admin only)
router.delete('/:id', authMiddleware, roleMiddleware('admin'), newsController.deleteNews);

module.exports = router;