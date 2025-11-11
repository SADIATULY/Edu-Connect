const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./src/models/User');

async function createTestUser() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Check if user already exists
        const existingUser = await User.findOne({ email: 'test@student.com' });
        if (existingUser) {
            console.log('\n❌ Test user already exists!');
            console.log('Email: test@student.com');
            console.log('Password: test123');
            console.log('\nYou can log in with these credentials.');
            process.exit(0);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash('test123', 10);

        // Create test user
        const testUser = new User({
            fullName: 'Test Student',
            email: 'test@student.com',
            phone: '01712345678',
            password: hashedPassword,
            role: 'student',
            studentId: 'STU001',
            grade: 'Class 10',
            institution: 'Test School',
            isActive: true,
            isEmailVerified: true
        });

        await testUser.save();

        console.log('\n✅ Test user created successfully!');
        console.log('==========================================');
        console.log('Email:    test@student.com');
        console.log('Password: test123');
        console.log('==========================================');
        console.log('\nYou can now log in at: http://localhost:5173/signin');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating test user:', error.message);
        process.exit(1);
    }
}

createTestUser();
