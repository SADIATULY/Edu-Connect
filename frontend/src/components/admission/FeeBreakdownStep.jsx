import { CreditCard, ChevronLeft, Check, FileText, DollarSign } from 'lucide-react';

const FeeBreakdownStep = ({ formData, onNext, onPrevious }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        onNext();
    };

    const feeItems = [
        {
            label: 'Service Fee',
            amount: formData.serviceFee || 100,
            description: 'Non-refundable application processing fee'
        },
        {
            label: 'Application Fee',
            amount: formData.admissionFee || 0,
            description: 'University application fee based on selected unit'
        },
    ];

    return (
        <form onSubmit={handleSubmit} className="step-form">
            <div className="form-section">
                <h2 className="section-title">
                    <CreditCard className="section-icon" />
                    Fee Breakdown
                </h2>
                <p className="section-description">
                    Review the fee structure for your selected program
                </p>

                <div className="fee-summary-card">
                    <div className="fee-items">
                        {feeItems.map((item, index) => (
                            <div key={index} className="fee-item">
                                <div className="fee-item-details">
                                    <div className="fee-item-label">{item.label}</div>
                                    <div className="fee-item-description">{item.description}</div>
                                </div>
                                <div className="fee-item-amount">
                                    ৳{item.amount.toLocaleString()}
                                </div>
                            </div>
                        ))}

                        <div className="fee-divider" />

                        <div className="fee-total">
                            <div className="fee-total-label">
                                <DollarSign className="fee-total-icon" />
                                Total Amount
                            </div>
                            <div className="fee-total-amount">
                                ৳{formData.totalFee.toLocaleString()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="form-section">
                <h2 className="section-title">
                    <FileText className="section-icon" />
                    Application Summary
                </h2>

                <div className="summary-grid">
                    <div className="summary-item">
                        <span className="summary-label">Full Name</span>
                        <span className="summary-value">{formData.fullName}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">Date of Birth</span>
                        <span className="summary-value">{formData.dateOfBirth}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">Email</span>
                        <span className="summary-value">{formData.email}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">Phone</span>
                        <span className="summary-value">{formData.phone}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">SSC GPA</span>
                        <span className="summary-value">{formData.sscGPA}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">HSC GPA</span>
                        <span className="summary-value">{formData.hscGPA}</span>
                    </div>
                    <div className="summary-item full-width">
                        <span className="summary-label">Selected University</span>
                        <span className="summary-value highlight">
                            {formData.selectedUniversity?.toUpperCase()}
                        </span>
                    </div>
                    <div className="summary-item full-width">
                        <span className="summary-label">Selected Unit</span>
                        <span className="summary-value">{formData.selectedUnit}</span>
                    </div>
                    <div className="summary-item full-width">
                        <span className="summary-label">Program</span>
                        <span className="summary-value">{formData.selectedProgram}</span>
                    </div>
                </div>
            </div>

            <div className="form-section">
                <div className="terms-checkbox">
                    <input
                        type="checkbox"
                        id="terms"
                        required
                        className="checkbox-input"
                    />
                    <label htmlFor="terms" className="checkbox-label">
                        I agree to the <a href="/terms" target="_blank" className="link">terms and conditions</a> and
                        confirm that all information provided is accurate and complete.
                    </label>
                </div>
            </div>

            <div className="form-actions">
                <button type="button" onClick={onPrevious} className="btn btn-secondary btn-lg">
                    <ChevronLeft className="btn-icon-left" />
                    Previous Step
                </button>
                <button type="submit" className="btn btn-success btn-lg">
                    <Check className="btn-icon-left" />
                    Submit Application
                </button>
            </div>
        </form>
    );
};

export default FeeBreakdownStep;
