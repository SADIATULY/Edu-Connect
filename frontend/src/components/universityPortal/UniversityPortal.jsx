import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { RefreshCw, CheckCircle, Clock, AlertCircle, ExternalLink, Download, FileText, CreditCard } from 'lucide-react';
import './UniversityPortal.css';

const universities = {
    ru: {
        name: 'University of Rajshahi',
        shortName: 'RU',
        color: '#22C55E',
        logo: '🎓',
        url: 'https://ru.ac.bd',
    },
    du: {
        name: 'University of Dhaka',
        shortName: 'DU',
        color: '#DC2626',
        logo: '🏛️',
        url: 'https://du.ac.bd',
    },
    cu: {
        name: 'University of Chittagong',
        shortName: 'CU',
        color: '#2563EB',
        logo: '🎓',
        url: 'https://cu.ac.bd',
    },
    ju: {
        name: 'Jahangirnagar University',
        shortName: 'JU',
        color: '#F97316',
        logo: '🏫',
        url: 'https://juniv.edu',
    },
    nu: {
        name: 'National University',
        shortName: 'NU',
        color: '#059669',
        logo: '🏛️',
        url: 'https://nu.ac.bd',
    },
};

const UniversityPortal = () => {
    const { universityId } = useParams();
    const [searchParams] = useSearchParams();
    const applicationId = searchParams.get('appId');

    const [isConnecting, setIsConnecting] = useState(true);
    const [isSyncing, setIsSyncing] = useState(false);
    const [applicationData, setApplicationData] = useState(null);

    const university = universities[universityId];

    useEffect(() => {
        // Simulate connection to university portal
        setIsConnecting(true);
        setTimeout(() => {
            setIsConnecting(false);
            // Fetch application data (simulated)
            setApplicationData({
                applicationId: applicationId || 'APP-12345678',
                status: 'Under Review',
                submittedDate: new Date().toLocaleDateString('en-BD'),
                lastUpdated: new Date().toLocaleString('en-BD'),
                applicantName: 'Student Name',
                department: 'Computer Science & Engineering',
                program: 'BSc (Hons)',
                email: 'student@example.com',
                phone: '+880 1712-345678',
                documents: [
                    { name: 'SSC Certificate', status: 'Verified', uploadedAt: '2024-01-10' },
                    { name: 'HSC Certificate', status: 'Verified', uploadedAt: '2024-01-10' },
                    { name: 'Photograph', status: 'Verified', uploadedAt: '2024-01-10' },
                    { name: 'Signature', status: 'Pending', uploadedAt: '2024-01-10' },
                ],
                timeline: [
                    { status: 'Application Submitted', date: '2024-01-10', time: '10:30 AM', completed: true },
                    { status: 'Documents Verification', date: '2024-01-11', time: '02:45 PM', completed: true },
                    { status: 'Under Review', date: '2024-01-12', time: 'In Progress', completed: false },
                    { status: 'Admission Decision', date: 'Pending', time: '--', completed: false },
                ],
                fees: {
                    application: 1000,
                    admission: 5000,
                    tuition: 15000,
                    other: 2000,
                    total: 23000,
                    paid: 1000,
                    due: 22000,
                },
            });
        }, 2500);
    }, [universityId, applicationId]);

    const handleSync = () => {
        setIsSyncing(true);
        setTimeout(() => {
            setIsSyncing(false);
            // Update last synced time
            setApplicationData(prev => ({
                ...prev,
                lastUpdated: new Date().toLocaleString('en-BD'),
            }));
        }, 1500);
    };

    if (!university) {
        return (
            <div className="portal-error">
                <AlertCircle className="error-icon" />
                <h2>University Portal Not Found</h2>
                <p>The requested university portal does not exist.</p>
            </div>
        );
    }

    if (isConnecting) {
        return (
            <div className="portal-connecting">
                <div className="connecting-content">
                    <div className="university-logo" style={{ backgroundColor: university.color }}>
                        <span className="logo-text">{university.logo}</span>
                    </div>
                    <h2 className="connecting-title">Connecting to {university.name} Portal...</h2>
                    <div className="connecting-spinner">
                        <RefreshCw className="spinner-icon" />
                    </div>
                    <p className="connecting-message">Please wait while we securely connect to the university portal</p>
                </div>
            </div>
        );
    }

    const getStatusIcon = (status) => {
        switch (status.toLowerCase()) {
            case 'verified':
            case 'approved':
                return <CheckCircle className="status-icon success" />;
            case 'pending':
            case 'under review':
                return <Clock className="status-icon warning" />;
            case 'rejected':
                return <AlertCircle className="status-icon error" />;
            default:
                return <Clock className="status-icon" />;
        }
    };

    const getStatusClass = (status) => {
        switch (status.toLowerCase()) {
            case 'verified':
            case 'approved':
                return 'success';
            case 'pending':
            case 'under review':
                return 'warning';
            case 'rejected':
                return 'error';
            default:
                return 'default';
        }
    };

    return (
        <div className="university-portal" style={{ '--uni-color': university.color }}>
            {/* Portal Header */}
            <div className="portal-header">
                <div className="portal-header-content">
                    <div className="university-branding">
                        <div className="university-logo" style={{ backgroundColor: university.color }}>
                            <span className="logo-text">{university.logo}</span>
                        </div>
                        <div>
                            <h1 className="university-portal-title">{university.name}</h1>
                            <p className="university-portal-subtitle">Admission Management Portal</p>
                        </div>
                    </div>
                    <div className="portal-actions">
                        <button
                            className="sync-button"
                            onClick={handleSync}
                            disabled={isSyncing}
                        >
                            <RefreshCw className={`sync-icon ${isSyncing ? 'syncing' : ''}`} />
                            {isSyncing ? 'Syncing...' : 'Sync Data'}
                        </button>
                        <a
                            href={university.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="official-website-button"
                        >
                            <ExternalLink className="website-icon" />
                            Official Website
                        </a>
                    </div>
                </div>
                <div className="sync-status">
                    <span className="sync-label">Last synced:</span>
                    <span className="sync-time">{applicationData?.lastUpdated}</span>
                </div>
            </div>

            {/* Portal Content */}
            <div className="portal-content">
                {/* Application Overview Card */}
                <div className="portal-card overview-card">
                    <div className="card-header">
                        <h2 className="card-title">Application Overview</h2>
                        <div className={`status-badge ${getStatusClass(applicationData?.status)}`}>
                            {getStatusIcon(applicationData?.status)}
                            {applicationData?.status}
                        </div>
                    </div>
                    <div className="card-body">
                        <div className="overview-grid">
                            <div className="overview-item">
                                <span className="overview-label">Application ID</span>
                                <span className="overview-value application-id">{applicationData?.applicationId}</span>
                            </div>
                            <div className="overview-item">
                                <span className="overview-label">Applicant Name</span>
                                <span className="overview-value">{applicationData?.applicantName}</span>
                            </div>
                            <div className="overview-item">
                                <span className="overview-label">Department</span>
                                <span className="overview-value">{applicationData?.department}</span>
                            </div>
                            <div className="overview-item">
                                <span className="overview-label">Program</span>
                                <span className="overview-value">{applicationData?.program}</span>
                            </div>
                            <div className="overview-item">
                                <span className="overview-label">Email</span>
                                <span className="overview-value">{applicationData?.email}</span>
                            </div>
                            <div className="overview-item">
                                <span className="overview-label">Phone</span>
                                <span className="overview-value">{applicationData?.phone}</span>
                            </div>
                            <div className="overview-item">
                                <span className="overview-label">Submitted Date</span>
                                <span className="overview-value">{applicationData?.submittedDate}</span>
                            </div>
                            <div className="overview-item">
                                <span className="overview-label">Current Status</span>
                                <span className={`overview-value status-text ${getStatusClass(applicationData?.status)}`}>
                                    {applicationData?.status}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="portal-grid">
                    {/* Application Timeline */}
                    <div className="portal-card timeline-card">
                        <div className="card-header">
                            <h2 className="card-title">Application Timeline</h2>
                        </div>
                        <div className="card-body">
                            <div className="timeline">
                                {applicationData?.timeline.map((item, index) => (
                                    <div key={index} className={`timeline-item ${item.completed ? 'completed' : 'pending'}`}>
                                        <div className="timeline-marker">
                                            {item.completed ? (
                                                <CheckCircle className="timeline-icon" />
                                            ) : (
                                                <Clock className="timeline-icon" />
                                            )}
                                        </div>
                                        <div className="timeline-content">
                                            <h3 className="timeline-status">{item.status}</h3>
                                            <p className="timeline-date">{item.date}</p>
                                            <p className="timeline-time">{item.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Documents Status */}
                    <div className="portal-card documents-card">
                        <div className="card-header">
                            <h2 className="card-title">Documents Status</h2>
                        </div>
                        <div className="card-body">
                            <div className="documents-list">
                                {applicationData?.documents.map((doc, index) => (
                                    <div key={index} className="document-item">
                                        <div className="document-info">
                                            <FileText className="document-icon" />
                                            <div>
                                                <p className="document-name">{doc.name}</p>
                                                <p className="document-date">Uploaded: {doc.uploadedAt}</p>
                                            </div>
                                        </div>
                                        <div className={`document-status ${getStatusClass(doc.status)}`}>
                                            {getStatusIcon(doc.status)}
                                            {doc.status}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Fee Status */}
                    <div className="portal-card fee-card">
                        <div className="card-header">
                            <h2 className="card-title">Fee Status</h2>
                        </div>
                        <div className="card-body">
                            <div className="fee-summary">
                                <div className="fee-row">
                                    <span className="fee-label">Application Fee</span>
                                    <span className="fee-value">৳{applicationData?.fees.application.toLocaleString()}</span>
                                </div>
                                <div className="fee-row">
                                    <span className="fee-label">Admission Fee</span>
                                    <span className="fee-value">৳{applicationData?.fees.admission.toLocaleString()}</span>
                                </div>
                                <div className="fee-row">
                                    <span className="fee-label">Tuition Fee</span>
                                    <span className="fee-value">৳{applicationData?.fees.tuition.toLocaleString()}</span>
                                </div>
                                <div className="fee-row">
                                    <span className="fee-label">Other Fees</span>
                                    <span className="fee-value">৳{applicationData?.fees.other.toLocaleString()}</span>
                                </div>
                                <div className="fee-divider" />
                                <div className="fee-row total">
                                    <span className="fee-label">Total Amount</span>
                                    <span className="fee-value">৳{applicationData?.fees.total.toLocaleString()}</span>
                                </div>
                                <div className="fee-row paid">
                                    <span className="fee-label">Paid</span>
                                    <span className="fee-value success">৳{applicationData?.fees.paid.toLocaleString()}</span>
                                </div>
                                <div className="fee-row due">
                                    <span className="fee-label">Due Amount</span>
                                    <span className="fee-value error">৳{applicationData?.fees.due.toLocaleString()}</span>
                                </div>
                            </div>
                            {applicationData?.fees.due > 0 && (
                                <button className="pay-now-button">
                                    <CreditCard className="button-icon" />
                                    Pay Now
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="portal-card actions-card">
                    <div className="card-header">
                        <h2 className="card-title">Actions</h2>
                    </div>
                    <div className="card-body">
                        <div className="action-buttons-grid">
                            <button className="action-button">
                                <Download className="action-icon" />
                                Download Admit Card
                            </button>
                            <button className="action-button">
                                <FileText className="action-icon" />
                                View Full Application
                            </button>
                            <button className="action-button">
                                <ExternalLink className="action-icon" />
                                Contact Admission Office
                            </button>
                            <button className="action-button">
                                <RefreshCw className="action-icon" />
                                Update Documents
                            </button>
                        </div>
                    </div>
                </div>

                {/* Sync Notice */}
                <div className="sync-notice">
                    <svg className="notice-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                        <p className="notice-title">Auto-Sync Enabled</p>
                        <p className="notice-text">
                            Your application data is automatically synchronized with the {university.name} portal.
                            Any updates made on EduConnect will reflect here and vice versa.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UniversityPortal;
