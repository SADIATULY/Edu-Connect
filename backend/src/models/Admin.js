// server/src/models/Admin.js

const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    role: {
        type: String,
        default: 'admin'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Method to compare password for authentication
adminSchema.methods.comparePassword = function(password) {
    return this.password === password; // Replace with a proper hashing comparison in production
};

const Admin = mongoose.model('Admin', adminSchema);

module.exports = Admin;