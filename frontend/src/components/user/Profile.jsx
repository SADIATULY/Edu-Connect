import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { userService } from '../../services/userService';
import { User, Mail, Phone, School, BookOpen, Camera, Save, X } from 'lucide-react';
import './Profile.css';

// Helper function to format date for input[type="date"]
const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const Profile = () => {
    const { user: authUser } = useAuth();
    const navigate = useNavigate();
    const [user, setUser] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        studentId: '',
        institution: '',
        grade: '',
        dateOfBirth: '',
        bloodGroup: '',
        fatherName: '',
        motherName: '',
        guardianPhone: '',
        nationality: 'Bangladeshi',
        religion: '',
        gender: '',
        avatar: ''
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [avatarChanged, setAvatarChanged] = useState(false);

    useEffect(() => {
        const fetchUserProfile = async () => {
            // Check if token exists
            const token = localStorage.getItem('educonnect_token');
            if (!token) {
                console.error('No authentication token found. Redirecting to login...');
                setError('Please log in to view your profile');
                // Redirect to login page after 2 seconds
                setTimeout(() => {
                    navigate('/signin');
                }, 2000);
                setLoading(false);
                return;
            }

            if (!authUser) {
                console.warn('No authUser data available yet, loading from token...');
                // If token exists but authUser not loaded yet, try to fetch profile
                try {
                    const profileData = await userService.getUserProfile();
                    setUser({
                        fullName: profileData.fullName || profileData.name || '',
                        email: profileData.email || '',
                        phone: profileData.phone || '',
                        address: profileData.address || '',
                        studentId: profileData.studentId || '',
                        institution: profileData.institution || '',
                        grade: profileData.grade || '',
                        dateOfBirth: formatDateForInput(profileData.dateOfBirth),
                        bloodGroup: profileData.bloodGroup || '',
                        fatherName: profileData.fatherName || '',
                        motherName: profileData.motherName || '',
                        guardianPhone: profileData.guardianPhone || '',
                        nationality: profileData.nationality || 'Bangladeshi',
                        religion: profileData.religion || '',
                        gender: profileData.gender || '',
                        avatar: profileData.avatar || ''
                    });
                    setAvatarPreview(profileData.avatar || null);
                    setLoading(false);
                    return;
                } catch (err) {
                    console.error('Error fetching profile:', err);
                    setError('Failed to load profile. Please log in again.');
                    setTimeout(() => {
                        navigate('/signin');
                    }, 2000);
                    setLoading(false);
                    return;
                }
            }

            try {
                const profileData = await userService.getUserProfile();
                setUser({
                    fullName: profileData.fullName || profileData.name || authUser?.fullName || authUser?.name || '',
                    email: profileData.email || authUser?.email || '',
                    phone: profileData.phone || authUser?.phone || '',
                    address: profileData.address || '',
                    studentId: profileData.studentId || authUser?.studentId || '',
                    institution: profileData.institution || authUser?.institution || '',
                    grade: profileData.grade || authUser?.grade || '',
                    dateOfBirth: formatDateForInput(profileData.dateOfBirth),
                    bloodGroup: profileData.bloodGroup || '',
                    fatherName: profileData.fatherName || '',
                    motherName: profileData.motherName || '',
                    guardianPhone: profileData.guardianPhone || '',
                    nationality: profileData.nationality || 'Bangladeshi',
                    religion: profileData.religion || '',
                    gender: profileData.gender || '',
                    avatar: profileData.avatar || authUser?.avatar || ''
                });
                setAvatarPreview(profileData.avatar || authUser?.avatar || null);
            } catch (err) {
                console.error('Error fetching profile from API:', err);
                // Fallback to authUser data if API call fails
                setUser({
                    fullName: authUser?.fullName || authUser?.name || '',
                    email: authUser?.email || '',
                    phone: authUser?.phone || '',
                    address: authUser?.address || '',
                    studentId: authUser?.studentId || '',
                    institution: authUser?.institution || '',
                    grade: authUser?.grade || '',
                    dateOfBirth: formatDateForInput(authUser?.dateOfBirth),
                    bloodGroup: authUser?.bloodGroup || '',
                    fatherName: authUser?.fatherName || '',
                    motherName: authUser?.motherName || '',
                    guardianPhone: authUser?.guardianPhone || '',
                    nationality: authUser?.nationality || 'Bangladeshi',
                    religion: authUser?.religion || '',
                    gender: authUser?.gender || '',
                    avatar: authUser?.avatar || ''
                });
                setAvatarPreview(authUser?.avatar || null);
                console.warn('Using authUser data as fallback');
            } finally {
                setLoading(false);
            }
        };

        fetchUserProfile();
    }, [authUser, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser((prevUser) => ({
            ...prevUser,
            [name]: value,
        }));
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Reduced to 500KB for better upload
            if (file.size > 500 * 1024) {
                setError('Image size should be less than 500KB for better performance');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                const img = new Image();
                img.onload = () => {
                    // Compress image to max 300x300
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');

                    let width = img.width;
                    let height = img.height;
                    const maxSize = 300;

                    if (width > height) {
                        if (width > maxSize) {
                            height *= maxSize / width;
                            width = maxSize;
                        }
                    } else {
                        if (height > maxSize) {
                            width *= maxSize / height;
                            height = maxSize;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;
                    ctx.drawImage(img, 0, 0, width, height);

                    // Compress to JPEG with 0.7 quality
                    const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
                    setAvatarPreview(compressedDataUrl);
                    setUser(prev => ({ ...prev, avatar: compressedDataUrl }));
                    setAvatarChanged(true);
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (!authUser) {
            setError('User not authenticated');
            return;
        }

        try {
            // Clean up the data before sending
            const profileData = {
                fullName: user.fullName,
                email: user.email,
                phone: user.phone?.trim() || '',
                address: user.address,
                studentId: user.studentId,
                institution: user.institution,
                grade: user.grade,
                dateOfBirth: user.dateOfBirth || null,
                bloodGroup: user.bloodGroup,
                fatherName: user.fatherName,
                motherName: user.motherName,
                guardianPhone: user.guardianPhone?.trim() || '',
                nationality: user.nationality,
                religion: user.religion,
                gender: user.gender,
            };

            // Only include avatar if it was changed
            if (avatarChanged) {
                profileData.avatar = user.avatar;
            }

            await userService.updateUserProfile(profileData);
            setSuccess('Profile updated successfully!');
            setIsEditing(false);
            setAvatarChanged(false);
            setTimeout(() => setSuccess(null), 3000);
        } catch (err) {
            setError(err.message || 'Failed to update profile. Please try again.');
            console.error('Profile update error:', err);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setError(null);
        setSuccess(null);
    };

    if (loading) {
        return (
            <div className="profile-loading">
                <div className="spinner"></div>
                <p>Loading your profile...</p>
            </div>
        );
    }

    return (
        <div className="profile-container-modern">
            {error && (
                <div className="alert alert-error">
                    <X className="alert-icon" />
                    <div>
                        <strong>{error}</strong>
                        {error.includes('log in') && <p style={{ marginTop: '8px', fontSize: '14px' }}>Redirecting to login page...</p>}
                    </div>
                    <button onClick={() => setError(null)} className="alert-close">×</button>
                </div>
            )}

            {success && (
                <div className="alert alert-success">
                    <Save className="alert-icon" />
                    <span>{success}</span>
                    <button onClick={() => setSuccess(null)} className="alert-close">×</button>
                </div>
            )}

            <div className="profile-content-wrapper">
                <div className="profile-sidebar-section">
                    <div className="profile-avatar-card">
                        <div className="profile-header-section">
                            <h2 className="profile-page-title">Student Profile</h2>
                            <p className="profile-page-subtitle">Manage your personal information</p>
                        </div>

                        <div className="avatar-container">
                            <img
                                src={avatarPreview || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user.fullName || 'Student') + '&background=667eea&color=fff&size=200'}
                                alt="Profile"
                                className="profile-avatar-large"
                            />
                            {isEditing && (
                                <label htmlFor="avatar-upload" className="avatar-upload-btn">
                                    <Camera className="camera-icon" />
                                    <input
                                        type="file"
                                        id="avatar-upload"
                                        accept="image/*"
                                        onChange={handleAvatarChange}
                                        style={{ display: 'none' }}
                                    />
                                </label>
                            )}
                        </div>

                        <div className="profile-identity">
                            <h2 className="profile-name">{user.fullName || 'Student Name'}</h2>
                            <p className="profile-student-id">
                                <span className="id-badge">ID:</span> {user.studentId || 'Not Assigned'}
                            </p>
                            <p className="profile-institution">
                                <School className="institution-icon" />
                                {user.institution || 'Institution Name'}
                            </p>
                        </div>

                        {!isEditing && (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="btn-edit-profile-main"
                            >
                                <User className="btn-icon" />
                                Edit Profile
                            </button>
                        )}
                    </div>

                    <div className="profile-quick-info">
                        <h3 className="quick-info-title">Quick Info</h3>
                        <div className="quick-info-item">
                            <BookOpen className="info-icon" />
                            <div className="info-content">
                                <span className="info-label">Class</span>
                                <span className="info-value">{user.grade || 'Not Set'}</span>
                            </div>
                        </div>
                        <div className="quick-info-item">
                            <Mail className="info-icon" />
                            <div className="info-content">
                                <span className="info-label">Email</span>
                                <span className="info-value">{user.email || 'Not Set'}</span>
                            </div>
                        </div>
                        <div className="quick-info-item">
                            <Phone className="info-icon" />
                            <div className="info-content">
                                <span className="info-label">Phone</span>
                                <span className="info-value">{user.phone || 'Not Set'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="profile-main-section">
                    <form onSubmit={handleSubmit} className="profile-form-modern">
                        {/* Personal Information */}
                        <div className="form-section">
                            <div className="section-header">
                                <div className="section-title-wrapper">
                                    <User className="section-icon" />
                                    <h3 className="section-title">Personal Information</h3>
                                </div>
                                <p className="section-description">Basic details about yourself</p>
                            </div>
                            <div className="form-grid">
                                <div className="form-group-modern">
                                    <label htmlFor="fullName">
                                        Full Name <span className="required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="fullName"
                                        name="fullName"
                                        value={user.fullName}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        required
                                        className="form-input-modern"
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                <div className="form-group-modern">
                                    <label htmlFor="gender">Gender</label>
                                    <select
                                        id="gender"
                                        name="gender"
                                        value={user.gender}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="form-group-modern">
                                    <label htmlFor="dateOfBirth">Date of Birth</label>
                                    <input
                                        type="date"
                                        id="dateOfBirth"
                                        name="dateOfBirth"
                                        value={user.dateOfBirth}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                    />
                                </div>

                                <div className="form-group-modern">
                                    <label htmlFor="bloodGroup">Blood Group</label>
                                    <select
                                        id="bloodGroup"
                                        name="bloodGroup"
                                        value={user.bloodGroup}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                    >
                                        <option value="">Select Blood Group</option>
                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>
                                    </select>
                                </div>

                                <div className="form-group-modern">
                                    <label htmlFor="nationality">Nationality</label>
                                    <input
                                        type="text"
                                        id="nationality"
                                        name="nationality"
                                        value={user.nationality}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                        placeholder="e.g., Bangladeshi"
                                    />
                                </div>

                                <div className="form-group-modern">
                                    <label htmlFor="religion">Religion</label>
                                    <select
                                        id="religion"
                                        name="religion"
                                        value={user.religion}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                    >
                                        <option value="">Select Religion</option>
                                        <option value="Islam">Islam</option>
                                        <option value="Hinduism">Hinduism</option>
                                        <option value="Buddhism">Buddhism</option>
                                        <option value="Christianity">Christianity</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Academic Information */}
                        <div className="form-section">
                            <div className="section-header">
                                <div className="section-title-wrapper">
                                    <School className="section-icon" />
                                    <h3 className="section-title">Academic Information</h3>
                                </div>
                                <p className="section-description">Your educational details</p>
                            </div>
                            <div className="form-grid">
                                <div className="form-group-modern">
                                    <label htmlFor="studentId">
                                        Student ID
                                        <span className="badge-readonly">Auto-generated</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="studentId"
                                        name="studentId"
                                        value={user.studentId}
                                        disabled
                                        className="form-input-modern"
                                        placeholder="Will be assigned automatically"
                                    />
                                </div>

                                <div className="form-group-modern">
                                    <label htmlFor="institution">
                                        Institution <span className="required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="institution"
                                        name="institution"
                                        value={user.institution}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        required
                                        className="form-input-modern"
                                        placeholder="e.g., Dhaka College"
                                    />
                                </div>

                                <div className="form-group-modern full-width">
                                    <label htmlFor="grade">
                                        Class/Grade <span className="required">*</span>
                                    </label>
                                    <select
                                        id="grade"
                                        name="grade"
                                        value={user.grade}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        required
                                        className="form-input-modern"
                                    >
                                        <option value="">Select Your Class</option>
                                        <optgroup label="Primary Level">
                                            <option value="Class 1">Class 1</option>
                                            <option value="Class 2">Class 2</option>
                                            <option value="Class 3">Class 3</option>
                                            <option value="Class 4">Class 4</option>
                                            <option value="Class 5">Class 5</option>
                                        </optgroup>
                                        <optgroup label="Secondary Level">
                                            <option value="Class 6">Class 6</option>
                                            <option value="Class 7">Class 7</option>
                                            <option value="Class 8">Class 8</option>
                                            <option value="Class 9">Class 9</option>
                                            <option value="Class 10">Class 10</option>
                                        </optgroup>
                                        <optgroup label="Higher Secondary">
                                            <option value="HSC 1st Year">HSC 1st Year</option>
                                            <option value="HSC 2nd Year">HSC 2nd Year</option>
                                        </optgroup>
                                        <optgroup label="Tertiary Education">
                                            <option value="Undergraduate">Undergraduate</option>
                                            <option value="Graduate">Graduate</option>
                                        </optgroup>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="form-section">
                            <div className="section-header">
                                <div className="section-title-wrapper">
                                    <Phone className="section-icon" />
                                    <h3 className="section-title">Contact Information</h3>
                                </div>
                                <p className="section-description">How we can reach you</p>
                            </div>
                            <div className="form-grid">
                                <div className="form-group-modern">
                                    <label htmlFor="email">
                                        Email Address <span className="required">*</span>
                                        <span className="badge-readonly">Cannot be changed</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={user.email}
                                        disabled
                                        required
                                        className="form-input-modern"
                                    />
                                </div>

                                <div className="form-group-modern">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={user.phone}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                        placeholder="+880 1XXX-XXXXXX"
                                    />
                                </div>

                                <div className="form-group-modern full-width">
                                    <label htmlFor="address">Full Address</label>
                                    <textarea
                                        id="address"
                                        name="address"
                                        value={user.address}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                        rows="3"
                                        placeholder="Enter your complete address (House/Flat, Road, Area, City, Postal Code)"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Guardian Information */}
                        <div className="form-section">
                            <div className="section-header">
                                <div className="section-title-wrapper">
                                    <User className="section-icon" />
                                    <h3 className="section-title">Guardian Information</h3>
                                </div>
                                <p className="section-description">Parent or guardian contact details</p>
                            </div>
                            <div className="form-grid">
                                <div className="form-group-modern">
                                    <label htmlFor="fatherName">Father&apos;s Name</label>
                                    <input
                                        type="text"
                                        id="fatherName"
                                        name="fatherName"
                                        value={user.fatherName}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                        placeholder="Enter father's full name"
                                    />
                                </div>

                                <div className="form-group-modern">
                                    <label htmlFor="motherName">Mother&apos;s Name</label>
                                    <input
                                        type="text"
                                        id="motherName"
                                        name="motherName"
                                        value={user.motherName}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                        placeholder="Enter mother's full name"
                                    />
                                </div>

                                <div className="form-group-modern full-width">
                                    <label htmlFor="guardianPhone">Guardian Contact Number</label>
                                    <input
                                        type="tel"
                                        id="guardianPhone"
                                        name="guardianPhone"
                                        value={user.guardianPhone}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="form-input-modern"
                                        placeholder="+880 1XXX-XXXXXX"
                                    />
                                </div>
                            </div>
                        </div>

                        {isEditing && (
                            <div className="form-actions">
                                <button type="submit" className="btn-save">
                                    <Save className="btn-icon" />
                                    Save Changes
                                </button>
                                <button type="button" onClick={handleCancel} className="btn-cancel">
                                    <X className="btn-icon" />
                                    Cancel
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;