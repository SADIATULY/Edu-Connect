// server/src/controllers/resultController.js

const Result = require('../models/Result');

// Get all results
exports.getAllResults = async (req, res) => {
    try {
        const results = await Result.find();
        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving results.', error });
    }
};

// Get a specific result by ID
exports.getResultById = async (req, res) => {
    try {
        const result = await Result.findById(req.params.id);
        if (!result) {
            return res.status(404).json({ message: 'Result not found.' });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving result.', error });
    }
};

// Get all results for a specific student
exports.getResultsByStudentId = async (req, res) => {
    try {
        const studentId = req.params.studentId;
        const results = await Result.find({ studentId });
        if (!results) {
            return res.status(404).json({ message: 'No results found for this student.' });
        }
        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving results.', error });
    }
};

// Get results for the authenticated user
exports.getMyResults = async (req, res) => {
    try {
        // The authenticated user's ID is available in req.user
        const userId = req.user._id || req.user.id;
        const results = await Result.find({ studentId: userId }).sort({ year: -1, semester: -1 });
        res.status(200).json(results);
    } catch (error) {
        console.error('Error retrieving user results:', error);
        res.status(500).json({ message: 'Error retrieving results.', error: error.message });
    }
};

// Create a new result entry
exports.createResult = async (req, res) => {
    try {
        const newResult = new Result(req.body);
        await newResult.save();
        res.status(201).json(newResult);
    } catch (error) {
        res.status(400).json({ message: 'Error creating result.', error });
    }
};

// Update an existing result entry
exports.updateResult = async (req, res) => {
    try {
        const resultId = req.params.id;
        const updatedResult = await Result.findByIdAndUpdate(resultId, req.body, { new: true });
        if (!updatedResult) {
            return res.status(404).json({ message: 'Result not found.' });
        }
        res.status(200).json(updatedResult);
    } catch (error) {
        res.status(400).json({ message: 'Error updating result.', error });
    }
};

// Delete a result entry
exports.deleteResult = async (req, res) => {
    try {
        const resultId = req.params.id;
        const deletedResult = await Result.findByIdAndDelete(resultId);
        if (!deletedResult) {
            return res.status(404).json({ message: 'Result not found.' });
        }
        res.status(204).json();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting result.', error });
    }
};