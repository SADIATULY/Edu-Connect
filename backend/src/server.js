const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors({
    origin: [
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:3002',
        'http://localhost:3003',
        'http://localhost:5173',
        'http://127.0.0.1:3000',
        'http://127.0.0.1:3001',
        'http://127.0.0.1:3002',
        'http://127.0.0.1:3003',
        'http://127.0.0.1:5173',
        'http://localhost:5001',
        'http://192.168.135.109:3000',
        'http://192.168.135.109:3001',
        'http://192.168.135.109:3002',
        'http://192.168.135.109:3003'
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    exposedHeaders: ['Content-Range', 'X-Content-Range']
}));

// Increase payload limit for file uploads (base64 images)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || process.env.DATABASE_URL || 'mongodb://localhost:27017/EduConnect';
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('MongoDB connected successfully');
        console.log('Database:', mongoose.connection.name);
    })
    .catch(err => console.error('MongoDB connection error:', err));

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const textbookRoutes = require('./routes/textbookRoutes');
const resultRoutes = require('./routes/resultRoutes');
const admissionRoutes = require('./routes/admissionRoutes');
const newsRoutes = require('./routes/newsRoutes');

// Health check endpoint
app.get('/', (req, res) => {
    res.json({ status: 'OK', message: 'EduConnect API Server is running', timestamp: new Date() });
});

app.get('/api', (req, res) => {
    res.json({ status: 'OK', message: 'API is working', version: '1.0.0' });
});

// Log all registered routes for debugging
app._router.stack.forEach((middleware) => {
    if (middleware.route) {
        console.log('Route registered:', middleware.route.path);
    }
});

// Use routes
console.log('Mounting auth routes at /api/auth');
app.use('/api/auth', authRoutes);
console.log('Mounting user routes at /api/users');
app.use('/api/users', userRoutes);
console.log('Mounting admin routes at /api/admin');
app.use('/api/admin', adminRoutes);
console.log('Mounting textbook routes at /api/textbooks');
app.use('/api/textbooks', textbookRoutes);
console.log('Mounting result routes at /api/results');
app.use('/api/results', resultRoutes);
console.log('Mounting admission routes at /api/admissions');
app.use('/api/admissions', admissionRoutes);
console.log('Mounting news routes at /api/news');
app.use('/api/news', newsRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('=== ERROR OCCURRED ===');
    console.error('Path:', req.path);
    console.error('Method:', req.method);
    console.error('Error:', err);
    console.error('Stack:', err.stack);
    console.error('=====================');

    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        message: err.message || 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
});

// Start server
const PORT = parseInt(process.env.PORT, 10) || 5001;
const HOST = '0.0.0.0';
app.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api`);
}).on('error', (err) => {
    console.error('Server error:', err);
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Please use a different port.`);
    }
    process.exit(1);
});