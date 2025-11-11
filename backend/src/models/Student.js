// server/src/models/Student.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    dateOfBirth: {
        type: Date,
        required: true,
    },
    enrollmentYear: {
        type: Number,
        required: true,
    },
    courses: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
    }],
    results: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Result',
    }],
    admissions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admission',
    }],
}, {
    timestamps: true,
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;