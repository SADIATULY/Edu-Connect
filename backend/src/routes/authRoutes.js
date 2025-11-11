const express = require('express');
const { signUp, signIn, forgotPassword, resetPassword } = require('../controllers/authController');
const { validateSignUp, validateSignIn } = require('../middleware/validationMiddleware');
const passport = require('../config/passport');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Generate JWT Token
const generateToken = (userId, role) => {
    return jwt.sign(
        { id: userId, role: role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
};

// Test route
router.get('/test', (req, res) => {
    res.json({ message: 'Auth routes are working!' });
});

// Sign Up Route
router.post('/signup', validateSignUp, signUp);

// Sign In Route
router.post('/signin', validateSignIn, signIn);

// Forgot Password Route
router.post('/forgot-password', forgotPassword);

// Reset Password Route
router.post('/reset-password/:token', resetPassword);

// Google OAuth Routes
router.get('/google',
    passport.authenticate('google', {
        scope: ['profile', 'email']
    })
);

router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: `${process.env.CLIENT_URL || 'http://localhost:3000'}/signin?error=google_auth_failed`,
        session: false
    }),
    (req, res) => {
        // Generate JWT token
        const token = generateToken(req.user._id, req.user.role);

        // Redirect to frontend with token
        res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/auth/google/success?token=${token}&user=${encodeURIComponent(JSON.stringify({
            id: req.user._id,
            fullName: req.user.fullName,
            email: req.user.email,
            role: req.user.role,
            avatar: req.user.profilePicture || req.user.avatar
        }))}`);
    }
);

module.exports = router;