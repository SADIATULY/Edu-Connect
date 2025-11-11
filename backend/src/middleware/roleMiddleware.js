const roleMiddleware = (roles) => {
    return (req, res, next) => {
        // Check if user is authenticated
        if (!req.user) {
            return res.status(401).json({ message: 'Unauthorized access' });
        }

        // Convert string to array for consistency
        const roleArray = Array.isArray(roles) ? roles : [roles];

        // Check if user has the required role
        const hasRole = roleArray.some(role => req.user.role === role);
        if (!hasRole) {
            return res.status(403).json({ message: 'Forbidden: You do not have the required permissions' });
        }

        next();
    };
};

module.exports = roleMiddleware;