import React, { useState } from 'react';
import { MapPin, Home, Building, Navigation, ArrowRight, ArrowLeft } from 'lucide-react';
import './ShippingForm.css';

const ShippingForm = ({ data, updateData, onNext, onBack }) => {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Kenyan counties
  const kenyanCounties = [
    'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika', 'Malindi', 'Kitale',
    'Kakamega', 'Kisii', 'Garissa', 'Nyeri', 'Meru', 'Embu', 'Machakos', 'Kitui'
  ];

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'address':
        if (!value) {
          newErrors.address = 'Street address is required';
        } else if (value.length < 5) {
          newErrors.address = 'Please enter a complete address';
        } else {
          delete newErrors.address;
        }
        break;

      case 'city':
        if (!value) {
          newErrors.city = 'City is required';
        } else if (value.length < 2) {
          newErrors.city = 'Please enter a valid city name';
        } else {
          delete newErrors.city;
        }
        break;

      case 'state':
        if (!value) {
          newErrors.state = 'County is required';
        } else {
          delete newErrors.state;
        }
        break;

      case 'zipCode':
        if (!value) {
          newErrors.zipCode = 'Postal code is required';
        } else if (!/^\d{5}$/.test(value)) {
          newErrors.zipCode = 'Please enter a valid 5-digit postal code';
        } else {
          delete newErrors.zipCode;
        }
        break;

      default:
        break;
    }

    return newErrors;
  };

  const handleChange = (field, value) => {
    updateData({ [field]: value });
    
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
    
    const allTouched = {
      address: true,
      apartment: true,
      city: true,
      state: true,
      zipCode: true
    };
    setTouched(allTouched);

    const newErrors = {
      ...validateField('address', data.address),
      ...validateField('city', data.city),
      ...validateField('state', data.state),
      ...validateField('zipCode', data.zipCode)
    };

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onNext();
    }
  };

  const isFormValid = () => {
    return (
      data.address &&
      data.city &&
      data.state &&
      data.zipCode &&
      Object.keys(errors).length === 0
    );
  };

  return (
    <div className="shipping-form">
      <div className="form-header">
        <h2>Shipping Address</h2>
        <p>Where should we deliver your order?</p>
      </div>

      <form onSubmit={handleSubmit} className="shipping-address-form">
        {/* Address Line 1 */}
        <div className="form-group">
          <label htmlFor="address" className="form-label">
            <MapPin size={18} />
            Street Address *
          </label>
          <input
            type="text"
            id="address"
            value={data.address}
            onChange={(e) => handleChange('address', e.target.value)}
            onBlur={() => handleBlur('address')}
            className={`form-input ${errors.address ? 'error' : ''}`}
            placeholder="123 Main Street"
          />
          {errors.address && <span className="error-message">{errors.address}</span>}
        </div>

        {/* Apartment/Unit */}
        <div className="form-group">
          <label htmlFor="apartment" className="form-label">
            <Home size={18} />
            Apartment, Suite, Unit (Optional)
          </label>
          <input
            type="text"
            id="apartment"
            value={data.apartment}
            onChange={(e) => handleChange('apartment', e.target.value)}
            onBlur={() => handleBlur('apartment')}
            className="form-input"
            placeholder="Apt 4B, Building C"
          />
        </div>

        {/* City, County, Postal Code */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="city" className="form-label">
              <Building size={18} />
              City *
            </label>
            <input
              type="text"
              id="city"
              value={data.city}
              onChange={(e) => handleChange('city', e.target.value)}
              onBlur={() => handleBlur('city')}
              className={`form-input ${errors.city ? 'error' : ''}`}
              placeholder="Nairobi"
            />
            {errors.city && <span className="error-message">{errors.city}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="state" className="form-label">
              <Navigation size={18} />
              County *
            </label>
            <select
              id="state"
              value={data.state}
              onChange={(e) => handleChange('state', e.target.value)}
              onBlur={() => handleBlur('state')}
              className={`form-input ${errors.state ? 'error' : ''}`}
            >
              <option value="">Select County</option>
              {kenyanCounties.map(county => (
                <option key={county} value={county}>
                  {county}
                </option>
              ))}
            </select>
            {errors.state && <span className="error-message">{errors.state}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="zipCode" className="form-label">
            📮
            Postal Code *
          </label>
          <input
            type="text"
            id="zipCode"
            value={data.zipCode}
            onChange={(e) => handleChange('zipCode', e.target.value.replace(/\D/g, '').slice(0, 5))}
            onBlur={() => handleBlur('zipCode')}
            className={`form-input ${errors.zipCode ? 'error' : ''}`}
            placeholder="00100"
            maxLength="5"
          />
          {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
        </div>

        {/* Country (Fixed for Kenya) */}
        <div className="form-group">
          <label htmlFor="country" className="form-label">
            🇰🇪
            Country
          </label>
          <input
            type="text"
            id="country"
            value="Kenya"
            disabled
            className="form-input disabled"
          />
          <div className="input-help">
            We currently ship within Kenya only
          </div>
        </div>

        {/* Shipping Method */}
        <div className="shipping-methods">
          <h4>Shipping Method</h4>
          <div className="method-options">
            <label className="method-option">
              <input
                type="radio"
                name="shipping"
                value="standard"
                defaultChecked
                className="method-input"
              />
              <span className="method-checkmark"></span>
              <div className="method-info">
                <span className="method-name">Standard Delivery</span>
                <span className="method-duration">3-5 business days</span>
              </div>
              <span className="method-price">Free</span>
            </label>

            <label className="method-option">
              <input
                type="radio"
                name="shipping"
                value="express"
                className="method-input"
              />
            </label>
          </div>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onBack}
          >
            <ArrowLeft size={20} />
            Back to Information
          </button>
          <button
            type="submit"
            className={`submit-btn ${isFormValid() ? 'active' : ''}`}
            disabled={!isFormValid()}
          >
            Continue to Payment
            <ArrowRight size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ShippingForm;