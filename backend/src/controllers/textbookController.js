// server/src/controllers/textbookController.js

const Textbook = require('../models/Textbook');

// Get all textbooks
exports.getAllTextbooks = async (req, res) => {
    try {
        const textbooks = await Textbook.find();
        res.status(200).json(textbooks);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving textbooks', error });
    }
};

// Get a textbook by ID
exports.getTextbookById = async (req, res) => {
    const { id } = req.params;
    try {
        const textbook = await Textbook.findById(id);
        if (!textbook) {
            return res.status(404).json({ message: 'Textbook not found' });
        }
        res.status(200).json(textbook);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving textbook', error });
    }
};

// Create a new textbook
exports.createTextbook = async (req, res) => {
    const newTextbook = new Textbook(req.body);
    try {
        const savedTextbook = await newTextbook.save();
        res.status(201).json(savedTextbook);
    } catch (error) {
        res.status(400).json({ message: 'Error creating textbook', error });
    }
};

// Update a textbook by ID
exports.updateTextbook = async (req, res) => {
    const { id } = req.params;
    try {
        const updatedTextbook = await Textbook.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedTextbook) {
            return res.status(404).json({ message: 'Textbook not found' });
        }
        res.status(200).json(updatedTextbook);
    } catch (error) {
        res.status(400).json({ message: 'Error updating textbook', error });
    }
};

// Delete a textbook by ID
exports.deleteTextbook = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedTextbook = await Textbook.findByIdAndDelete(id);
        if (!deletedTextbook) {
            return res.status(404).json({ message: 'Textbook not found' });
        }
        res.status(200).json({ message: 'Textbook deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting textbook', error });
    }
};