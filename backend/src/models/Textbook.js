// server/src/models/Textbook.js

const mongoose = require('mongoose');

const textbookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    publicationYear: {
        type: Number,
        required: true
    },
    subject: {
        type: String,
        required: true,
        trim: true
    },
    gradeLevel: {
        type: String,
        required: true,
        trim: true
    },
    isbn: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    digitalLink: {
        type: String,
        required: true,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

const Textbook = mongoose.model('Textbook', textbookSchema);

module.exports = Textbook;