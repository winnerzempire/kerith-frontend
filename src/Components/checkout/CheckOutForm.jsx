import React, { useState } from 'react';
import { Mail, Phone, User, ArrowRight } from 'lucide-react';
import './CheckoutForm.css';

const CheckoutForm = ({ data, updateData, onNext }) => {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'email':
        if (!value) {
          newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = 'Please enter a valid email address';
        } else {
          delete newErrors.email;
        }
        break;

      case 'phone':
        if (!value) {
          newErrors.phone = 'Phone number is required';
        } else if (!/^\+?[\d\s-()]{10,}$/.test(value.replace(/\s/g, ''))) {
          newErrors.phone = 'Please enter a valid phone number';
        } else {
          delete newErrors.phone;
        }
        break;

      case 'firstName':
        if (!value) {
          newErrors.firstName = 'First name is required';
        } else if (value.length < 2) {
          newErrors.firstName = 'First name must be at least 2 characters';
        } else {
          delete newErrors.firstName;
        }
        break;

      case 'lastName':
        if (!value) {
          newErrors.lastName = 'Last name is required';
        } else if (value.length < 2) {
          newErrors.lastName = 'Last name must be at least 2 characters';
        } else {
          delete newErrors.lastName;
        }
        break;

      default:
        break;
    }

    return newErrors;
  };

  const handleChange = (field, value) => {
    updateData({ [field]: value });
    
    // Validate field if it's been touched
    if (touched[field]) {
      setErrors(validateField(field, value));
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    setErrors(validateField(field, data[field]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = {
      email: true,
      phone: true,
      firstName: true,
      lastName: true
    };
    setTouched(allTouched);

    // Validate all fields
    const newErrors = {
      ...validateField('email', data.email),
      ...validateField('phone', data.phone),
      ...validateField('firstName', data.firstName),
      ...validateField('lastName', data.lastName)
    };

    setErrors(newErrors);

    // If no errors, proceed to next step
    if (Object.keys(newErrors).length === 0) {
      onNext();
    }
  };

  const isFormValid = () => {
    return (
      data.email &&
      data.phone &&
      data.firstName &&
      data.lastName &&
      Object.keys(errors).length === 0
    );
  };

  return (
    <div className="checkout-form">
      <div className="form-header">
        <h2>Contact Information</h2>
        <p>We'll use this to send you order updates and receipts</p>
      </div>

      <form onSubmit={handleSubmit} className="contact-form">
        {/* Email Field */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            <Mail size={18} />
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            className={`form-input ${errors.email ? 'error' : ''} ${touched.email && !errors.email ? 'valid' : ''}`}
            placeholder="your.email@example.com"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        {/* Phone Field */}
        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            <Phone size={18} />
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            value={data.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            className={`form-input ${errors.phone ? 'error' : ''} ${touched.phone && !errors.phone ? 'valid' : ''}`}
            placeholder="+254 712 345 678"
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
          <div className="input-help">
            We'll send order updates via SMS
          </div>
        </div>

        {/* Name Fields - Side by Side */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName" className="form-label">
              <User size={18} />
              First Name *
            </label>
            <input
              type="text"
              id="firstName"
              value={data.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              onBlur={() => handleBlur('firstName')}
              className={`form-input ${errors.firstName ? 'error' : ''} ${touched.firstName && !errors.firstName ? 'valid' : ''}`}
              placeholder="John"
            />
            {errors.firstName && <span className="error-message">{errors.firstName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="lastName" className="form-label">
              <User size={18} />
              Last Name *
            </label>
            <input
              type="text"
              id="lastName"
              value={data.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              onBlur={() => handleBlur('lastName')}
              className={`form-input ${errors.lastName ? 'error' : ''} ${touched.lastName && !errors.lastName ? 'valid' : ''}`}
              placeholder="Doe"
            />
            {errors.lastName && <span className="error-message">{errors.lastName}</span>}
          </div>
        </div>

        {/* Marketing Consent */}
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              className="checkbox-input"
              defaultChecked
            />
            <span className="checkmark"></span>
            <span className="checkbox-text">
              Email me with news and offers from Kerith Technology
            </span>
          </label>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button
            type="submit"
            className={`submit-btn ${isFormValid() ? 'active' : ''}`}
            disabled={!isFormValid()}
          >
            Continue to Shipping
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Security Notice */}
        <div className="security-notice">
          <div className="lock-icon">🔒</div>
          <div className="security-text">
            <strong>Your information is secure</strong>
            <span>We use encryption to protect your personal data</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;