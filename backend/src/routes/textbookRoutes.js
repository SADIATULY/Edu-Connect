// server/src/routes/textbookRoutes.js

const express = require('express');
const router = express.Router();
const textbookController = require('../controllers/textbookController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Route to get all textbooks
router.get('/', textbookController.getAllTextbooks);

// Route to get a specific textbook by ID
router.get('/:id', textbookController.getTextbookById);

// Route to create a new textbook (Admin only)
router.post('/', authMiddleware, roleMiddleware('admin'), textbookController.createTextbook);

// Route to update a textbook by ID (Admin only)
router.put('/:id', authMiddleware, roleMiddleware('admin'), textbookController.updateTextbook);

// Route to delete a textbook by ID (Admin only)
router.delete('/:id', authMiddleware, roleMiddleware('admin'), textbookController.deleteTextbook);

module.exports = router;