import { CheckCircle, Download, Calendar, MapPin, Mail, Phone } from 'lucide-react';
import { useState } from 'react';

const ConfirmationPage = ({ formData }) => {
    const [isDownloading, setIsDownloading] = useState(false);
    const applicationId = formData.applicationId || `APP-${Date.now().toString().slice(-8)}`;
    const submissionDate = new Date().toLocaleDateString('en-BD', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const handleDownloadPDF = async () => {
        setIsDownloading(true);

        try {
            // In a real implementation, you would call an API to generate the PDF
            // For now, we'll simulate the download with a delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Create a simple text representation (In production, use a PDF library like jsPDF or call backend API)
            const pdfContent = `
ADMISSION APPLICATION FORM

Application ID: ${applicationId}
Submission Date: ${submissionDate}

PERSONAL INFORMATION
Name: ${formData.fullName}
Date of Birth: ${formData.dateOfBirth}
Gender: ${formData.gender}
Email: ${formData.email}
Phone: ${formData.phone}

INSTITUTION DETAILS
University: ${formData.selectedUniversity?.toUpperCase()}
Unit: ${formData.selectedUnit}
Program: ${formData.selectedProgram}

FEE BREAKDOWN
Service Fee: ৳${formData.serviceFee || 100}
Admission Fee: ৳${formData.admissionFee || 0}
Total: ৳${formData.totalFee || 0}

Status: Under Review
            `;

            // Create a blob and download it
            const blob = new Blob([pdfContent], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `Application_${applicationId}.txt`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

        } catch (error) {
            console.error('Error downloading PDF:', error);
            alert('Failed to download application. Please try again.');
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <div className="confirmation-page">
            <div className="confirmation-header">
                <div className="success-icon-wrapper">
                    <CheckCircle className="success-icon" />
                </div>
                <h1 className="confirmation-title">Application Submitted Successfully!</h1>
                <p className="confirmation-subtitle">
                    Your application has been submitted and is now being processed
                </p>
            </div>

            <div className="confirmation-content">
                <div className="application-id-card">
                    <div className="app-id-header">
                        <span className="app-id-label">Application ID</span>
                        <button className="copy-button" onClick={() => navigator.clipboard.writeText(applicationId)}>
                            Copy
                        </button>
                    </div>
                    <div className="app-id-value">{applicationId}</div>
                    <div className="app-id-note">
                        Save this ID for future reference and tracking
                    </div>
                </div>

                <div className="details-grid">
                    <div className="detail-card">
                        <Calendar className="detail-icon" />
                        <div className="detail-content">
                            <span className="detail-label">Submission Date</span>
                            <span className="detail-value">{submissionDate}</span>
                        </div>
                    </div>

                    <div className="detail-card">
                        <MapPin className="detail-icon" />
                        <div className="detail-content">
                            <span className="detail-label">University</span>
                            <span className="detail-value">{formData.selectedUniversity?.toUpperCase()}</span>
                        </div>
                    </div>

                    <div className="detail-card">
                        <Mail className="detail-icon" />
                        <div className="detail-content">
                            <span className="detail-label">Email</span>
                            <span className="detail-value">{formData.email}</span>
                        </div>
                    </div>

                    <div className="detail-card">
                        <Phone className="detail-icon" />
                        <div className="detail-content">
                            <span className="detail-label">Phone</span>
                            <span className="detail-value">{formData.phone}</span>
                        </div>
                    </div>
                </div>

                <div className="status-timeline">
                    <div className="timeline-item completed">
                        <div className="timeline-marker" />
                        <div className="timeline-content">
                            <h3 className="timeline-title">Application Submitted</h3>
                            <p className="timeline-description">Your application has been received</p>
                            <span className="timeline-time">{new Date().toLocaleTimeString('en-BD', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                    </div>

                    <div className="timeline-item completed">
                        <div className="timeline-marker" />
                        <div className="timeline-content">
                            <h3 className="timeline-title">Payment Completed</h3>
                            <p className="timeline-description">
                                Payment of ৳{formData.totalFee} received via {formData.paymentMethod}
                                <br />
                                <strong>Payment ID:</strong> {formData.paymentId}
                            </p>
                            <span className="timeline-time">{new Date().toLocaleTimeString('en-BD', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                    </div>

                    <div className="timeline-item pending">
                        <div className="timeline-marker" />
                        <div className="timeline-content">
                            <h3 className="timeline-title">Under Review</h3>
                            <p className="timeline-description">Your application is being reviewed by the admission committee</p>
                            <span className="timeline-time">Estimated: 3-5 business days</span>
                        </div>
                    </div>

                    <div className="timeline-item pending">
                        <div className="timeline-marker" />
                        <div className="timeline-content">
                            <h3 className="timeline-title">Final Decision</h3>
                            <p className="timeline-description">You will be notified via email and SMS</p>
                            <span className="timeline-time">Pending</span>
                        </div>
                    </div>

                    <div className="timeline-item pending">
                        <div className="timeline-marker" />
                        <div className="timeline-content">
                            <h3 className="timeline-title">Admission Confirmed</h3>
                            <p className="timeline-description">Final confirmation after payment</p>
                            <span className="timeline-time">Pending</span>
                        </div>
                    </div>
                </div>

                <div className="info-boxes">
                    <div className="info-box">
                        <div className="info-box-header">
                            <Mail className="info-box-icon" />
                            <h3 className="info-box-title">Check Your Email</h3>
                        </div>
                        <p className="info-box-text">
                            We have sent a confirmation email with your application details and next steps to <strong>{formData.email}</strong>
                        </p>
                    </div>
                </div>

                <div className="action-buttons">
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={handleDownloadPDF}
                        disabled={isDownloading}
                    >
                        {isDownloading ? (
                            <>
                                <span className="spinner" />
                                Preparing Download...
                            </>
                        ) : (
                            <>
                                <Download className="btn-icon-left" />
                                Download Application PDF
                            </>
                        )}
                    </button>

                    <a href="/user/dashboard" className="btn btn-outline btn-lg">
                        Go to Dashboard
                    </a>
                </div>

                <div className="support-section">
                    <h3 className="support-title">Need Help?</h3>
                    <p className="support-text">
                        If you have any questions or concerns about your application, please contact our support team:
                    </p>
                    <div className="support-contacts">
                        <a href="mailto:admissions@educonnect.bd" className="support-link">
                            <Mail className="support-icon" />
                            admissions@educonnect.bd
                        </a>
                        <a href="tel:+8801712345678" className="support-link">
                            <Phone className="support-icon" />
                            +880 1712-345678
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationPage;
