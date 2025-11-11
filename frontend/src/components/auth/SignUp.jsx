import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User, Mail, Phone, Lock, Eye, EyeOff, GraduationCap,
    Building2, CheckCircle, AlertCircle, ArrowRight, ArrowLeft,
    Shield, Chrome
} from 'lucide-react';
import { authService } from '../../services/authService';
import '../../styles/components/auth.css';

const SignUp = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        // Step 1: Basic Info
        fullName: '',
        email: '',
        phone: '',

        // Step 2: Academic Info
        role: 'student',
        studentId: '',
        grade: '',
        institution: '',

        // Step 3: Security
        password: '',
        confirmPassword: '',
        agreeToTerms: false
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState({ score: 0, text: '', color: '' });

    const steps = [
        { id: 1, title: 'Basic Info', icon: User },
        { id: 2, title: 'Academic Details', icon: GraduationCap },
        { id: 3, title: 'Security', icon: Shield }
    ];

    const grades = [
        'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
        'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
        'SSC', 'HSC', 'Undergraduate', 'Graduate', 'Postgraduate'
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === 'checkbox' ? checked : value;

        setFormData(prev => ({
            ...prev,
            [name]: newValue
        }));

        // Clear validation error for this field
        if (validationErrors[name]) {
            setValidationErrors(prev => ({ ...prev, [name]: '' }));
        }

        // Check password strength in real-time
        if (name === 'password') {
            checkPasswordStrength(value);
        }
    };

    const checkPasswordStrength = (password) => {
        let score = 0;
        if (!password) {
            setPasswordStrength({ score: 0, text: '', color: '' });
            return;
        }

        // Length check
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;

        // Character variety
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        const strengths = [
            { score: 0, text: '', color: '' },
            { score: 1, text: 'Very Weak', color: '#ef4444' },
            { score: 2, text: 'Weak', color: '#f59e0b' },
            { score: 3, text: 'Fair', color: '#eab308' },
            { score: 4, text: 'Good', color: '#84cc16' },
            { score: 5, text: 'Strong', color: '#22c55e' },
            { score: 6, text: 'Very Strong', color: '#10b981' }
        ];

        setPasswordStrength(strengths[Math.min(score, 6)]);
    };

    const validateStep1 = () => {
        const errors = {};

        if (!formData.fullName.trim()) {
            errors.fullName = 'Full name is required';
        } else if (formData.fullName.length < 3) {
            errors.fullName = 'Name must be at least 3 characters';
        }

        if (!formData.email) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = 'Please enter a valid email address';
        }

        if (!formData.phone) {
            errors.phone = 'Phone number is required';
        } else if (!/^01[0-9]{9}$/.test(formData.phone)) {
            errors.phone = 'Enter valid BD number (01XXXXXXXXX)';
        }

        return errors;
    };

    const validateStep2 = () => {
        const errors = {};

        if (formData.role === 'student' && !formData.studentId.trim()) {
            errors.studentId = 'Student ID is required';
        }

        if (!formData.grade) {
            errors.grade = 'Please select your grade/level';
        }

        if (!formData.institution.trim()) {
            errors.institution = 'Institution name is required';
        }

        return errors;
    };

    const validateStep3 = () => {
        const errors = {};

        if (!formData.password) {
            errors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            errors.password = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
            errors.password = 'Password must contain uppercase, lowercase, and number';
        }

        if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.agreeToTerms) {
            errors.agreeToTerms = 'You must agree to the terms and conditions';
        }

        return errors;
    };

    const handleNext = () => {
        let errors = {};

        if (currentStep === 1) {
            errors = validateStep1();
        } else if (currentStep === 2) {
            errors = validateStep2();
        }

        if (Object.keys(errors).length > 0) {
            setValidationErrors(errors);
            return;
        }

        setValidationErrors({});
        setCurrentStep(prev => prev + 1);
    };

    const handleBack = () => {
        setCurrentStep(prev => prev - 1);
        setValidationErrors({});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setValidationErrors({});

        const errors = validateStep3();
        if (Object.keys(errors).length > 0) {
            setValidationErrors(errors);
            return;
        }

        setLoading(true);
        try {
            const response = await authService.signUp(formData);

            // Save user data to localStorage for auto-fill
            const userData = {
                fullName: formData.fullName,
                email: formData.email,
                phone: formData.phone,
                studentId: formData.studentId,
                grade: formData.grade,
                institution: formData.institution,
                role: formData.role
            };
            localStorage.setItem('educonnect_user_data', JSON.stringify(userData));

            navigate('/signin', {
                state: {
                    message: response.message || 'Account created successfully! Please sign in.',
                    type: 'success'
                }
            });
        } catch (err) {
            console.error('Signup error:', err);
            const errorMessage = err.message || err.data?.message || 'Failed to create account. Please try again.';
            setError(errorMessage);

            // Scroll to top to show error
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignUp = () => {
        // Check if Google OAuth is configured
        const isGoogleConfigured = import.meta.env.VITE_GOOGLE_OAUTH_ENABLED === 'true';

        if (!isGoogleConfigured) {
            setError('Google Sign Up is not configured yet. Please use the registration form above.');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Redirect to backend Google OAuth route
        window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:5001'}/api/auth/google`;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl w-full"
            >
                {/* Header */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white mb-4"
                    >
                        <GraduationCap className="w-8 h-8" />
                    </motion.div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        Create Account
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Join EduConnect and start your learning journey
                    </p>
                </div>

                {/* Progress Steps */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        {steps.map((step, index) => {
                            const StepIcon = step.icon;
                            const isActive = currentStep === step.id;
                            const isCompleted = currentStep > step.id;

                            return (
                                <div key={step.id} className="flex items-center flex-1">
                                    <div className="flex flex-col items-center flex-1">
                                        <motion.div
                                            animate={{
                                                scale: isActive ? 1.1 : 1,
                                                backgroundColor: isCompleted ? '#10b981' : isActive ? '#3b82f6' : '#e5e7eb'
                                            }}
                                            className={`w-12 h-12 rounded-full flex items-center justify-center ${isCompleted ? 'bg-green-500' : isActive ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-700'
                                                } transition-all`}
                                        >
                                            {isCompleted ? (
                                                <CheckCircle className="w-6 h-6 text-white" />
                                            ) : (
                                                <StepIcon className={`w-6 h-6 ${isActive || isCompleted ? 'text-white' : 'text-gray-500'}`} />
                                            )}
                                        </motion.div>
                                        <span className={`mt-2 text-xs font-medium ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'
                                            }`}>
                                            {step.title}
                                        </span>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className={`h-1 flex-1 mx-2 rounded ${currentStep > step.id ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-700'
                                            } transition-all`} />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Form Card */}
                <motion.div
                    layout
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
                >
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3"
                        >
                            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-red-800 dark:text-red-200">{error}</span>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <AnimatePresence mode="wait">
                            {/* Step 1: Basic Info */}
                            {currentStep === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-4"
                                >
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                        Basic Information
                                    </h3>

                                    {/* Full Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            <User className="w-4 h-4 inline mr-2" />
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            placeholder="Enter your full name"
                                            className={`w-full px-4 py-3 rounded-lg border ${validationErrors.fullName
                                                ? 'border-red-500 focus:ring-red-500'
                                                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                                                } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-all`}
                                            disabled={loading}
                                        />
                                        {validationErrors.fullName && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                                                <AlertCircle className="w-4 h-4" />
                                                {validationErrors.fullName}
                                            </p>
                                        )}
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            <Mail className="w-4 h-4 inline mr-2" />
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="your.email@example.com"
                                            className={`w-full px-4 py-3 rounded-lg border ${validationErrors.email
                                                ? 'border-red-500 focus:ring-red-500'
                                                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                                                } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-all`}
                                            disabled={loading}
                                        />
                                        {validationErrors.email && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                                                <AlertCircle className="w-4 h-4" />
                                                {validationErrors.email}
                                            </p>
                                        )}
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            <Phone className="w-4 h-4 inline mr-2" />
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="01XXXXXXXXX"
                                            className={`w-full px-4 py-3 rounded-lg border ${validationErrors.phone
                                                ? 'border-red-500 focus:ring-red-500'
                                                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                                                } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-all`}
                                            disabled={loading}
                                        />
                                        {validationErrors.phone && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                                                <AlertCircle className="w-4 h-4" />
                                                {validationErrors.phone}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
                                    >
                                        Continue
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </motion.div>
                            )}

                            {/* Step 2: Academic Info */}
                            {currentStep === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-4"
                                >
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                        Academic Details
                                    </h3>

                                    {/* Role */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            <User className="w-4 h-4 inline mr-2" />
                                            I am a
                                        </label>
                                        <select
                                            name="role"
                                            value={formData.role}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                            disabled={loading}
                                        >
                                            <option value="student">Student</option>
                                            <option value="teacher">Teacher</option>
                                            <option value="parent">Parent</option>
                                        </select>
                                    </div>

                                    {/* Student ID */}
                                    {formData.role === 'student' && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                <GraduationCap className="w-4 h-4 inline mr-2" />
                                                Student ID
                                            </label>
                                            <input
                                                type="text"
                                                name="studentId"
                                                value={formData.studentId}
                                                onChange={handleChange}
                                                placeholder="Enter your student ID"
                                                className={`w-full px-4 py-3 rounded-lg border ${validationErrors.studentId
                                                    ? 'border-red-500 focus:ring-red-500'
                                                    : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                                                    } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-all`}
                                                disabled={loading}
                                            />
                                            {validationErrors.studentId && (
                                                <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                                                    <AlertCircle className="w-4 h-4" />
                                                    {validationErrors.studentId}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {/* Grade/Level */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            <GraduationCap className="w-4 h-4 inline mr-2" />
                                            Grade/Level
                                        </label>
                                        <select
                                            name="grade"
                                            value={formData.grade}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-lg border ${validationErrors.grade
                                                ? 'border-red-500 focus:ring-red-500'
                                                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                                                } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-all`}
                                            disabled={loading}
                                        >
                                            <option value="">Select Grade</option>
                                            {grades.map(grade => (
                                                <option key={grade} value={grade}>{grade}</option>
                                            ))}
                                        </select>
                                        {validationErrors.grade && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                                                <AlertCircle className="w-4 h-4" />
                                                {validationErrors.grade}
                                            </p>
                                        )}
                                    </div>

                                    {/* Institution */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            <Building2 className="w-4 h-4 inline mr-2" />
                                            Institution (Optional)
                                        </label>
                                        <input
                                            type="text"
                                            name="institution"
                                            value={formData.institution}
                                            onChange={handleChange}
                                            placeholder="Your school/college name"
                                            className={`w-full px-4 py-3 rounded-lg border ${validationErrors.institution
                                                ? 'border-red-500 focus:ring-red-500'
                                                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                                                } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-all`}
                                            disabled={loading}
                                        />
                                        {validationErrors.institution && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                                                <AlertCircle className="w-4 h-4" />
                                                {validationErrors.institution}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex gap-4 mt-6">
                                        <button
                                            type="button"
                                            onClick={handleBack}
                                            className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
                                        >
                                            <ArrowLeft className="w-5 h-5" />
                                            Back
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleNext}
                                            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
                                        >
                                            Continue
                                            <ArrowRight className="w-5 h-5" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 3: Security */}
                            {currentStep === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-4"
                                >
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                        Security Setup
                                    </h3>

                                    {/* Password */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            <Lock className="w-4 h-4 inline mr-2" />
                                            Password
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                placeholder="Create a strong password"
                                                className={`w-full px-4 py-3 pr-12 rounded-lg border ${validationErrors.password
                                                    ? 'border-red-500 focus:ring-red-500'
                                                    : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                                                    } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-all`}
                                                disabled={loading}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                            >
                                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                            </button>
                                        </div>
                                        {passwordStrength.text && (
                                            <div className="mt-2 flex items-center gap-2">
                                                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${(passwordStrength.score / 6) * 100}%` }}
                                                        style={{ backgroundColor: passwordStrength.color }}
                                                        className="h-full transition-all duration-300"
                                                    />
                                                </div>
                                                <span className="text-sm font-medium" style={{ color: passwordStrength.color }}>
                                                    {passwordStrength.text}
                                                </span>
                                            </div>
                                        )}
                                        {validationErrors.password && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                                                <AlertCircle className="w-4 h-4" />
                                                {validationErrors.password}
                                            </p>
                                        )}
                                    </div>

                                    {/* Confirm Password */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            <Lock className="w-4 h-4 inline mr-2" />
                                            Confirm Password
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showConfirmPassword ? 'text' : 'password'}
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                placeholder="Confirm your password"
                                                className={`w-full px-4 py-3 pr-12 rounded-lg border ${validationErrors.confirmPassword
                                                    ? 'border-red-500 focus:ring-red-500'
                                                    : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                                                    } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:border-transparent transition-all`}
                                                disabled={loading}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                            >
                                                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                            </button>
                                        </div>
                                        {validationErrors.confirmPassword && (
                                            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                                                <AlertCircle className="w-4 h-4" />
                                                {validationErrors.confirmPassword}
                                            </p>
                                        )}
                                    </div>

                                    {/* Terms & Conditions */}
                                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                        <input
                                            type="checkbox"
                                            id="agreeToTerms"
                                            name="agreeToTerms"
                                            checked={formData.agreeToTerms}
                                            onChange={handleChange}
                                            className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                            disabled={loading}
                                        />
                                        <label htmlFor="agreeToTerms" className="text-sm text-gray-600 dark:text-gray-300">
                                            I agree to the{' '}
                                            <Link to="/terms" className="text-blue-600 dark:text-blue-400 hover:underline">
                                                Terms of Service
                                            </Link>{' '}
                                            and{' '}
                                            <Link to="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">
                                                Privacy Policy
                                            </Link>
                                        </label>
                                    </div>
                                    {validationErrors.agreeToTerms && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                                            <AlertCircle className="w-4 h-4" />
                                            {validationErrors.agreeToTerms}
                                        </p>
                                    )}

                                    <div className="flex gap-4 mt-6">
                                        <button
                                            type="button"
                                            onClick={handleBack}
                                            disabled={loading}
                                            className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            <ArrowLeft className="w-5 h-5" />
                                            Back
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                        >
                                            {loading ? (
                                                <>
                                                    <motion.div
                                                        animate={{ rotate: 360 }}
                                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                                    />
                                                    Creating Account...
                                                </>
                                            ) : (
                                                <>
                                                    <CheckCircle className="w-5 h-5" />
                                                    Create Account
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>

                    {/* Social Sign Up */}
                    {currentStep === 1 && (
                        <div className="mt-8">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                                        OR
                                    </span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleGoogleSignUp}
                                className="mt-4 w-full px-6 py-3 bg-white dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-3"
                            >
                                <Chrome className="w-5 h-5" />
                                Sign up with Google
                            </button>
                        </div>
                    )}

                    {/* Sign In Link */}
                    <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
                        Already have an account?{' '}
                        <Link
                            to="/signin"
                            className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                        >
                            Sign In
                        </Link>
                    </p>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default SignUp;