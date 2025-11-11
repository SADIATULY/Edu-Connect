// server/src/models/Admission.js

const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    applicationId: {
        type: String,
        required: true
    },
    // Personal Information
    fullName: {
        type: String,
        required: true
    },
    fatherName: {
        type: String,
        required: false
    },
    motherName: {
        type: String,
        required: false
    },
    dateOfBirth: {
        type: Date,
        required: false
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        required: false
    },
    nationality: {
        type: String,
        default: 'Bangladeshi'
    },
    religion: {
        type: String
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: false
    },
    permanentAddress: {
        type: String,
        required: false
    },
    presentAddress: {
        type: String,
        required: false
    },
    // Previous Education - SSC
    sscBoard: String,
    sscRoll: String,
    sscRegNo: String,
    sscYear: String,
    sscGPA: Number,
    // Previous Education - HSC
    hscBoard: String,
    hscRoll: String,
    hscRegNo: String,
    hscYear: String,
    hscGPA: Number,
    // Institution Selection
    selectedUniversity: {
        type: String,
        required: true
    },
    selectedUnit: String,
    selectedProgram: {
        type: String,
        required: true
    },
    // Documents
    photo: String,
    signature: String,
    sscCertificate: String,
    hscCertificate: String,
    // Fee Details
    serviceFee: {
        type: Number,
        default: 100
    },
    admissionFee: {
        type: Number,
        default: 0
    },
    totalFee: {
        type: Number,
        required: true
    },
    // Payment Details
    paymentMethod: String,
    paymentId: String,
    paymentStatus: {
        type: String,
        enum: ['Pending', 'Completed', 'Failed'],
        default: 'Completed'
    },
    // Application Status
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected', 'Under Review'],
        default: 'Pending'
    },
    adminRemarks: {
        type: String,
        default: ''
    },
    approvedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    approvedAt: {
        type: Date
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Index for faster queries
admissionSchema.index({ userId: 1, status: 1 });
admissionSchema.index({ applicationId: 1 }, { unique: true });

module.exports = mongoose.model('Admission', admissionSchema);