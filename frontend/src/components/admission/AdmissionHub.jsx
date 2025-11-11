import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, University, FileText, CreditCard, AlertCircle, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import PersonalInfoStep from './PersonalInfoStep';
import InstitutionSelectionStep from './InstitutionSelectionStep';
import FeeBreakdownStep from './FeeBreakdownStep';
import PaymentStep from './PaymentStep';
import ConfirmationPage from './ConfirmationPage';
import admissionService from '../../services/admissionService';
import './AdmissionHub.css';

const steps = [
    { id: 1, name: 'Personal Information', icon: FileText },
    { id: 2, name: 'Institution Selection', icon: University },
    { id: 3, name: 'Fee Breakdown', icon: CreditCard },
    { id: 4, name: 'Payment', icon: Wallet },
];

const AdmissionHub = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);
    const [formData, setFormData] = useState({
        // Personal Info (auto-filled from user profile)
        fullName: '',
        fatherName: '',
        motherName: '',
        dateOfBirth: '',
        gender: '',
        nationality: 'Bangladeshi',
        religion: '',
        email: '',
        phone: '',
        permanentAddress: '',
        presentAddress: '',

        // Previous Education
        sscBoard: '',
        sscRoll: '',
        sscRegNo: '',
        sscYear: '',
        sscGPA: '',
        hscBoard: '',
        hscRoll: '',
        hscRegNo: '',
        hscYear: '',
        hscGPA: '',

        // Institution Selection
        selectedUniversity: null,
        selectedUnit: '',
        selectedProgram: '',

        // Documents
        photo: null,
        signature: null,
        sscCertificate: null,
        hscCertificate: null,

        // Fee Details
        serviceFee: 100,
        admissionFee: 0,
        totalFee: 0,

        // Payment Details
        paymentMethod: '',
        paymentId: '',
        paymentStatus: '',
        applicationId: '',
    });

    // Auto-fill user data from profile
    useEffect(() => {
        // Check authentication
        const checkAuthentication = () => {
            const token = localStorage.getItem('educonnect_token');
            const userStr = localStorage.getItem('educonnect_user');

            if (!token || !userStr) {
                setIsCheckingAuth(false);
                setIsAuthenticated(false);
                return;
            }

            setIsAuthenticated(true);
            setIsCheckingAuth(false);

            // Auto-fill user data from localStorage
            try {
                const user = JSON.parse(userStr);
                const userData = {
                    fullName: user.fullName || user.name || '',
                    email: user.email || '',
                    phone: user.phone || '',
                    // Add more fields if available in user object
                    dateOfBirth: user.dateOfBirth || '',
                    gender: user.gender || '',
                    nationality: user.nationality || 'Bangladeshi',
                    permanentAddress: user.address || '',
                    presentAddress: user.address || '',
                };
                setFormData(prev => ({
                    ...prev,
                    ...userData
                }));
            } catch (error) {
                console.error('Failed to parse user data:', error);
            }
        };

        checkAuthentication();
    }, []);

    const updateFormData = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleNext = () => {
        if (currentStep < steps.length) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handlePaymentComplete = async (paymentData) => {
        // Generate application ID
        const appId = `APP-${Date.now().toString().slice(-8)}`;

        // Clean and prepare application data - remove empty strings and convert to proper types
        const cleanData = (data) => {
            const cleaned = {};
            for (const key in data) {
                const value = data[key];
                // Skip empty strings, null, undefined
                if (value !== '' && value !== null && value !== undefined) {
                    cleaned[key] = value;
                }
            }
            return cleaned;
        };

        // Prepare complete application data
        const completeApplicationData = cleanData({
            ...formData,
            applicationId: appId,
            paymentMethod: paymentData.method,
            paymentId: paymentData.paymentId,
            paymentStatus: paymentData.status,
            // Ensure selectedUniversity is a string (it's already an ID like 'ru', 'du', etc.)
            selectedUniversity: typeof formData.selectedUniversity === 'object'
                ? formData.selectedUniversity?.name || formData.selectedUniversity?.id
                : formData.selectedUniversity
        });

        try {
            // Submit to backend API
            const response = await admissionService.submitApplication(completeApplicationData);

            // Update form data with payment information and response
            setFormData(prev => ({
                ...prev,
                ...completeApplicationData,
                _id: response.admission?._id // Store the database ID
            }));

            // Mark as submitted and show confirmation
            setIsSubmitted(true);
        } catch (error) {
            console.error('Error submitting admission application:', error);

            // Show detailed error message
            const errorMessage = error.response?.data?.message || error.message || 'Unknown error occurred';
            const errorDetails = error.response?.data?.details;

            let alertMessage = `Application submitted locally, but there was an issue saving to the server.\n\nError: ${errorMessage}`;

            if (errorDetails && errorDetails.length > 0) {
                alertMessage += '\n\nMissing or invalid fields:';
                errorDetails.forEach(detail => {
                    alertMessage += `\n- ${detail.field}: ${detail.message}`;
                });
            }

            alertMessage += `\n\nPlease contact support with your application ID: ${appId}`;

            // Even if API fails, show confirmation with local data
            setFormData(prev => ({
                ...prev,
                ...completeApplicationData
            }));
            setIsSubmitted(true);

            // Show error notification to user with details
            alert(alertMessage);
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <PersonalInfoStep
                        formData={formData}
                        updateFormData={updateFormData}
                        onNext={handleNext}
                    />
                );
            case 2:
                return (
                    <InstitutionSelectionStep
                        formData={formData}
                        updateFormData={updateFormData}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                );
            case 3:
                return (
                    <FeeBreakdownStep
                        formData={formData}
                        updateFormData={updateFormData}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                );
            case 4:
                return (
                    <PaymentStep
                        formData={formData}
                        onPrevious={handlePrevious}
                        onPaymentComplete={handlePaymentComplete}
                    />
                );
            default:
                return null;
        }
    };

    if (isCheckingAuth) {
        return (
            <div className="admission-hub-container">
                <div className="loading-state">
                    <div className="spinner-large"></div>
                    <p>Checking authentication...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="admission-hub-container">
                <div className="auth-required-message">
                    <AlertCircle className="alert-icon" />
                    <h2>🔐 Authentication Required</h2>
                    <p className="main-message">To apply for university admission, you must have an account and be signed in.</p>

                    <div className="instruction-box">
                        <h3>📋 Instructions:</h3>
                        <ol>
                            <li><strong>New User?</strong> Click &quot;Create Account&quot; to register first</li>
                            <li><strong>Existing User?</strong> Click &quot;Sign In&quot; to access your account</li>
                            <li>After signing in, your profile information will be auto-filled in the admission form</li>
                            <li>Complete the application and submit to your desired university</li>
                        </ol>
                    </div>

                    <div className="auth-actions">
                        <Link to="/signin" className="btn-signin">
                            🔑 Sign In Now
                        </Link>
                        <Link to="/signup" className="btn-signup">
                            ✨ Create Account
                        </Link>
                    </div>

                    <p className="help-text">
                        Having trouble? Contact support at support@educonnect.com
                    </p>
                </div>
            </div>
        );
    }

    if (isSubmitted) {
        return <ConfirmationPage formData={formData} />;
    }

    return (
        <div className="admission-hub-container">
            <div className="admission-hub-header">
                <h1 className="admission-hub-title">Online Admission Application</h1>
                <p className="admission-hub-subtitle">
                    Complete your university admission application in simple steps
                </p>
            </div>

            {/* Progress Steps */}
            <div className="progress-steps">
                {steps.map((step, index) => {
                    const Icon = step.icon;
                    const isCompleted = currentStep > step.id;
                    const isCurrent = currentStep === step.id;

                    return (
                        <React.Fragment key={step.id}>
                            <div className={`step-item ${isCurrent ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                                <div className="step-icon-wrapper">
                                    {isCompleted ? (
                                        <CheckCircle className="step-icon completed-icon" />
                                    ) : (
                                        <Icon className="step-icon" />
                                    )}
                                </div>
                                <div className="step-content">
                                    <span className="step-number">Step {step.id}</span>
                                    <span className="step-name">{step.name}</span>
                                </div>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`step-connector ${isCompleted ? 'completed' : ''}`} />
                            )}
                        </React.Fragment>
                    );
                })}
            </div>

            {/* Form Content */}
            <div className="form-content-wrapper">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {renderStepContent()}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AdmissionHub;
