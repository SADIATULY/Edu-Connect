import { useState } from 'react';
import { Wallet, ArrowLeft, Check, AlertCircle, Clock } from 'lucide-react';

const PaymentStep = ({ formData, onPrevious, onPaymentComplete }) => {
    const [selectedMethod, setSelectedMethod] = useState('');
    const [paymentDetails, setPaymentDetails] = useState({
        // Mobile Banking
        mobileNumber: '',
        transactionId: '',

        // Card Payment
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',

        // Bank Transfer
        bankName: '',
        accountNumber: '',
        accountName: '',
        transferReference: '',
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    const totalAmount = formData.totalFee || 0;

    const paymentMethods = [
        {
            id: 'bkash',
            name: 'bKash',
            icon: '💸',
            type: 'mobile',
            description: 'Pay with bKash mobile wallet',
            color: '#E2136E',
            instructions: 'Dial *247# or use bKash app to make payment',
            merchantNumber: '01XXXXXXXXX'
        },
        {
            id: 'nagad',
            name: 'Nagad',
            icon: '📱',
            type: 'mobile',
            description: 'Pay with Nagad mobile wallet',
            color: '#F05025',
            instructions: 'Dial *167# or use Nagad app to make payment',
            merchantNumber: '01XXXXXXXXX'
        },
        {
            id: 'rocket',
            name: 'Rocket',
            icon: '🚀',
            type: 'mobile',
            description: 'Pay with Dutch-Bangla Rocket',
            color: '#8B3A96',
            instructions: 'Dial *322# or use Rocket app to make payment',
            merchantNumber: '01XXXXXXXXX'
        },
        {
            id: 'card',
            name: 'Credit/Debit Card',
            icon: '💳',
            type: 'card',
            description: 'Pay with Visa, Mastercard, or Amex',
            color: '#1E40AF',
            instructions: 'Enter your card details securely'
        },
        {
            id: 'bank',
            name: 'Bank Transfer',
            icon: '🏦',
            type: 'bank',
            description: 'Direct bank transfer',
            color: '#059669',
            instructions: 'Transfer to our bank account and provide reference',
            accountDetails: {
                bankName: 'ABC Bank Limited',
                accountName: 'EduConnect Services',
                accountNumber: '1234567890123',
                branch: 'Dhaka Main Branch',
                routingNumber: '123456789'
            }
        }
    ];

    const handleInputChange = (field, value) => {
        setPaymentDetails(prev => ({
            ...prev,
            [field]: value
        }));
        // Clear error for this field
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: ''
            }));
        }
    };

    const validateMobilePayment = () => {
        const newErrors = {};

        if (!paymentDetails.mobileNumber) {
            newErrors.mobileNumber = 'Mobile number is required';
        } else if (!/^01[3-9]\d{8}$/.test(paymentDetails.mobileNumber)) {
            newErrors.mobileNumber = 'Invalid Bangladesh mobile number';
        }

        if (!paymentDetails.transactionId) {
            newErrors.transactionId = 'Transaction ID is required';
        } else if (paymentDetails.transactionId.length < 8) {
            newErrors.transactionId = 'Transaction ID must be at least 8 characters';
        }

        return newErrors;
    };

    const validateCardPayment = () => {
        const newErrors = {};

        if (!paymentDetails.cardNumber) {
            newErrors.cardNumber = 'Card number is required';
        } else if (!/^\d{16}$/.test(paymentDetails.cardNumber.replace(/\s/g, ''))) {
            newErrors.cardNumber = 'Invalid card number';
        }

        if (!paymentDetails.cardName) {
            newErrors.cardName = 'Cardholder name is required';
        }

        if (!paymentDetails.expiryDate) {
            newErrors.expiryDate = 'Expiry date is required';
        } else if (!/^\d{2}\/\d{2}$/.test(paymentDetails.expiryDate)) {
            newErrors.expiryDate = 'Format: MM/YY';
        }

        if (!paymentDetails.cvv) {
            newErrors.cvv = 'CVV is required';
        } else if (!/^\d{3,4}$/.test(paymentDetails.cvv)) {
            newErrors.cvv = 'Invalid CVV';
        }

        return newErrors;
    };

    const validateBankTransfer = () => {
        const newErrors = {};

        if (!paymentDetails.bankName) {
            newErrors.bankName = 'Bank name is required';
        }

        if (!paymentDetails.accountNumber) {
            newErrors.accountNumber = 'Account number is required';
        }

        if (!paymentDetails.accountName) {
            newErrors.accountName = 'Account holder name is required';
        }

        if (!paymentDetails.transferReference) {
            newErrors.transferReference = 'Transfer reference is required';
        }

        return newErrors;
    };

    const handlePayment = async (e) => {
        e.preventDefault();

        // Validate based on payment method
        let validationErrors = {};
        const method = paymentMethods.find(m => m.id === selectedMethod);

        if (method.type === 'mobile') {
            validationErrors = validateMobilePayment();
        } else if (method.type === 'card') {
            validationErrors = validateCardPayment();
        } else if (method.type === 'bank') {
            validationErrors = validateBankTransfer();
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setIsProcessing(true);

        try {
            // Simulate API call to process payment
            await new Promise(resolve => setTimeout(resolve, 2500));

            // In production, call your backend API here
            // const response = await fetch('/api/payments/process', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({
            //         applicationId: formData.applicationId,
            //         amount: totalAmount,
            //         method: selectedMethod,
            //         details: paymentDetails
            //     })
            // });

            const paymentData = {
                paymentId: `PAY-${Date.now().toString().slice(-8)}`,
                transactionId: paymentDetails.transactionId || `TXN-${Date.now()}`,
                method: selectedMethod,
                amount: totalAmount,
                status: 'Completed',
                timestamp: new Date().toISOString()
            };

            onPaymentComplete(paymentData);

        } catch (error) {
            setErrors({ general: 'Payment processing failed. Please try again.' });
        } finally {
            setIsProcessing(false);
        }
    };

    const renderPaymentForm = () => {
        const method = paymentMethods.find(m => m.id === selectedMethod);
        if (!method) return null;

        if (method.type === 'mobile') {
            return (
                <div className="payment-form">
                    <div className="payment-instructions">
                        <Clock className="instruction-icon" />
                        <div>
                            <h4>Payment Instructions:</h4>
                            <ol>
                                <li>{method.instructions}</li>
                                <li>Send <strong>৳{totalAmount}</strong> to: <strong>{method.merchantNumber}</strong></li>
                                <li>Complete the payment and enter the Transaction ID below</li>
                            </ol>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Your Mobile Number *</label>
                        <input
                            type="tel"
                            className={`form-input ${errors.mobileNumber ? 'error' : ''}`}
                            placeholder="01712345678"
                            value={paymentDetails.mobileNumber}
                            onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                            maxLength="11"
                        />
                        {errors.mobileNumber && (
                            <span className="error-message">{errors.mobileNumber}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Transaction ID *</label>
                        <input
                            type="text"
                            className={`form-input ${errors.transactionId ? 'error' : ''}`}
                            placeholder="Enter transaction ID from SMS"
                            value={paymentDetails.transactionId}
                            onChange={(e) => handleInputChange('transactionId', e.target.value)}
                        />
                        {errors.transactionId && (
                            <span className="error-message">{errors.transactionId}</span>
                        )}
                        <small className="form-hint">You will receive this via SMS after payment</small>
                    </div>
                </div>
            );
        }

        if (method.type === 'card') {
            return (
                <div className="payment-form">
                    <div className="form-group">
                        <label className="form-label">Card Number *</label>
                        <input
                            type="text"
                            className={`form-input ${errors.cardNumber ? 'error' : ''}`}
                            placeholder="1234 5678 9012 3456"
                            value={paymentDetails.cardNumber}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
                                handleInputChange('cardNumber', value);
                            }}
                            maxLength="19"
                        />
                        {errors.cardNumber && (
                            <span className="error-message">{errors.cardNumber}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Cardholder Name *</label>
                        <input
                            type="text"
                            className={`form-input ${errors.cardName ? 'error' : ''}`}
                            placeholder="Name as on card"
                            value={paymentDetails.cardName}
                            onChange={(e) => handleInputChange('cardName', e.target.value)}
                        />
                        {errors.cardName && (
                            <span className="error-message">{errors.cardName}</span>
                        )}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Expiry Date *</label>
                            <input
                                type="text"
                                className={`form-input ${errors.expiryDate ? 'error' : ''}`}
                                placeholder="MM/YY"
                                value={paymentDetails.expiryDate}
                                onChange={(e) => {
                                    let value = e.target.value.replace(/\D/g, '');
                                    if (value.length >= 2) {
                                        value = value.slice(0, 2) + '/' + value.slice(2, 4);
                                    }
                                    handleInputChange('expiryDate', value);
                                }}
                                maxLength="5"
                            />
                            {errors.expiryDate && (
                                <span className="error-message">{errors.expiryDate}</span>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="form-label">CVV *</label>
                            <input
                                type="password"
                                className={`form-input ${errors.cvv ? 'error' : ''}`}
                                placeholder="123"
                                value={paymentDetails.cvv}
                                onChange={(e) => handleInputChange('cvv', e.target.value.replace(/\D/g, ''))}
                                maxLength="4"
                            />
                            {errors.cvv && (
                                <span className="error-message">{errors.cvv}</span>
                            )}
                        </div>
                    </div>

                    <div className="security-badge">
                        <Check className="security-icon" />
                        <span>Your payment is secured with 256-bit SSL encryption</span>
                    </div>
                </div>
            );
        }

        if (method.type === 'bank') {
            return (
                <div className="payment-form">
                    <div className="bank-details-box">
                        <h4>Bank Account Details</h4>
                        <div className="bank-info">
                            <p><strong>Bank Name:</strong> {method.accountDetails.bankName}</p>
                            <p><strong>Account Name:</strong> {method.accountDetails.accountName}</p>
                            <p><strong>Account Number:</strong> {method.accountDetails.accountNumber}</p>
                            <p><strong>Branch:</strong> {method.accountDetails.branch}</p>
                            <p><strong>Routing Number:</strong> {method.accountDetails.routingNumber}</p>
                            <p><strong>Amount:</strong> <span className="highlight">৳{totalAmount}</span></p>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Your Bank Name *</label>
                        <input
                            type="text"
                            className={`form-input ${errors.bankName ? 'error' : ''}`}
                            placeholder="Enter your bank name"
                            value={paymentDetails.bankName}
                            onChange={(e) => handleInputChange('bankName', e.target.value)}
                        />
                        {errors.bankName && (
                            <span className="error-message">{errors.bankName}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Your Account Number *</label>
                        <input
                            type="text"
                            className={`form-input ${errors.accountNumber ? 'error' : ''}`}
                            placeholder="Enter your account number"
                            value={paymentDetails.accountNumber}
                            onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                        />
                        {errors.accountNumber && (
                            <span className="error-message">{errors.accountNumber}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Account Holder Name *</label>
                        <input
                            type="text"
                            className={`form-input ${errors.accountName ? 'error' : ''}`}
                            placeholder="Enter account holder name"
                            value={paymentDetails.accountName}
                            onChange={(e) => handleInputChange('accountName', e.target.value)}
                        />
                        {errors.accountName && (
                            <span className="error-message">{errors.accountName}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Transfer Reference Number *</label>
                        <input
                            type="text"
                            className={`form-input ${errors.transferReference ? 'error' : ''}`}
                            placeholder="Enter reference number from receipt"
                            value={paymentDetails.transferReference}
                            onChange={(e) => handleInputChange('transferReference', e.target.value)}
                        />
                        {errors.transferReference && (
                            <span className="error-message">{errors.transferReference}</span>
                        )}
                        <small className="form-hint">Found on your bank transfer receipt</small>
                    </div>
                </div>
            );
        }
    };

    return (
        <div className="payment-step">
            <div className="payment-header">
                <h2 className="section-title">
                    <Wallet className="section-icon" />
                    Payment
                </h2>
                <p className="section-description">
                    Complete your payment to confirm your admission application
                </p>
            </div>

            {/* Amount Summary */}
            <div className="payment-summary">
                <div className="summary-row">
                    <span>Service Fee</span>
                    <span>৳{formData.serviceFee || 100}</span>
                </div>
                <div className="summary-row">
                    <span>Application Fee</span>
                    <span>৳{formData.admissionFee || 0}</span>
                </div>
                <div className="summary-total">
                    <span>Total Amount</span>
                    <span className="total-amount">৳{totalAmount}</span>
                </div>
            </div>

            {/* Payment Methods */}
            <div className="payment-methods">
                <h3 className="payment-methods-title">Select Payment Method</h3>
                <div className="payment-methods-grid">
                    {paymentMethods.map((method) => (
                        <button
                            key={method.id}
                            type="button"
                            className={`payment-method-card ${selectedMethod === method.id ? 'selected' : ''}`}
                            onClick={() => setSelectedMethod(method.id)}
                            style={{ '--method-color': method.color }}
                        >
                            <div className="method-icon">{method.icon}</div>
                            <div className="method-info">
                                <h4>{method.name}</h4>
                                <p>{method.description}</p>
                            </div>
                            {selectedMethod === method.id && (
                                <Check className="selected-icon" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Payment Form */}
            {selectedMethod && (
                <form onSubmit={handlePayment} className="payment-form-container">
                    {renderPaymentForm()}

                    {errors.general && (
                        <div className="error-alert">
                            <AlertCircle className="alert-icon" />
                            <span>{errors.general}</span>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="form-actions">
                        <button
                            type="button"
                            onClick={onPrevious}
                            className="btn btn-secondary btn-lg"
                            disabled={isProcessing}
                        >
                            <ArrowLeft className="btn-icon-left" />
                            Previous Step
                        </button>
                        <button
                            type="submit"
                            className="btn btn-success btn-lg"
                            disabled={isProcessing}
                        >
                            {isProcessing ? (
                                <>
                                    <div className="spinner-small"></div>
                                    Processing Payment...
                                </>
                            ) : (
                                <>
                                    <Check className="btn-icon-left" />
                                    Complete Payment
                                </>
                            )}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default PaymentStep;
