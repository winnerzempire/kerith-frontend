import React, { useState } from 'react';
import { Smartphone, Wallet, ArrowRight, ArrowLeft, Lock, Check, Loader } from 'lucide-react';
import { orderAPI } from '../../services/api'; // Import your API service
import './PaymentMethod.css';

const PaymentMethod = ({ data, updateData, onNext, onBack, orderTotal }) => {
  const [selectedMethod, setSelectedMethod] = useState(data.paymentMethod || 'mpesa');
  const [phoneNumber, setPhoneNumber] = useState(data.mpesaPhone || '');
  const [isProcessing, setIsProcessing] = useState(false);
  const [mpesaStage, setMpesaStage] = useState('input'); // 'input', 'processing', 'success', 'failed'
  const [error, setError] = useState('');
  const [mpesaReference, setMpesaReference] = useState('');

  const paymentMethods = [
    {
      id: 'mpesa',
      name: 'M-Pesa',
      icon: <Smartphone size={24} />,
      description: 'Pay instantly via M-Pesa',
      instructions: 'Enter your M-Pesa registered phone number to receive a payment prompt',
      popular: true
    },
    {
      id: 'cash',
      name: 'Cash on Delivery',
      icon: <Wallet size={24} />,
      description: 'Pay when you receive your order',
      instructions: 'Pay with cash when your order is delivered to your doorstep',
      note: 'Available for orders under KSh 50,000'
    }
  ];

  const validatePhoneNumber = (phone) => {
    // Kenyan phone number validation
    const cleaned = phone.replace(/\D/g, '');
    if (!cleaned) return 'Phone number is required';
    if (cleaned.length !== 9) {
      return 'Please enter a valid 9-digit Kenyan phone number';
    }
    if (!cleaned.startsWith('7')) {
      return 'Kenyan numbers start with 7 (e.g., 712345678)';
    }
    return '';
  };

  const formatPhoneForAPI = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    return `254${cleaned}`; // Convert to 254 format for API
  };

  const handlePhoneChange = (value) => {
    const formatted = value.replace(/\D/g, '').slice(0, 9); // Limit to 9 digits
    setPhoneNumber(formatted);
    setError('');
  };

  const initiateMpesaPayment = async () => {
    const phoneError = validatePhoneNumber(phoneNumber);
    if (phoneError) {
      setError(phoneError);
      return;
    }

    setIsProcessing(true);
    setMpesaStage('processing');
    setError('');

    try {
      const formattedPhone = formatPhoneForAPI(phoneNumber);
      
      // Use your orderAPI service instead of direct fetch
      const result = await orderAPI.initiateMpesaPayment({
        phoneNumber: formattedPhone,
        amount: orderTotal,
        accountReference: `KerithTech-${Date.now()}`
      });

      if (result.success) {
        // M-Pesa prompt sent successfully
        setMpesaStage('success');
        setMpesaReference(result.referenceCode);
        
        updateData({ 
          paymentMethod: 'mpesa',
          mpesaPhone: formattedPhone,
          mpesaReference: result.referenceCode
        });
        
        // Start polling for payment status
        if (result.checkoutRequestID) {
          pollMpesaStatus(result.checkoutRequestID);
        } else {
          // If no polling, wait and proceed
          setTimeout(() => {
            onNext();
          }, 2000);
        }
        
      } else {
        throw new Error(result.message || 'Failed to initiate M-Pesa payment');
      }

    } catch (err) {
      setMpesaStage('failed');
      setError(
        err.response?.data?.message || 
        err.message || 
        'An error occurred while processing your payment. Please try again.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const pollMpesaStatus = async (checkoutRequestID) => {
    const maxAttempts = 30; // 2.5 minutes maximum (30 * 5 seconds)
    let attempts = 0;

    const checkStatus = async () => {
      try {
        const response = await orderAPI.checkMpesaStatus(checkoutRequestID);
        
        if (response.status === 'paid' || response.success) {
          // Payment successful, proceed to next step
          setMpesaStage('success');
          setTimeout(() => {
            onNext();
          }, 1000);
          return;
        } else if (response.status === 'failed' || response.status === 'cancelled') {
          setMpesaStage('failed');
          setError('Payment was cancelled or failed. Please try again.');
          return;
        }

        attempts++;
        if (attempts < maxAttempts) {
          // Check again after 5 seconds
          setTimeout(checkStatus, 5000);
        } else {
          setMpesaStage('failed');
          setError('Payment timeout. Please check your phone and try again.');
        }
      } catch (error) {
        console.error('Error checking M-Pesa status:', error);
        attempts++;
        if (attempts < maxAttempts) {
          setTimeout(checkStatus, 5000);
        } else {
          setMpesaStage('failed');
          setError('Unable to verify payment status. Please contact support.');
        }
      }
    };

    // Start polling after 5 seconds
    setTimeout(checkStatus, 5000);
  };

  const handleMethodChange = (methodId) => {
    setSelectedMethod(methodId);
    updateData({ paymentMethod: methodId });
    setError('');
    setMpesaStage('input');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (selectedMethod === 'mpesa') {
      initiateMpesaPayment();
    } else if (selectedMethod === 'cash') {
      updateData({ paymentMethod: 'cash' });
      onNext();
    }
  };

  const getSelectedMethod = () => {
    return paymentMethods.find(method => method.id === selectedMethod);
  };

  const renderMpesaContent = () => {
    switch (mpesaStage) {
      case 'input':
        return (
          <div className="mpesa-input-section">
            <div className="form-group">
              <label htmlFor="mpesaPhone" className="form-label">
                <Smartphone size={18} />
                M-Pesa Phone Number *
              </label>
              <div className="phone-input-container">
                <span className="phone-prefix">+254</span>
                <input
                  type="tel"
                  id="mpesaPhone"
                  value={phoneNumber}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  className={`form-input phone-input ${error ? 'error' : ''}`}
                  placeholder="712345678"
                  maxLength="9"
                  disabled={isProcessing}
                />
              </div>
              {error && <span className="error-message">{error}</span>}
              <div className="input-help">
                Enter your M-Pesa registered phone number (without +254)
              </div>
            </div>

            <button
              type="button"
              className="mpesa-pay-btn"
              onClick={initiateMpesaPayment}
              disabled={isProcessing || !phoneNumber}
            >
              {isProcessing ? (
                <>
                  <Loader size={20} className="spinner" />
                  Initiating Payment...
                </>
              ) : (
                <>
                  <Lock size={20} />
                  Pay with M-Pesa - KSh {orderTotal?.toLocaleString()}
                </>
              )}
            </button>
          </div>
        );

      case 'processing':
        return (
          <div className="mpesa-processing">
            <div className="processing-spinner">
              <Loader size={48} className="spinner" />
            </div>
            <h4>Waiting for M-Pesa Prompt</h4>
            <p>Please check your phone and enter your M-Pesa PIN when prompted</p>
            <div className="processing-steps">
              <div className="processing-step active">
                <span className="step-number">1</span>
                <span className="step-text">Payment initiated</span>
              </div>
              <div className="processing-step active">
                <span className="step-number">2</span>
                <span className="step-text">M-Pesa prompt sent</span>
              </div>
              <div className="processing-step">
                <span className="step-number">3</span>
                <span className="step-text">Payment confirmed</span>
              </div>
            </div>
            <div className="processing-details">
              <p><strong>Amount:</strong> KSh {orderTotal?.toLocaleString()}</p>
              <p><strong>Phone:</strong> +254{phoneNumber}</p>
            </div>
          </div>
        );

      case 'success':
        return (
          <div className="mpesa-success">
            <div className="success-icon">✅</div>
            <h4>Payment Initiated Successfully!</h4>
            <p>Please complete the payment on your phone to proceed with your order</p>
            <div className="success-details">
              <p><strong>Phone:</strong> +254{phoneNumber}</p>
              <p><strong>Amount:</strong> KSh {orderTotal?.toLocaleString()}</p>
              {mpesaReference && <p><strong>Reference:</strong> {mpesaReference}</p>}
            </div>
            <div className="success-note">
              <p>You will be redirected automatically once payment is confirmed...</p>
            </div>
          </div>
        );

      case 'failed':
        return (
          <div className="mpesa-failed">
            <div className="failed-icon">❌</div>
            <h4>Payment Failed</h4>
            <p>{error}</p>
            <div className="failed-actions">
              <button
                className="retry-btn"
                onClick={() => setMpesaStage('input')}
              >
                Try Again
              </button>
              <button
                className="change-method-btn"
                onClick={() => handleMethodChange('cash')}
              >
                Use Cash on Delivery Instead
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderCashContent = () => (
    <div className="cash-content">
      <div className="cash-instructions">
        <div className="cash-icon">💵</div>
        <div className="cash-info">
          <h4>Cash on Delivery</h4>
          <p>You will pay with cash when your order is delivered. Our delivery agent will provide you with a receipt.</p>
          <div className="order-total-display">
            <strong>Amount to pay on delivery: KSh {orderTotal?.toLocaleString()}</strong>
          </div>
          <ul className="cash-features">
            <li>✓ No online payment required</li>
            <li>✓ Pay when you receive your items</li>
            <li>✓ Get instant receipt</li>
            <li>✓ Available for orders under KSh 50,000</li>
          </ul>
          {orderTotal > 50000 && (
            <div className="cash-warning">
              <strong>Note:</strong> Cash on Delivery is not available for orders over KSh 50,000
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const isCashAvailable = orderTotal <= 50000;

  return (
    <div className="payment-method">
      <div className="form-header">
        <h2>Payment Method</h2>
        <p>Choose how you want to pay for your order</p>
      </div>

      <form onSubmit={handleSubmit} className="payment-form">
        {/* Payment Method Selection */}
        <div className="payment-options">
          {paymentMethods.map((method) => {
            const isDisabled = method.id === 'cash' && !isCashAvailable;
            return (
              <label key={method.id} className={`payment-option ${isDisabled ? 'disabled' : ''}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={selectedMethod === method.id}
                  onChange={() => !isDisabled && handleMethodChange(method.id)}
                  className="payment-input"
                  disabled={isProcessing || isDisabled}
                />
                <span className="payment-checkmark"></span>
                
                <div className="payment-content">
                  <div className="payment-icon">{method.icon}</div>
                  <div className="payment-info">
                    <div className="payment-header">
                      <span className="payment-name">{method.name}</span>
                      {method.popular && <span className="popular-badge">Most Popular</span>}
                      {isDisabled && <span className="unavailable-badge">Not Available</span>}
                    </div>
                    <span className="payment-description">{method.description}</span>
                    {isDisabled && (
                      <span className="unavailable-reason">
                        Not available for orders over KSh 50,000
                      </span>
                    )}
                  </div>
                </div>

                {selectedMethod === method.id && (
                  <Check size={20} className="selected-indicator" />
                )}
              </label>
            );
          })}
        </div>

        {/* Payment Method Content */}
        <div className="payment-content-area">
          {selectedMethod === 'mpesa' && renderMpesaContent()}
          {selectedMethod === 'cash' && renderCashContent()}
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onBack}
            disabled={isProcessing}
          >
            <ArrowLeft size={20} />
            Back to Shipping
          </button>
          
          {selectedMethod === 'cash' && isCashAvailable && (
            <button
              type="submit"
              className="submit-btn active"
              disabled={isProcessing}
            >
              Continue to Review
              <ArrowRight size={20} />
            </button>
          )}
        </div>

        {/* Security Notice */}
        <div className="security-notice">
          <div className="lock-icon">🔒</div>
          <div className="security-text">
            <strong>Your payment is secure</strong>
            <span>All transactions are encrypted and secure</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PaymentMethod;