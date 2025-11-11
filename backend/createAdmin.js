const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./src/models/User');
require('dotenv').config();

async function createAdmin() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: 'admin@educonnect.com' });
        if (existingAdmin) {
            console.log('Admin user already exists!');
            console.log('Email: admin@educonnect.com');
            console.log('You can reset the password if needed.');
            process.exit(0);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash('Admin@123', 10);

        // Create admin user
        const adminUser = new User({
            fullName: 'Admin User',
            email: 'admin@educonnect.com',
            phone: '01700000000',
            password: hashedPassword,
            role: 'admin',
            authProvider: 'local',
            isActive: true,
            isEmailVerified: true
        });

        await adminUser.save();
        console.log('\n✅ Admin user created successfully!');
        console.log('\n📧 Login Credentials:');
        console.log('Email: admin@educonnect.com');
        console.log('Password: Admin@123');
        console.log('\n🌐 Sign in at: http://localhost:3000/login');
        console.log('🔐 Admin Dashboard: http://localhost:3000/admin');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating admin:', error.message);
        process.exit(1);
    }
}

createAdmin();
