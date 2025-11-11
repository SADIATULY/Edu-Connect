const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true,
        minlength: [3, 'Name must be at least 3 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
    },
    phone: {
        type: String,
        required: function () {
            return !this.googleId; // Phone not required for Google auth
        },
        trim: true,
        validate: {
            validator: function (v) {
                if (!v) return true; // Allow empty if not required
                // Allow formats: 01XXXXXXXXX or +8801XXXXXXXXX or 8801XXXXXXXXX
                return /^(\+?88)?01[0-9]{9}$/.test(v);
            },
            message: 'Please provide a valid phone number (e.g., 01712345678 or +8801712345678)'
        }
    },
    password: {
        type: String,
        required: function () {
            return !this.googleId; // Password not required for Google auth
        },
        minlength: [8, 'Password must be at least 8 characters'],
        select: false // Don't include password in queries by default
    },
    googleId: {
        type: String,
        sparse: true,
        unique: true
    },
    profilePicture: {
        type: String,
        default: ''
    },
    authProvider: {
        type: String,
        enum: ['local', 'google'],
        default: 'local'
    },
    role: {
        type: String,
        enum: ['student', 'teacher', 'parent', 'admin'],
        default: 'student'
    },
    studentId: {
        type: String,
        trim: true,
        default: ''
    },
    grade: {
        type: String,
        default: ''
    },
    institution: {
        type: String,
        trim: true,
        default: ''
    },
    avatar: {
        type: String,
        default: '/assets/images/default-avatar.png'
    },
    // Additional profile fields
    address: {
        type: String,
        trim: true,
        default: ''
    },
    dateOfBirth: {
        type: Date,
        default: null
    },
    bloodGroup: {
        type: String,
        enum: ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        default: ''
    },
    gender: {
        type: String,
        enum: ['', 'Male', 'Female', 'Other'],
        default: ''
    },
    nationality: {
        type: String,
        default: 'Bangladeshi'
    },
    religion: {
        type: String,
        enum: ['', 'Islam', 'Hinduism', 'Buddhism', 'Christianity', 'Other'],
        default: ''
    },
    fatherName: {
        type: String,
        trim: true,
        default: ''
    },
    motherName: {
        type: String,
        trim: true,
        default: ''
    },
    guardianPhone: {
        type: String,
        trim: true,
        default: '',
        validate: {
            validator: function (v) {
                if (!v || v === '') return true; // Allow empty
                // Allow formats: 01XXXXXXXXX or +8801XXXXXXXXX or 8801XXXXXXXXX
                return /^(\+?88)?01[0-9]{9}$/.test(v);
            },
            message: 'Please provide a valid phone number (e.g., 01712345678 or +8801712345678)'
        }
    },
    isActive: {
        type: Boolean,
        default: true
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    emailVerificationToken: String,
    emailVerificationExpires: Date,
    resetPasswordToken: String,
    resetPasswordExpires: Date,
    lastLogin: {
        type: Date
    },
    loginAttempts: {
        type: Number,
        default: 0
    },
    lockUntil: Date,
    preferences: {
        language: {
            type: String,
            enum: ['en', 'bn'],
            default: 'en'
        },
        notifications: {
            email: { type: Boolean, default: true },
            sms: { type: Boolean, default: false },
            push: { type: Boolean, default: true }
        },
        theme: {
            type: String,
            enum: ['light', 'dark', 'auto'],
            default: 'light'
        }
    },
    stats: {
        textbooksAccessed: { type: Number, default: 0 },
        coursesEnrolled: { type: Number, default: 0 },
        achievements: { type: Number, default: 0 },
        studyHours: { type: Number, default: 0 }
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Indexes (email already has unique: true, so we don't need to index it again)
userSchema.index({ phone: 1 });
userSchema.index({ role: 1 });
userSchema.index({ isActive: 1 });

// Virtual for account locked status
userSchema.virtual('isLocked').get(function () {
    return !!(this.lockUntil && this.lockUntil > Date.now());
});

// Method to compare password
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};

// Method to increment login attempts
userSchema.methods.incrementLoginAttempts = function () {
    // If lock has expired, restart at 1
    if (this.lockUntil && this.lockUntil < Date.now()) {
        return this.updateOne({
            $set: { loginAttempts: 1 },
            $unset: { lockUntil: 1 }
        });
    }

    // Otherwise, increment attempts
    const updates = { $inc: { loginAttempts: 1 } };

    // Lock account after 5 failed attempts for 2 hours
    const maxAttempts = 5;
    if (this.loginAttempts + 1 >= maxAttempts && !this.isLocked) {
        updates.$set = { lockUntil: Date.now() + 2 * 60 * 60 * 1000 };
    }

    return this.updateOne(updates);
};

// Method to reset login attempts
userSchema.methods.resetLoginAttempts = function () {
    return this.updateOne({
        $set: { loginAttempts: 0 },
        $unset: { lockUntil: 1 }
    });
};

// Pre-save middleware to update timestamps
userSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('User', userSchema);