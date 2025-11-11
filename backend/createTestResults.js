// Script to create test results for SSC/HSC
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Result = require('./src/models/Result');
const User = require('./src/models/User');

dotenv.config();

const createTestResults = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Find a test user (or use the first user)
        const user = await User.findOne({ email: 'test@example.com' });

        if (!user) {
            console.log('No test user found. Please create a test user first.');
            console.log('Run: node createTestUser.js');
            process.exit(1);
        }

        console.log(`Creating test results for user: ${user.email}`);

        // Clear existing results for this user
        await Result.deleteMany({ studentId: user._id });
        console.log('Cleared existing results');

        // SSC Results (2023)
        const sscSubjects = [
            { subject: 'Bangla', score: 85 },
            { subject: 'English', score: 78 },
            { subject: 'Mathematics', score: 92 },
            { subject: 'Physics', score: 88 },
            { subject: 'Chemistry', score: 90 },
            { subject: 'Biology', score: 86 },
            { subject: 'ICT', score: 95 },
            { subject: 'Bangladesh & Global Studies', score: 82 }
        ];

        const sscResults = sscSubjects.map(sub => ({
            studentId: user._id,
            subject: sub.subject,
            score: sub.score,
            semester: 'SSC',
            year: 2023
        }));

        // HSC Results (2024)
        const hscSubjects = [
            { subject: 'Bangla', score: 88 },
            { subject: 'English', score: 82 },
            { subject: 'Physics', score: 90 },
            { subject: 'Chemistry', score: 93 },
            { subject: 'Mathematics', score: 95 },
            { subject: 'Biology', score: 89 },
            { subject: 'ICT', score: 97 }
        ];

        const hscResults = hscSubjects.map(sub => ({
            studentId: user._id,
            subject: sub.subject,
            score: sub.score,
            semester: 'HSC',
            year: 2024
        }));

        // Insert all results
        const allResults = [...sscResults, ...hscResults];
        await Result.insertMany(allResults);

        console.log(`Successfully created ${allResults.length} test results!`);
        console.log('\nSSC Results (2023):');
        sscResults.forEach(r => {
            const grade = getGrade(r.score);
            console.log(`  ${r.subject}: ${r.score} (${grade})`);
        });

        console.log('\nHSC Results (2024):');
        hscResults.forEach(r => {
            const grade = getGrade(r.score);
            console.log(`  ${r.subject}: ${r.score} (${grade})`);
        });

        mongoose.connection.close();
    } catch (error) {
        console.error('Error creating test results:', error);
        process.exit(1);
    }
};

// Helper function to calculate grade
function getGrade(score) {
    if (score >= 80) return 'A+';
    if (score >= 70) return 'A';
    if (score >= 60) return 'A-';
    if (score >= 50) return 'B';
    if (score >= 40) return 'C';
    if (score >= 33) return 'D';
    return 'F';
}

createTestResults();
