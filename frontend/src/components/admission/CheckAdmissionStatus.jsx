import { useState, useEffect } from 'react';
import axios from 'axios';
import './CheckAdmissionStatus.css';

const CheckAdmissionStatus = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchMyApplications();
    }, []);

    const fetchMyApplications = async () => {
        try {
            setLoading(true);
            setError(null);

            // Check for token with the correct key used by authService
            const token = localStorage.getItem('educonnect_token') || localStorage.getItem('token');
            const userStr = localStorage.getItem('educonnect_user');

            console.log('=== CheckAdmissionStatus Debug ===');
            console.log('Token found:', token ? 'Yes' : 'No');
            console.log('User in localStorage:', userStr);

            if (userStr) {
                try {
                    const user = JSON.parse(userStr);
                    console.log('Logged in user:', user);
                    console.log('User ID:', user._id || user.id);
                    console.log('User email:', user.email);
                } catch (e) {
                    console.error('Error parsing user:', e);
                }
            }

            if (!token) {
                setError('Please login to view your applications');
                setLoading(false);
                return;
            }

            console.log('Fetching applications from:', 'http://localhost:5001/api/admissions/my-applications');

            const response = await axios.get('http://localhost:5001/api/admissions/my-applications', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            console.log('Applications fetched successfully:', response.data.length, 'applications');
            console.log('Applications data:', response.data);
            setApplications(response.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching applications:', err);
            console.error('Error response:', err.response);
            console.error('Error message:', err.message);

            if (err.response?.status === 401) {
                setError('Your session has expired. Please login again.');
            } else if (err.code === 'ERR_NETWORK' || err.message.includes('Network Error')) {
                setError('Cannot connect to server. Please make sure the backend is running on port 5001.');
            } else if (err.response?.status === 404) {
                setError('API endpoint not found. Please check the backend routes.');
            } else {
                setError(err.response?.data?.message || 'Failed to fetch your applications. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Pending': return '⏳';
            case 'Under Review': return '👁️';
            case 'Approved': return '✅';
            case 'Rejected': return '❌';
            default: return '📋';
        }
    };

    const getStatusMessage = (status) => {
        switch (status) {
            case 'Pending':
                return 'Your application is pending review. We will notify you once it is processed.';
            case 'Under Review':
                return 'Your application is currently under review by our admissions team.';
            case 'Approved':
                return 'Congratulations! Your application has been approved. Check your email for next steps.';
            case 'Rejected':
                return 'Unfortunately, your application was not approved. See admin remarks below.';
            default:
                return 'Application status is being processed.';
        }
    };

    const filteredApplications = applications.filter(app => {
        if (filter === 'all') return true;
        return app.status === filter;
    });

    const stats = {
        total: applications.length,
        pending: applications.filter(a => a.status === 'Pending').length,
        underReview: applications.filter(a => a.status === 'Under Review').length,
        approved: applications.filter(a => a.status === 'Approved').length,
        rejected: applications.filter(a => a.status === 'Rejected').length,
    };

    if (loading) {
        return (
            <div className="status-loading">
                <div className="loading-spinner"></div>
                <p>Loading your applications...</p>
            </div>
        );
    }

    return (
        <div className="check-admission-status">
            <div className="status-header">
                <h2>📋 My Admission Applications</h2>
                <p>Track the status of your university admission applications</p>
                <button onClick={fetchMyApplications} className="refresh-btn">
                    🔄 Refresh
                </button>
            </div>

            {error && (
                <div className="error-banner">
                    <span className="error-icon">⚠️</span>
                    {error}
                </div>
            )}

            {/* Statistics */}
            <div className="status-stats">
                <div className="stat-card-status total">
                    <div className="stat-icon">📊</div>
                    <div className="stat-value">{stats.total}</div>
                    <div className="stat-label">Total Applications</div>
                </div>
                <div className="stat-card-status pending">
                    <div className="stat-icon">⏳</div>
                    <div className="stat-value">{stats.pending}</div>
                    <div className="stat-label">Pending</div>
                </div>
                <div className="stat-card-status review">
                    <div className="stat-icon">👁️</div>
                    <div className="stat-value">{stats.underReview}</div>
                    <div className="stat-label">Under Review</div>
                </div>
                <div className="stat-card-status approved">
                    <div className="stat-icon">✅</div>
                    <div className="stat-value">{stats.approved}</div>
                    <div className="stat-label">Approved</div>
                </div>
                <div className="stat-card-status rejected">
                    <div className="stat-icon">❌</div>
                    <div className="stat-value">{stats.rejected}</div>
                    <div className="stat-label">Rejected</div>
                </div>
            </div>

            {/* Filter Buttons */}
            <div className="status-filters">
                <button
                    className={filter === 'all' ? 'active' : ''}
                    onClick={() => setFilter('all')}
                >
                    All ({stats.total})
                </button>
                <button
                    className={filter === 'Pending' ? 'active' : ''}
                    onClick={() => setFilter('Pending')}
                >
                    Pending ({stats.pending})
                </button>
                <button
                    className={filter === 'Under Review' ? 'active' : ''}
                    onClick={() => setFilter('Under Review')}
                >
                    Under Review ({stats.underReview})
                </button>
                <button
                    className={filter === 'Approved' ? 'active' : ''}
                    onClick={() => setFilter('Approved')}
                >
                    Approved ({stats.approved})
                </button>
                <button
                    className={filter === 'Rejected' ? 'active' : ''}
                    onClick={() => setFilter('Rejected')}
                >
                    Rejected ({stats.rejected})
                </button>
            </div>

            {/* Applications List */}
            {filteredApplications.length === 0 ? (
                <div className="no-applications">
                    <div className="empty-icon">📭</div>
                    <h3>No Applications Found</h3>
                    <p>
                        {filter === 'all'
                            ? "You haven't submitted any applications yet. Apply to universities to get started!"
                            : `You don't have any ${filter.toLowerCase()} applications.`}
                    </p>
                </div>
            ) : (
                <div className="applications-list">
                    {filteredApplications.map((application) => (
                        <div key={application._id} className={`application-card ${application.status.toLowerCase().replace(' ', '-')}`}>
                            <div className="card-header">
                                <div className="app-title">
                                    <h3>{application.selectedUniversity}</h3>
                                    <p className="program-name">{application.selectedProgram}</p>
                                </div>
                                <div className={`status-badge-large ${application.status.toLowerCase().replace(' ', '-')}`}>
                                    {getStatusIcon(application.status)} {application.status}
                                </div>
                            </div>

                            <div className="card-body">
                                <div className="status-message">
                                    <span className="message-icon">💬</span>
                                    <p>{getStatusMessage(application.status)}</p>
                                </div>

                                <div className="application-details">
                                    <div className="detail-row">
                                        <span className="detail-label">📋 Application ID:</span>
                                        <span className="detail-value app-id">{application.applicationId}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">📅 Applied On:</span>
                                        <span className="detail-value">{formatDate(application.createdAt)}</span>
                                    </div>
                                    {application.updatedAt && application.updatedAt !== application.createdAt && (
                                        <div className="detail-row">
                                            <span className="detail-label">🔄 Last Updated:</span>
                                            <span className="detail-value">{formatDate(application.updatedAt)}</span>
                                        </div>
                                    )}

                                    {/* Payment Status */}
                                    {application.paymentStatus && (
                                        <div className="detail-row payment-row">
                                            <span className="detail-label">💳 Payment Status:</span>
                                            <span className={`payment-badge ${application.paymentStatus.toLowerCase()}`}>
                                                {application.paymentStatus === 'Completed' ? '✓' : '⏳'} {application.paymentStatus}
                                            </span>
                                        </div>
                                    )}

                                    {application.totalFee && (
                                        <div className="detail-row">
                                            <span className="detail-label">💰 Total Fee:</span>
                                            <span className="detail-value fee-amount">৳{application.totalFee}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Admin Remarks */}
                                {application.adminRemarks && (
                                    <div className="admin-remarks">
                                        <h4>📝 Admin Remarks:</h4>
                                        <p>{application.adminRemarks}</p>
                                    </div>
                                )}

                                {/* Next Steps for Approved Applications */}
                                {application.status === 'Approved' && (
                                    <div className="next-steps">
                                        <h4>✨ Next Steps:</h4>
                                        <ul>
                                            <li>✓ Check your email for admission confirmation</li>
                                            <li>✓ Complete any remaining payment if required</li>
                                            <li>✓ Submit required documents to the university</li>
                                            <li>✓ Attend orientation program (if applicable)</li>
                                        </ul>
                                    </div>
                                )}

                                {/* Reapply Option for Rejected */}
                                {application.status === 'Rejected' && (
                                    <div className="reapply-section">
                                        <p>💡 You can apply again after reviewing the admin remarks and improving your application.</p>
                                    </div>
                                )}
                            </div>

                            <div className="card-footer">
                                <div className="timeline">
                                    <div className={`timeline-step ${application.status !== 'Pending' ? 'completed' : 'active'}`}>
                                        <div className="step-icon">📝</div>
                                        <span>Submitted</span>
                                    </div>
                                    <div className={`timeline-step ${application.status === 'Under Review' || application.status === 'Approved' || application.status === 'Rejected' ? 'completed' : application.status === 'Under Review' ? 'active' : ''}`}>
                                        <div className="step-icon">👁️</div>
                                        <span>Review</span>
                                    </div>
                                    <div className={`timeline-step ${application.status === 'Approved' ? 'completed' : application.status === 'Rejected' ? 'rejected' : ''}`}>
                                        <div className="step-icon">{application.status === 'Approved' ? '✅' : application.status === 'Rejected' ? '❌' : '⏳'}</div>
                                        <span>{application.status === 'Approved' ? 'Approved' : application.status === 'Rejected' ? 'Rejected' : 'Decision'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CheckAdmissionStatus;
