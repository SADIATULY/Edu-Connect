// server/src/controllers/adminController.js

const User = require('../models/User');
const Admin = require('../models/Admin');
const Result = require('../models/Result');
const Admission = require('../models/Admission');
const Student = require('../models/Student');
const News = require('../models/News');
const Textbook = require('../models/Textbook');

// Admin Dashboard: Get comprehensive platform statistics
exports.getDashboard = async (req, res) => {
    try {
        const now = new Date();
        const startOfToday = new Date(now.setHours(0, 0, 0, 0));
        const startOfWeek = new Date(now.setDate(now.getDate() - 7));
        const startOfMonth = new Date(now.setMonth(now.getMonth() - 1));

        // Total counts
        const totalUsers = await User.countDocuments();
        const totalStudents = await Student.countDocuments();
        const totalAdmissions = await Admission.countDocuments();
        const totalResults = await Result.countDocuments();
        const totalNews = await News.countDocuments();
        const totalTextbooks = await Textbook.countDocuments();

        // Today's stats
        const newUsersToday = await User.countDocuments({ createdAt: { $gte: startOfToday } });
        const newAdmissionsToday = await Admission.countDocuments({ createdAt: { $gte: startOfToday } });

        // This week's stats
        const newUsersThisWeek = await User.countDocuments({ createdAt: { $gte: startOfWeek } });
        const newAdmissionsThisWeek = await Admission.countDocuments({ createdAt: { $gte: startOfWeek } });

        // Admission status breakdown
        const pendingAdmissions = await Admission.countDocuments({ status: 'Pending' });
        const approvedAdmissions = await Admission.countDocuments({ status: 'Approved' });
        const rejectedAdmissions = await Admission.countDocuments({ status: 'Rejected' });
        const underReviewAdmissions = await Admission.countDocuments({ status: 'Under Review' });

        // Active users (logged in last 30 days)
        const activeUsers = await User.countDocuments({ lastLogin: { $gte: startOfMonth } });

        // Recent users (last 5)
        const recentUsers = await User.find()
            .select('fullName email role createdAt isActive profilePicture')
            .sort({ createdAt: -1 })
            .limit(5)
            .lean();

        // Recent admissions (last 5)
        const recentAdmissions = await Admission.find()
            .populate('userId', 'fullName email')
            .sort({ createdAt: -1 })
            .limit(5)
            .lean();

        // User growth data (last 6 months)
        const userGrowthData = await User.aggregate([
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    count: { $sum: 1 }
                }
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
            { $limit: 6 }
        ]);

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalStudents,
                totalAdmissions,
                totalResults,
                totalNews,
                totalTextbooks,
                newUsersToday,
                newAdmissionsToday,
                newUsersThisWeek,
                newAdmissionsThisWeek,
                pendingAdmissions,
                approvedAdmissions,
                rejectedAdmissions,
                underReviewAdmissions,
                activeUsers
            },
            recentUsers,
            recentAdmissions,
            userGrowthData
        });
    } catch (error) {
        console.error('Error fetching dashboard statistics:', error);
        res.status(500).json({ success: false, message: 'Error fetching dashboard statistics', error: error.message });
    }
};

// User Management: Get all users with pagination, search, and filters
exports.getUsers = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = '', role = '', status = '', sortBy = 'createdAt', order = 'desc' } = req.query;

        // Build query
        const query = {};

        if (search) {
            query.$or = [
                { fullName: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { phone: { $regex: search, $options: 'i' } }
            ];
        }

        if (role) query.role = role;
        if (status !== '') query.isActive = status === 'active';

        // Calculate pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const sortOrder = order === 'desc' ? -1 : 1;

        // Fetch users
        const users = await User.find(query)
            .select('-password')
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        // Get total count
        const total = await User.countDocuments(query);

        res.status(200).json({
            success: true,
            data: users,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / limit),
                totalItems: total,
                itemsPerPage: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ success: false, message: 'Error fetching users', error: error.message });
    }
};

// Get single user by ID with detailed info
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select('-password')
            .lean();

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Get user's admissions
        const admissions = await Admission.find({ userId: user._id }).lean();

        // Get user's results (if student)
        const results = await Result.find({ studentId: user._id }).lean();

        res.status(200).json({
            success: true,
            data: {
                ...user,
                admissions,
                results
            }
        });
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ success: false, message: 'Error fetching user', error: error.message });
    }
};

// User Management: Create a new user
exports.createUser = async (req, res) => {
    try {
        const { fullName, email, phone, password, role, institution, grade } = req.body;

        // Validate required fields
        if (!fullName || !email || !phone || !password || !role) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields: fullName, email, phone, password, and role'
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User with this email already exists'
            });
        }

        // Hash the password
        const bcrypt = require('bcrypt');
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            fullName,
            email,
            phone,
            password: hashedPassword,
            role,
            institution: institution || '',
            grade: grade || '',
            isActive: true,
            authProvider: 'local'
        });

        await newUser.save();

        // Return user without password
        const userResponse = newUser.toObject();
        delete userResponse.password;

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: userResponse
        });
    } catch (error) {
        console.error('Error creating user:', error);

        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error creating user',
            error: error.message
        });
    }
};

// User Management: Update a user
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Don't allow password updates through this endpoint
        if (updates.password) {
            delete updates.password;
        }

        const updatedUser = await User.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: updatedUser
        });
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating user',
            error: error.message
        });
    }
};

// User Management: Delete a user
exports.deleteUser = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting user',
            error: error.message
        });
    }
};

// Content Management: Get all educational content
exports.getContent = async (req, res) => {
    res.status(200).json({ message: 'Get content - not implemented yet' });
};

// Content Management: Create new educational content
exports.createContent = async (req, res) => {
    res.status(201).json({ message: 'Create content - not implemented yet' });
};

// Content Management: Update content
exports.updateContent = async (req, res) => {
    res.status(200).json({ message: 'Update content - not implemented yet' });
};

// Content Management: Delete content
exports.deleteContent = async (req, res) => {
    res.status(204).send();
};

// Result Management: Get all results
exports.getResults = async (req, res) => {
    try {
        const results = await Result.find();
        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching results', error });
    }
};

// Result Management: Create result
exports.createResult = async (req, res) => {
    try {
        const newResult = new Result(req.body);
        await newResult.save();
        res.status(201).json(newResult);
    } catch (error) {
        res.status(400).json({ message: 'Error creating result', error });
    }
};

// Result Management: Update result
exports.updateResult = async (req, res) => {
    try {
        const updatedResult = await Result.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedResult);
    } catch (error) {
        res.status(500).json({ message: 'Error updating result', error });
    }
};

// Result Management: Delete result
exports.deleteResult = async (req, res) => {
    try {
        await Result.findByIdAndDelete(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting result', error });
    }
};

// Admission Management: Get all admissions with filters and pagination
exports.getAdmissions = async (req, res) => {
    try {
        const { page = 1, limit = 10, status = '', search = '', sortBy = 'createdAt', order = 'desc' } = req.query;

        // Build query
        const query = {};
        if (status) query.status = status;
        if (search) {
            // Search by program or student info
            query.program = { $regex: search, $options: 'i' };
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const sortOrder = order === 'desc' ? -1 : 1;

        const admissions = await Admission.find(query)
            .populate('studentId', 'firstName lastName email dateOfBirth')
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Admission.countDocuments(query);

        res.status(200).json({
            success: true,
            data: admissions,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / limit),
                totalItems: total,
                itemsPerPage: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching admissions:', error);
        res.status(500).json({ success: false, message: 'Error fetching admissions', error: error.message });
    }
};

// Bulk update admission status
exports.bulkUpdateAdmissions = async (req, res) => {
    try {
        const { admissionIds, status } = req.body;

        if (!admissionIds || !Array.isArray(admissionIds) || admissionIds.length === 0) {
            return res.status(400).json({ success: false, message: 'Invalid admission IDs' });
        }

        if (!['Pending', 'Accepted', 'Rejected'].includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid status' });
        }

        const result = await Admission.updateMany(
            { _id: { $in: admissionIds } },
            { $set: { status, updatedAt: new Date() } }
        );

        res.status(200).json({
            success: true,
            message: `Successfully updated ${result.modifiedCount} admissions`,
            modifiedCount: result.modifiedCount
        });
    } catch (error) {
        console.error('Error bulk updating admissions:', error);
        res.status(500).json({ success: false, message: 'Error updating admissions', error: error.message });
    }
};

// Admission Management: Create admission
exports.createAdmission = async (req, res) => {
    try {
        const newAdmission = new Admission(req.body);
        await newAdmission.save();
        res.status(201).json(newAdmission);
    } catch (error) {
        res.status(400).json({ message: 'Error creating admission', error });
    }
};

// Admission Management: Update admission
exports.updateAdmission = async (req, res) => {
    try {
        const updatedAdmission = await Admission.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedAdmission);
    } catch (error) {
        res.status(500).json({ message: 'Error updating admission', error });
    }
};

// Admission Management: Delete admission
exports.deleteAdmission = async (req, res) => {
    try {
        await Admission.findByIdAndDelete(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting admission', error });
    }
};

// Analytics: Get comprehensive platform analytics
exports.getAnalytics = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;

        // User analytics
        const totalUsers = await User.countDocuments();
        const activeUsers = await User.countDocuments({ isActive: true });
        const usersByRole = await User.aggregate([
            { $group: { _id: '$role', count: { $sum: 1 } } }
        ]);

        // Admission analytics
        const admissionStats = await Admission.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        // User growth trend (last 12 months)
        const userGrowth = await User.aggregate([
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    count: { $sum: 1 }
                }
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
            { $limit: 12 }
        ]);

        // Admission trend (last 12 months)
        const admissionTrend = await Admission.aggregate([
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    count: { $sum: 1 }
                }
            },
            { $sort: { '_id.year': -1, '_id.month': -1 } },
            { $limit: 12 }
        ]);

        res.status(200).json({
            success: true,
            analytics: {
                users: {
                    total: totalUsers,
                    active: activeUsers,
                    byRole: usersByRole
                },
                admissions: {
                    byStatus: admissionStats
                },
                trends: {
                    userGrowth,
                    admissionTrend
                }
            }
        });
    } catch (error) {
        console.error('Error fetching analytics:', error);
        res.status(500).json({ success: false, message: 'Error fetching analytics', error: error.message });
    }
};

// News Management: Get all news
exports.getNews = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = '', sortBy = 'createdAt', order = 'desc' } = req.query;

        const query = {};
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { content: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const sortOrder = order === 'desc' ? -1 : 1;

        const news = await News.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await News.countDocuments(query);

        res.status(200).json({
            success: true,
            data: news,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / limit),
                totalItems: total,
                itemsPerPage: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching news:', error);
        res.status(500).json({ success: false, message: 'Error fetching news', error: error.message });
    }
};

// News Management: Create news
exports.createNews = async (req, res) => {
    try {
        const newNews = new News(req.body);
        await newNews.save();
        res.status(201).json({ success: true, data: newNews });
    } catch (error) {
        console.error('Error creating news:', error);
        res.status(400).json({ success: false, message: 'Error creating news', error: error.message });
    }
};

// News Management: Update news
exports.updateNews = async (req, res) => {
    try {
        const updatedNews = await News.findByIdAndUpdate(
            req.params.id,
            { ...req.body, updatedAt: new Date() },
            { new: true }
        );

        if (!updatedNews) {
            return res.status(404).json({ success: false, message: 'News not found' });
        }

        res.status(200).json({ success: true, data: updatedNews });
    } catch (error) {
        console.error('Error updating news:', error);
        res.status(500).json({ success: false, message: 'Error updating news', error: error.message });
    }
};

// News Management: Delete news
exports.deleteNews = async (req, res) => {
    try {
        const deletedNews = await News.findByIdAndDelete(req.params.id);

        if (!deletedNews) {
            return res.status(404).json({ success: false, message: 'News not found' });
        }

        res.status(200).json({ success: true, message: 'News deleted successfully' });
    } catch (error) {
        console.error('Error deleting news:', error);
        res.status(500).json({ success: false, message: 'Error deleting news', error: error.message });
    }
};

// Textbook Management: Get all textbooks
exports.getTextbooks = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = '', gradeLevel = '', subject = '', sortBy = 'createdAt', order = 'desc' } = req.query;

        const query = {};
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { author: { $regex: search, $options: 'i' } }
            ];
        }
        if (gradeLevel) query.gradeLevel = gradeLevel;
        if (subject) query.subject = subject;

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const sortOrder = order === 'desc' ? -1 : 1;

        const textbooks = await Textbook.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Textbook.countDocuments(query);

        res.status(200).json({
            success: true,
            data: textbooks,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / limit),
                totalItems: total,
                itemsPerPage: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching textbooks:', error);
        res.status(500).json({ success: false, message: 'Error fetching textbooks', error: error.message });
    }
};

// Textbook Management: Create textbook
exports.createTextbook = async (req, res) => {
    try {
        const newTextbook = new Textbook(req.body);
        await newTextbook.save();
        res.status(201).json({ success: true, data: newTextbook });
    } catch (error) {
        console.error('Error creating textbook:', error);
        res.status(400).json({ success: false, message: 'Error creating textbook', error: error.message });
    }
};

// Textbook Management: Update textbook
exports.updateTextbook = async (req, res) => {
    try {
        const updatedTextbook = await Textbook.findByIdAndUpdate(
            req.params.id,
            { ...req.body, updatedAt: new Date() },
            { new: true }
        );

        if (!updatedTextbook) {
            return res.status(404).json({ success: false, message: 'Textbook not found' });
        }

        res.status(200).json({ success: true, data: updatedTextbook });
    } catch (error) {
        console.error('Error updating textbook:', error);
        res.status(500).json({ success: false, message: 'Error updating textbook', error: error.message });
    }
};

// Textbook Management: Delete textbook
exports.deleteTextbook = async (req, res) => {
    try {
        const deletedTextbook = await Textbook.findByIdAndDelete(req.params.id);

        if (!deletedTextbook) {
            return res.status(404).json({ success: false, message: 'Textbook not found' });
        }

        res.status(200).json({ success: true, message: 'Textbook deleted successfully' });
    } catch (error) {
        console.error('Error deleting textbook:', error);
        res.status(500).json({ success: false, message: 'Error deleting textbook', error: error.message });
    }
};

// Settings Management: Get settings
exports.getSettings = async (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Settings endpoint - to be implemented with system configurations'
    });
};

// Settings Management: Update platform settings
exports.updateSettings = async (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Settings update endpoint - to be implemented'
    });
};