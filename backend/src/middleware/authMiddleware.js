const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Admin = require('../models/Admin');

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers['authorization']?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Set req.user to an object with id property for controller compatibility
        const user = await User.findById(decoded.id) || await Admin.findById(decoded.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Store both the id and full user object for flexibility
        // Keep _id as ObjectId for MongoDB queries
        req.user = {
            _id: user._id,  // Keep as ObjectId for MongoDB
            id: user._id.toString(), // String version if needed
            ...user.toObject()
        };

        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        return res.status(401).json({ message: 'Unauthorized access', error: error.message });
    }
};

module.exports = authMiddleware;