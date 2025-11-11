import { useState, useEffect } from 'react';
import { FiCheck, FiX, FiEye, FiRefreshCw, FiTrash2 } from 'react-icons/fi';
import adminService from '../services/adminService';
import { toast } from 'react-toastify';
import '../styles/AdmissionManagement.css';

const AdmissionManagement = () => {
    const [admissions, setAdmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedAdmission, setSelectedAdmission] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [adminRemarks, setAdminRemarks] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        fetchAdmissions();
    }, []);

    const fetchAdmissions = async () => {
        try {
            setLoading(true);
            const data = await adminService.getAdmissions();
            setAdmissions(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching admissions:', error);
            toast.error('Failed to load admissions');
            setAdmissions([]);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id, status, remarks = '') => {
        try {
            setProcessing(true);

            if (status === 'Approved') {
                await adminService.approveAdmission(id, remarks);
            } else if (status === 'Rejected') {
                await adminService.rejectAdmission(id, remarks);
            } else if (status === 'Under Review') {
                await adminService.setUnderReview(id, remarks);
            } else {
                await adminService.updateAdmission(id, { status, adminRemarks: remarks });
            }

            // Update local state
            setAdmissions((prev) =>
                prev.map((admission) =>
                    admission._id === id
                        ? { ...admission, status, adminRemarks: remarks, updatedAt: new Date() }
                        : admission
                )
            );

            toast.success(`Application ${status.toLowerCase()} successfully!`);
            setShowModal(false);
            setSelectedAdmission(null);
            setAdminRemarks('');
        } catch (error) {
            console.error('Error updating admission:', error);
            toast.error('Failed to update admission status');
        } finally {
            setProcessing(false);
        }
    };

    const handleDelete = async (id) => {
        const admission = admissions.find(a => a._id === id);
        if (!window.confirm(`Are you sure you want to delete the application from ${admission?.fullName}?`)) {
            return;
        }

        try {
            setProcessing(true);
            await adminService.deleteAdmission(id);
            setAdmissions((prev) => prev.filter((admission) => admission._id !== id));
            toast.success('Application deleted successfully!');
        } catch (error) {
            console.error('Error deleting admission:', error);
            toast.error('Failed to delete admission');
        } finally {
            setProcessing(false);
        }
    };

    const openModal = (admission, action) => {
        setSelectedAdmission({ ...admission, action });
        setAdminRemarks(admission.adminRemarks || '');
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedAdmission(null);
        setAdminRemarks('');
    };

    const openDetailsModal = (admission) => {
        setSelectedAdmission(admission);
        setShowDetailsModal(true);
    };

    const closeDetailsModal = () => {
        setShowDetailsModal(false);
        setSelectedAdmission(null);
    };

    const confirmAction = () => {
        if (selectedAdmission) {
            handleStatusChange(selectedAdmission._id, selectedAdmission.action, adminRemarks);
        }
    };

    // Filter and search admissions
    const filteredAdmissions = admissions.filter(admission => {
        const matchesFilter = statusFilter === 'all' || admission.status === statusFilter;
        const matchesSearch = searchQuery === '' ||
            admission.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            admission.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            admission.applicationId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            admission.selectedUniversity?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            admission.selectedProgram?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    // Pagination
    const totalPages = Math.ceil(filteredAdmissions.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedAdmissions = filteredAdmissions.slice(startIndex, startIndex + itemsPerPage);

    // Statistics
    const stats = {
        total: admissions.length,
        pending: admissions.filter(a => a.status === 'Pending').length,
        approved: admissions.filter(a => a.status === 'Approved').length,
        rejected: admissions.filter(a => a.status === 'Rejected').length,
        underReview: admissions.filter(a => a.status === 'Under Review').length,
    };

    const getInitials = (name) => {
        return name
            ?.split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2) || 'NA';
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="loading-state">
                <div className="loading-spinner"></div>
                <p>Loading admissions...</p>
            </div>
        );
    }

    return (
        <div className="admission-management">
            {/* Header */}
            <div className="admission-header">
                <div>
                    <h2>Admission Management</h2>
                    <p>Review and manage student admission applications</p>
                </div>
                <button onClick={fetchAdmissions} className="refresh-btn" disabled={processing}>
                    <FiRefreshCw /> Refresh
                </button>
            </div>

            {/* Statistics Cards */}
            <div className="stats-cards">
                <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-value">{stats.total}</div>
                    <div className="stat-label">Total Applications</div>
                </div>
                <div className="stat-card pending">
                    <div className="stat-icon">⏳</div>
                    <div className="stat-value">{stats.pending}</div>
                    <div className="stat-label">Pending</div>
                </div>
                <div className="stat-card approved">
                    <div className="stat-icon">✅</div>
                    <div className="stat-value">{stats.approved}</div>
                    <div className="stat-label">Approved</div>
                </div>
                <div className="stat-card rejected">
                    <div className="stat-icon">❌</div>
                    <div className="stat-value">{stats.rejected}</div>
                    <div className="stat-label">Rejected</div>
                </div>
                <div className="stat-card review">
                    <div className="stat-icon">👁️</div>
                    <div className="stat-value">{stats.underReview}</div>
                    <div className="stat-label">Under Review</div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="search-bar">
                <input
                    type="text"
                    className="search-input"
                    placeholder="🔍 Search by name, email, university, program, or application ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Filter Buttons */}
            <div className="filter-buttons">
                <button
                    className={statusFilter === 'all' ? 'active' : ''}
                    onClick={() => { setStatusFilter('all'); setCurrentPage(1); }}
                >
                    All ({stats.total})
                </button>
                <button
                    className={statusFilter === 'Pending' ? 'active' : ''}
                    onClick={() => { setStatusFilter('Pending'); setCurrentPage(1); }}
                >
                    Pending ({stats.pending})
                </button>
                <button
                    className={statusFilter === 'Under Review' ? 'active' : ''}
                    onClick={() => { setStatusFilter('Under Review'); setCurrentPage(1); }}
                >
                    Under Review ({stats.underReview})
                </button>
                <button
                    className={statusFilter === 'Approved' ? 'active' : ''}
                    onClick={() => { setStatusFilter('Approved'); setCurrentPage(1); }}
                >
                    Approved ({stats.approved})
                </button>
                <button
                    className={statusFilter === 'Rejected' ? 'active' : ''}
                    onClick={() => { setStatusFilter('Rejected'); setCurrentPage(1); }}
                >
                    Rejected ({stats.rejected})
                </button>
            </div>

            {/* Admissions Table */}
            <div className="table-container">
                <table className="admissions-table">
                    <thead>
                        <tr>
                            <th>Application ID</th>
                            <th>Student</th>
                            <th>University</th>
                            <th>Program</th>
                            <th>Applied Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedAdmissions.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="no-data">
                                    <div className="empty-state">
                                        <div className="empty-icon">📭</div>
                                        <h3>No applications found</h3>
                                        <p>
                                            {searchQuery
                                                ? 'Try adjusting your search query'
                                                : 'No admission applications available'}
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            paginatedAdmissions.map((admission) => (
                                <tr key={admission._id}>
                                    <td>
                                        <span className="app-id">{admission.applicationId}</span>
                                    </td>
                                    <td>
                                        <div className="student-info">
                                            <div className="student-avatar">
                                                {getInitials(admission.fullName)}
                                            </div>
                                            <div className="student-details">
                                                <div className="student-name">{admission.fullName}</div>
                                                <div className="student-email">{admission.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{admission.selectedUniversity}</td>
                                    <td>{admission.selectedProgram}</td>
                                    <td>{formatDate(admission.createdAt)}</td>
                                    <td>
                                        <span className={`status-badge ${admission.status.toLowerCase().replace(' ', '-')}`}>
                                            {admission.status}
                                        </span>
                                    </td>
                                    <td className="action-buttons">
                                        <button
                                            onClick={() => openDetailsModal(admission)}
                                            className="action-btn view"
                                            title="View Details"
                                        >
                                            <FiEye /> View
                                        </button>
                                        {admission.status !== 'Approved' && (
                                            <button
                                                onClick={() => openModal(admission, 'Approved')}
                                                className="action-btn approve"
                                                disabled={processing}
                                                title="Approve Application"
                                            >
                                                <FiCheck /> Approve
                                            </button>
                                        )}
                                        {admission.status !== 'Rejected' && (
                                            <button
                                                onClick={() => openModal(admission, 'Rejected')}
                                                className="action-btn reject"
                                                disabled={processing}
                                                title="Reject Application"
                                            >
                                                <FiX /> Reject
                                            </button>
                                        )}
                                        {admission.status === 'Pending' && (
                                            <button
                                                onClick={() => openModal(admission, 'Under Review')}
                                                className="btn-review"
                                                disabled={processing}
                                                title="Mark Under Review"
                                            >
                                                👁 Review
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(admission._id)}
                                            className="btn-delete"
                                            disabled={processing}
                                            title="Delete Application"
                                        >
                                            <FiTrash2 /> Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                {/* Pagination */}
                {filteredAdmissions.length > itemsPerPage && (
                    <div className="pagination">
                        <div className="pagination-info">
                            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredAdmissions.length)} of {filteredAdmissions.length} applications
                        </div>
                        <div className="pagination-controls">
                            <button
                                className="pagination-btn"
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                            >
                                ← Previous
                            </button>
                            {[...Array(Math.min(totalPages, 5))].map((_, index) => {
                                let pageNumber;
                                if (totalPages <= 5) {
                                    pageNumber = index + 1;
                                } else if (currentPage <= 3) {
                                    pageNumber = index + 1;
                                } else if (currentPage >= totalPages - 2) {
                                    pageNumber = totalPages - 4 + index;
                                } else {
                                    pageNumber = currentPage - 2 + index;
                                }
                                return (
                                    <button
                                        key={pageNumber}
                                        className={`pagination-btn ${currentPage === pageNumber ? 'active' : ''}`}
                                        onClick={() => setCurrentPage(pageNumber)}
                                    >
                                        {pageNumber}
                                    </button>
                                );
                            })}
                            <button
                                className="pagination-btn"
                                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                disabled={currentPage === totalPages}
                            >
                                Next →
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Confirmation Modal */}
            {showModal && selectedAdmission && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>
                                {selectedAdmission.action === 'Approved' && '✅ Approve Application'}
                                {selectedAdmission.action === 'Rejected' && '❌ Reject Application'}
                                {selectedAdmission.action === 'Under Review' && '👁️ Set Under Review'}
                            </h3>
                            <button className="modal-close" onClick={closeModal}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="confirmation-details">
                                <p><strong>Application ID:</strong> {selectedAdmission.applicationId}</p>
                                <p><strong>Applicant:</strong> {selectedAdmission.fullName}</p>
                                <p><strong>Email:</strong> {selectedAdmission.email}</p>
                                <p><strong>University:</strong> {selectedAdmission.selectedUniversity}</p>
                                <p><strong>Program:</strong> {selectedAdmission.selectedProgram}</p>
                            </div>

                            <div className="form-group">
                                <label htmlFor="adminRemarks">
                                    Admin Remarks {selectedAdmission.action === 'Rejected' ? '(Required for rejection)' : '(Optional)'}:
                                </label>
                                <textarea
                                    id="adminRemarks"
                                    value={adminRemarks}
                                    onChange={(e) => setAdminRemarks(e.target.value)}
                                    placeholder="Add remarks, feedback, or reason for this action..."
                                    rows="4"
                                    className="remarks-textarea"
                                />
                            </div>

                            <div className="confirmation-warning">
                                <p>⚠️ {selectedAdmission.action === 'Approved'
                                    ? 'The applicant will receive an approval email notification.'
                                    : selectedAdmission.action === 'Rejected'
                                        ? 'The applicant will be notified about the rejection. Please provide a reason.'
                                        : 'The application status will be changed to Under Review.'}</p>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                onClick={closeModal}
                                className="modal-btn cancel"
                                disabled={processing}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmAction}
                                className={`modal-btn ${selectedAdmission.action.toLowerCase().replace(' ', '-')}`}
                                disabled={processing || (selectedAdmission.action === 'Rejected' && !adminRemarks.trim())}
                            >
                                {processing ? '⏳ Processing...' : `Confirm ${selectedAdmission.action}`}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Details Modal */}
            {showDetailsModal && selectedAdmission && (
                <div className="modal-overlay" onClick={closeDetailsModal}>
                    <div className="modal-content details-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>📋 Application Details</h3>
                            <button className="modal-close" onClick={closeDetailsModal}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="detail-sections">
                                {/* Personal Information */}
                                <div className="detail-section">
                                    <h4>👤 Personal Information</h4>
                                    <div className="detail-grid">
                                        <div className="detail-item">
                                            <span className="detail-label">Full Name:</span>
                                            <span className="detail-value">{selectedAdmission.fullName}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Father&apos;s Name:</span>
                                            <span className="detail-value">{selectedAdmission.fatherName || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Mother&apos;s Name:</span>
                                            <span className="detail-value">{selectedAdmission.motherName || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Email:</span>
                                            <span className="detail-value">{selectedAdmission.email}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Phone:</span>
                                            <span className="detail-value">{selectedAdmission.phone || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Date of Birth:</span>
                                            <span className="detail-value">
                                                {selectedAdmission.dateOfBirth ? formatDate(selectedAdmission.dateOfBirth) : 'N/A'}
                                            </span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Gender:</span>
                                            <span className="detail-value">{selectedAdmission.gender || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Religion:</span>
                                            <span className="detail-value">{selectedAdmission.religion || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Nationality:</span>
                                            <span className="detail-value">{selectedAdmission.nationality || 'N/A'}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Academic Information */}
                                <div className="detail-section">
                                    <h4>🎓 Academic Information</h4>
                                    <div className="detail-grid">
                                        <div className="detail-item">
                                            <span className="detail-label">University:</span>
                                            <span className="detail-value">{selectedAdmission.selectedUniversity}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Program:</span>
                                            <span className="detail-value">{selectedAdmission.selectedProgram}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">SSC GPA:</span>
                                            <span className="detail-value">{selectedAdmission.sscGPA || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">SSC Year:</span>
                                            <span className="detail-value">{selectedAdmission.sscYear || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">HSC GPA:</span>
                                            <span className="detail-value">{selectedAdmission.hscGPA || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">HSC Year:</span>
                                            <span className="detail-value">{selectedAdmission.hscYear || 'N/A'}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Payment Information */}
                                <div className="detail-section payment-section">
                                    <h4>💳 Payment Information</h4>
                                    <div className="detail-grid">
                                        <div className="detail-item">
                                            <span className="detail-label">Payment Status:</span>
                                            <span className={`payment-status-badge ${selectedAdmission.paymentStatus === 'Completed'
                                                ? 'payment-completed'
                                                : selectedAdmission.paymentStatus === 'Failed'
                                                    ? 'payment-failed'
                                                    : 'payment-pending'
                                                }`}>
                                                {selectedAdmission.paymentStatus || 'Pending'}
                                            </span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Payment Method:</span>
                                            <span className="detail-value">{selectedAdmission.paymentMethod || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Transaction ID:</span>
                                            <span className="detail-value payment-id">{selectedAdmission.paymentId || 'N/A'}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Service Fee:</span>
                                            <span className="detail-value">৳{selectedAdmission.serviceFee || 0}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Admission Fee:</span>
                                            <span className="detail-value">৳{selectedAdmission.admissionFee || 0}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Total Fee:</span>
                                            <span className="detail-value total-fee">৳{selectedAdmission.totalFee || 0}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Application Status */}
                                <div className="detail-section">
                                    <h4>📊 Application Status</h4>
                                    <div className="detail-grid">
                                        <div className="detail-item">
                                            <span className="detail-label">Application ID:</span>
                                            <span className="detail-value">{selectedAdmission.applicationId}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Status:</span>
                                            <span className={`status-badge ${selectedAdmission.status.toLowerCase().replace(' ', '-')}`}>
                                                {selectedAdmission.status}
                                            </span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Applied Date:</span>
                                            <span className="detail-value">{formatDate(selectedAdmission.createdAt)}</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Last Updated:</span>
                                            <span className="detail-value">
                                                {selectedAdmission.updatedAt ? formatDate(selectedAdmission.updatedAt) : 'N/A'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Admin Remarks */}
                                {selectedAdmission.adminRemarks && (
                                    <div className="detail-section">
                                        <h4>📝 Admin Remarks</h4>
                                        <div className="remarks-box">
                                            {selectedAdmission.adminRemarks}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button onClick={closeDetailsModal} className="modal-btn cancel">
                                Close
                            </button>
                            {selectedAdmission.status !== 'Approved' && (
                                <button
                                    onClick={() => {
                                        closeDetailsModal();
                                        openModal(selectedAdmission, 'Approved');
                                    }}
                                    className="modal-btn approve"
                                >
                                    <FiCheck /> Approve
                                </button>
                            )}
                            {selectedAdmission.status !== 'Rejected' && (
                                <button
                                    onClick={() => {
                                        closeDetailsModal();
                                        openModal(selectedAdmission, 'Rejected');
                                    }}
                                    className="modal-btn reject"
                                >
                                    <FiX /> Reject
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdmissionManagement;
