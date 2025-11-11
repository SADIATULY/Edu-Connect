// admissionController.js

const Admission = require('../models/Admission');
const User = require('../models/User');
const { sendEmailNotification } = require('../services/notificationService');

// Create a new admission application
exports.createApplication = async (req, res) => {
    try {
        const admissionData = { ...req.body, userId: req.user._id };

        console.log('Creating admission with data:', {
            applicationId: admissionData.applicationId,
            userId: admissionData.userId,
            fullName: admissionData.fullName,
            email: admissionData.email
        });

        const newAdmission = new Admission(admissionData);
        await newAdmission.save();

        // Send confirmation email to user
        try {
            await sendEmailNotification(
                admissionData.email,
                'Admission Application Submitted Successfully',
                `Dear ${admissionData.fullName},\n\nYour admission application (ID: ${admissionData.applicationId}) has been submitted successfully.\n\nUniversity: ${admissionData.selectedUniversity}\nProgram: ${admissionData.selectedProgram}\n\nWe will review your application and notify you of the decision soon.\n\nBest regards,\nEduConnect Team`
            );
        } catch (emailError) {
            console.error('Failed to send confirmation email:', emailError);
        }

        res.status(201).json({
            message: 'Admission application created successfully',
            admission: newAdmission
        });
    } catch (error) {
        console.error('Error creating admission application:', error);
        res.status(500).json({
            message: 'Error creating admission application',
            error: error.message,
            details: error.errors ? Object.keys(error.errors).map(key => ({
                field: key,
                message: error.errors[key].message
            })) : null
        });
    }
};

// Get all admission applications for the logged-in user
exports.getUserApplications = async (req, res) => {
    try {
        console.log('=== Fetching User Applications ===');
        console.log('Full req.user object:', JSON.stringify(req.user, null, 2));
        console.log('User ID (_id):', req.user._id);
        console.log('User ID (id):', req.user.id);
        console.log('User email:', req.user.email);

        // Support both id formats from authMiddleware - convert to ObjectId
        const userId = req.user._id || req.user.id;

        console.log('Searching for applications with userId:', userId);
        console.log('userId type:', typeof userId);

        // First, let's see all applications to debug
        const allAdmissions = await Admission.find({}).select('userId email fullName applicationId');
        console.log('All applications in DB:', JSON.stringify(allAdmissions, null, 2));

        const admissions = await Admission.find({ userId: userId })
            .sort({ createdAt: -1 });

        console.log(`Found ${admissions.length} applications for user ${userId}`);

        if (admissions.length === 0) {
            console.log('No applications found. Checking by email as fallback...');
            const admissionsByEmail = await Admission.find({ email: req.user.email })
                .sort({ createdAt: -1 });
            console.log(`Found ${admissionsByEmail.length} applications by email`);

            if (admissionsByEmail.length > 0) {
                console.log('MISMATCH: Applications exist for this email but with different userId');
                console.log('Application userIds:', admissionsByEmail.map(a => a.userId));
            }
        }

        res.status(200).json(admissions);
    } catch (error) {
        console.error('Error fetching user applications:', error);
        res.status(500).json({
            message: 'Error fetching admissions',
            error: error.message
        });
    }
};

// Get a specific admission application by ID (for user)
exports.getApplicationById = async (req, res) => {
    try {
        const admission = await Admission.findOne({
            _id: req.params.id,
            userId: req.user._id
        });
        if (!admission) {
            return res.status(404).json({
                message: 'Admission application not found'
            });
        }
        res.status(200).json(admission);
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching admission application',
            error: error.message
        });
    }
};

// Update an admission application (for user)
exports.updateApplication = async (req, res) => {
    try {
        const admission = await Admission.findOneAndUpdate(
            { _id: req.params.id, userId: req.user._id },
            req.body,
            { new: true }
        );
        if (!admission) {
            return res.status(404).json({
                message: 'Admission application not found'
            });
        }
        res.status(200).json({
            message: 'Admission application updated successfully',
            admission
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error updating admission application',
            error: error.message
        });
    }
};

// Delete an admission application (for user)
exports.deleteApplication = async (req, res) => {
    try {
        const admission = await Admission.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id
        });
        if (!admission) {
            return res.status(404).json({
                message: 'Admission application not found'
            });
        }
        res.status(200).json({
            message: 'Admission application deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error deleting admission application',
            error: error.message
        });
    }
};

// Admin: Get all admission applications
exports.getAllApplications = async (req, res) => {
    try {
        const { status, university, program } = req.query;
        const filter = {};

        if (status) filter.status = status;
        if (university) filter.selectedUniversity = university;
        if (program) filter.selectedProgram = program;

        const admissions = await Admission.find(filter)
            .populate('userId', 'fullName email phone')
            .populate('approvedBy', 'fullName email')
            .sort({ createdAt: -1 });

        res.status(200).json(admissions);
    } catch (error) {
        console.error('Error fetching all admissions:', error);
        res.status(500).json({
            message: 'Error fetching admissions',
            error: error.message
        });
    }
};

// Admin: Get a specific admission application by ID
exports.getApplicationByIdAdmin = async (req, res) => {
    try {
        const admission = await Admission.findById(req.params.id)
            .populate('userId', 'fullName email phone')
            .populate('approvedBy', 'fullName email');

        if (!admission) {
            return res.status(404).json({
                message: 'Admission application not found'
            });
        }
        res.status(200).json(admission);
    } catch (error) {
        console.error('Error fetching admission by ID:', error);
        res.status(500).json({
            message: 'Error fetching admission application',
            error: error.message
        });
    }
};

// Admin: Update an admission application (including approval/rejection)
exports.updateApplicationAdmin = async (req, res) => {
    try {
        const { status, adminRemarks } = req.body;
        const updateData = { ...req.body, updatedAt: Date.now() };

        // If status is being changed to Approved or Rejected, set additional fields
        if (status === 'Approved' || status === 'Rejected') {
            updateData.approvedBy = req.user._id;
            updateData.approvedAt = Date.now();
        }

        const admission = await Admission.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        ).populate('userId', 'fullName email');

        if (!admission) {
            return res.status(404).json({
                message: 'Admission application not found'
            });
        }

        // Send notification email to user when status changes
        if (status && admission.userId && admission.userId.email) {
            try {
                let emailSubject = '';
                let emailBody = '';

                if (status === 'Approved') {
                    emailSubject = '🎉 Congratulations! Your Admission Application Has Been Approved';
                    emailBody = `Dear ${admission.fullName},\n\nWe are pleased to inform you that your admission application (ID: ${admission.applicationId}) has been APPROVED!\n\nUniversity: ${admission.selectedUniversity}\nProgram: ${admission.selectedProgram}\n\n${adminRemarks ? `Admin Remarks: ${adminRemarks}\n\n` : ''}Please check your EduConnect account for further instructions and next steps.\n\nCongratulations once again!\n\nBest regards,\nEduConnect Admissions Team`;
                } else if (status === 'Rejected') {
                    emailSubject = 'Admission Application Status Update';
                    emailBody = `Dear ${admission.fullName},\n\nThank you for your interest in ${admission.selectedUniversity}.\n\nAfter careful review, we regret to inform you that your admission application (ID: ${admission.applicationId}) has not been approved at this time.\n\n${adminRemarks ? `Admin Remarks: ${adminRemarks}\n\n` : ''}We encourage you to explore other opportunities and wish you the best in your academic journey.\n\nBest regards,\nEduConnect Admissions Team`;
                } else if (status === 'Under Review') {
                    emailSubject = 'Your Admission Application is Under Review';
                    emailBody = `Dear ${admission.fullName},\n\nYour admission application (ID: ${admission.applicationId}) is currently under review.\n\nUniversity: ${admission.selectedUniversity}\nProgram: ${admission.selectedProgram}\n\nWe will notify you once a decision has been made.\n\nBest regards,\nEduConnect Admissions Team`;
                }

                if (emailSubject && emailBody) {
                    await sendEmailNotification(
                        admission.userId.email,
                        emailSubject,
                        emailBody
                    );
                }
            } catch (emailError) {
                console.error('Failed to send status update email:', emailError);
            }
        }

        res.status(200).json({
            message: 'Admission application updated successfully',
            admission
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error updating admission application',
            error: error.message
        });
    }
};

// Admin: Delete an admission application
exports.deleteApplicationAdmin = async (req, res) => {
    try {
        const admission = await Admission.findByIdAndDelete(req.params.id);
        if (!admission) {
            return res.status(404).json({
                message: 'Admission application not found'
            });
        }
        res.status(200).json({
            message: 'Admission application deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error deleting admission application',
            error: error.message
        });
    }
};

// Legacy exports for backward compatibility
exports.createAdmission = exports.createApplication;
exports.getAllAdmissions = exports.getAllApplications;