// My Admissions - User's admission applications dashboard

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, XCircle, Eye, FileText, Calendar, University } from 'lucide-react';
import { Link } from 'react-router-dom';
import admissionService from '../../services/admissionService';
import './MyAdmissions.css';

const MyAdmissions = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedApp, setSelectedApp] = useState(null);
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0,
        underReview: 0
    });

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            const data = await admissionService.getUserApplications();
            setApplications(data);

            // Calculate stats
            const newStats = {
                total: data.length,
                pending: data.filter(app => app.status === 'Pending').length,
                approved: data.filter(app => app.status === 'Approved').length,
                rejected: data.filter(app => app.status === 'Rejected').length,
                underReview: data.filter(app => app.status === 'Under Review').length,
            };
            setStats(newStats);

            setError(null);
        } catch (err) {
            setError('Failed to load your applications. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Approved':
                return <CheckCircle className="status-icon approved" />;
            case 'Rejected':
                return <XCircle className="status-icon rejected" />;
            case 'Under Review':
                return <Eye className="status-icon review" />;
            default:
                return <Clock className="status-icon pending" />;
        }
    };

    const getStatusClass = (status) => {
        return status.toLowerCase().replace(' ', '-');
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="my-admissions-container">
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Loading your applications...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="my-admissions-container">
            <div className="page-header">
                <div className="header-content">
                    <h1>My Admission Applications</h1>
                    <p>Track and manage your university admission applications</p>
                </div>
                <Link to="/user/admissions" className="btn-new-application">
                    + New Application
                </Link>
            </div>

            {error && (
                <div className="error-banner">
                    {error}
                    <button onClick={fetchApplications}>Try Again</button>
                </div>
            )}

            {/* Statistics Dashboard */}
            <div className="stats-dashboard">
                <div className="stat-card total">
                    <div className="stat-icon">📊</div>
                    <div className="stat-info">
                        <div className="stat-value">{stats.total}</div>
                        <div className="stat-label">Total Applications</div>
                    </div>
                </div>
                <div className="stat-card pending">
                    <div className="stat-icon">⏳</div>
                    <div className="stat-info">
                        <div className="stat-value">{stats.pending}</div>
                        <div className="stat-label">Pending Review</div>
                    </div>
                </div>
                <div className="stat-card review">
                    <div className="stat-icon">👁️</div>
                    <div className="stat-info">
                        <div className="stat-value">{stats.underReview}</div>
                        <div className="stat-label">Under Review</div>
                    </div>
                </div>
                <div className="stat-card approved">
                    <div className="stat-icon">✅</div>
                    <div className="stat-info">
                        <div className="stat-value">{stats.approved}</div>
                        <div className="stat-label">Approved</div>
                    </div>
                </div>
                <div className="stat-card rejected">
                    <div className="stat-icon">❌</div>
                    <div className="stat-info">
                        <div className="stat-value">{stats.rejected}</div>
                        <div className="stat-label">Rejected</div>
                    </div>
                </div>
            </div>

            {/* Applications List */}
            {applications.length === 0 ? (
                <div className="empty-state">
                    <FileText className="empty-icon" />
                    <h2>No Applications Yet</h2>
                    <p>You haven&apos;t submitted any admission applications yet.</p>
                    <Link to="/user/admissions" className="btn-start-application">
                        Start Your First Application
                    </Link>
                </div>
            ) : (
                <div className="applications-grid">
                    {applications.map((app, index) => (
                        <motion.div
                            key={app._id}
                            className={`application-card ${getStatusClass(app.status)}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="card-header">
                                <div className="app-id">
                                    <FileText size={16} />
                                    {app.applicationId}
                                </div>
                                <div className={`status-badge ${getStatusClass(app.status)}`}>
                                    {getStatusIcon(app.status)}
                                    <span>{app.status}</span>
                                </div>
                            </div>

                            <div className="card-body">
                                <div className="university-info">
                                    <University className="info-icon" />
                                    <div>
                                        <h3>{app.selectedUniversity}</h3>
                                        <p className="program">{app.selectedProgram}</p>
                                    </div>
                                </div>

                                <div className="app-details">
                                    <div className="detail-item">
                                        <Calendar size={16} />
                                        <span>Applied: {formatDate(app.createdAt)}</span>
                                    </div>
                                    {app.approvedAt && (
                                        <div className="detail-item">
                                            <CheckCircle size={16} />
                                            <span>Processed: {formatDate(app.approvedAt)}</span>
                                        </div>
                                    )}
                                </div>

                                {app.adminRemarks && (
                                    <div className="admin-remarks">
                                        <strong>Admin Remarks:</strong>
                                        <p>{app.adminRemarks}</p>
                                    </div>
                                )}

                                {app.status === 'Approved' && (
                                    <div className="success-message">
                                        🎉 Congratulations! Your application has been approved.
                                        Check your email for next steps.
                                    </div>
                                )}

                                {app.status === 'Under Review' && (
                                    <div className="info-message">
                                        👁️ Your application is currently under review.
                                        We&apos;ll notify you once a decision is made.
                                    </div>
                                )}
                            </div>

                            <div className="card-footer">
                                <button
                                    onClick={() => setSelectedApp(app)}
                                    className="btn-view-details"
                                >
                                    View Details
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Details Modal */}
            {selectedApp && (
                <div className="modal-overlay" onClick={() => setSelectedApp(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Application Details</h2>
                            <button onClick={() => setSelectedApp(null)} className="close-btn">×</button>
                        </div>
                        <div className="modal-body">
                            <div className="detail-section">
                                <h3>Application Information</h3>
                                <div className="detail-grid">
                                    <div><strong>Application ID:</strong> {selectedApp.applicationId}</div>
                                    <div><strong>Status:</strong> <span className={`status-text ${getStatusClass(selectedApp.status)}`}>{selectedApp.status}</span></div>
                                    <div><strong>Applied Date:</strong> {formatDate(selectedApp.createdAt)}</div>
                                    {selectedApp.approvedAt && (
                                        <div><strong>Processed Date:</strong> {formatDate(selectedApp.approvedAt)}</div>
                                    )}
                                </div>
                            </div>

                            <div className="detail-section">
                                <h3>University & Program</h3>
                                <div className="detail-grid">
                                    <div><strong>University:</strong> {selectedApp.selectedUniversity}</div>
                                    <div><strong>Program:</strong> {selectedApp.selectedProgram}</div>
                                    {selectedApp.selectedUnit && (
                                        <div><strong>Unit:</strong> {selectedApp.selectedUnit}</div>
                                    )}
                                </div>
                            </div>

                            <div className="detail-section">
                                <h3>Personal Information</h3>
                                <div className="detail-grid">
                                    <div><strong>Full Name:</strong> {selectedApp.fullName}</div>
                                    <div><strong>Email:</strong> {selectedApp.email}</div>
                                    <div><strong>Phone:</strong> {selectedApp.phone}</div>
                                    <div><strong>Date of Birth:</strong> {formatDate(selectedApp.dateOfBirth)}</div>
                                    <div><strong>Gender:</strong> {selectedApp.gender}</div>
                                    <div><strong>Nationality:</strong> {selectedApp.nationality}</div>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h3>Academic Background</h3>
                                <div className="detail-grid">
                                    <div><strong>SSC Board:</strong> {selectedApp.sscBoard}</div>
                                    <div><strong>SSC Year:</strong> {selectedApp.sscYear}</div>
                                    <div><strong>SSC GPA:</strong> {selectedApp.sscGPA}</div>
                                    <div><strong>HSC Board:</strong> {selectedApp.hscBoard}</div>
                                    <div><strong>HSC Year:</strong> {selectedApp.hscYear}</div>
                                    <div><strong>HSC GPA:</strong> {selectedApp.hscGPA}</div>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h3>Payment Information</h3>
                                <div className="detail-grid">
                                    <div><strong>Payment Method:</strong> {selectedApp.paymentMethod}</div>
                                    <div><strong>Payment ID:</strong> {selectedApp.paymentId}</div>
                                    <div><strong>Total Fee:</strong> ৳{selectedApp.totalFee}</div>
                                    <div><strong>Payment Status:</strong> {selectedApp.paymentStatus}</div>
                                </div>
                            </div>

                            {selectedApp.adminRemarks && (
                                <div className="detail-section">
                                    <h3>Admin Remarks</h3>
                                    <p className="remarks-text">{selectedApp.adminRemarks}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyAdmissions;
