import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderAPI, productAPI, authAPI } from '../services/api'; // Import from your api.js
import CheckoutForm from '../Components/checkout/CheckoutForm';
import ShippingForm from '../Components/checkout/ShippingForm';
import PaymentMethod from '../Components/checkout/PaymentMethod';
import OrderSummary from '../Components/checkout/OrderSummary';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const [checkoutData, setCheckoutData] = useState({
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Kenya',
    paymentMethod: 'mpesa',
    mpesaPhone: '',
    notes: ''
  });

  const updateCheckoutData = (updates) => {
    setCheckoutData(prev => ({ ...prev, ...updates }));
    setError('');
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  // Format data for your Django API
  const formatOrderData = () => {
    const totals = calculateOrderTotals();
    
    return {
      customer: {
        email: checkoutData.email,
        phone: checkoutData.phone,
        first_name: checkoutData.firstName,
        last_name: checkoutData.lastName,
      },
      shipping_address: {
        address: checkoutData.address,
        apartment: checkoutData.apartment || '',
        city: checkoutData.city,
        state: checkoutData.state,
        zip_code: checkoutData.zipCode,
        country: checkoutData.country,
      },
      payment_method: checkoutData.paymentMethod,
      items: items.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
        product_name: item.name, // Include for receipt
      })),
      totals: {
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        tax: totals.tax,
        total: totals.total,
      },
      notes: checkoutData.notes || '',
      mpesa_phone: checkoutData.paymentMethod === 'mpesa' ? checkoutData.mpesaPhone : null,
    };
  };

  const handleSubmitOrder = async () => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    setError('');

    try {
      // 1. Format order data for your API
      const orderData = formatOrderData();
      
      // 2. Create order in backend using your orderAPI
      const orderResponse = await orderAPI.createOrder(orderData);
      
      if (orderResponse.success) {
        const orderNumber = orderResponse.order.order_number;
        
        // 3. If M-Pesa payment, initiate payment
        if (checkoutData.paymentMethod === 'mpesa') {
          const mpesaResponse = await orderAPI.initiateMpesaPayment({
            order_id: orderResponse.order.id,
            phone_number: checkoutData.mpesaPhone,
            amount: calculateOrderTotal(),
          });
          
          if (mpesaResponse.success) {
            // M-Pesa payment initiated successfully
            clearCart();
            navigate('/order-confirmation', { 
              state: { 
                orderNumber,
                orderData: orderResponse.order,
                mpesaReference: mpesaResponse.reference_code,
                items,
                total: calculateOrderTotal()
              }
            });
          } else {
            throw new Error(mpesaResponse.message || 'M-Pesa payment failed');
          }
        } else {
          // For cash on delivery, just proceed
          clearCart();
          navigate('/order-confirmation', { 
            state: { 
              orderNumber,
              orderData: orderResponse.order,
              items,
              total: calculateOrderTotal()
            }
          });
        }
      } else {
        throw new Error(orderResponse.message || 'Failed to create order');
      }
      
    } catch (error) {
      console.error('Order submission error:', error);
      setError(
        error.response?.data?.message || 
        error.message || 
        'There was an error processing your order. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateOrderTotals = () => {
    const subtotal = totalPrice;
    const shipping = subtotal >= 5000 ? 0 : 300;
    const tax = Math.round(subtotal * 0.16);
    const total = subtotal + shipping + tax;
    return { subtotal, shipping, tax, total };
  };

  const calculateOrderTotal = () => {
    const totals = calculateOrderTotals();
    return totals.total;
  };

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="empty-cart-redirect">
            <h2>Your cart is empty</h2>
            <p>Please add some items to your cart before checking out.</p>
            <button 
              onClick={() => navigate('/products')}
              className="continue-shopping-btn"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        {/* Checkout Header */}
        <div className="checkout-header">
          <h1>Checkout</h1>
          <div className="checkout-steps">
            {[1, 2, 3, 4].map(step => (
              <div key={step} className={`step ${currentStep >= step ? 'active' : ''}`}>
                <span className="step-number">{step}</span>
                <span className="step-label">
                  {step === 1 ? 'Information' : step === 2 ? 'Shipping' : step === 3 ? 'Payment' : 'Review'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="error-banner">
            <div className="error-content">
              <span className="error-icon">⚠️</span>
              <span>{error}</span>
            </div>
          </div>
        )}

        <div className="checkout-layout">
          {/* Checkout Forms */}
          <div className="checkout-forms">
            {/* Step 1: Customer Information */}
            {currentStep === 1 && (
              <CheckoutForm
                data={checkoutData}
                updateData={updateCheckoutData}
                onNext={nextStep}
              />
            )}

            {/* Step 2: Shipping Address */}
            {currentStep === 2 && (
              <ShippingForm
                data={checkoutData}
                updateData={updateCheckoutData}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {/* Step 3: Payment Method */}
            {currentStep === 3 && (
              <PaymentMethod
                data={checkoutData}
                updateData={updateCheckoutData}
                onNext={nextStep}
                onBack={prevStep}
                orderTotal={calculateOrderTotal()}
              />
            )}

            {/* Step 4: Order Review */}
            {currentStep === 4 && (
              <div className="review-step">
                <div className="step-header">
                  <h2>Review Your Order</h2>
                  <p>Please review your information before placing your order</p>
                </div>

                {/* Order Summary */}
                <div className="review-section">
                  <h3>Order Details</h3>
                  <OrderSummary items={items} />
                </div>

                {/* Customer Information Review */}
                <div className="review-section">
                  <h3>Contact Information</h3>
                  <div className="review-info">
                    <p><strong>Email:</strong> {checkoutData.email}</p>
                    <p><strong>Phone:</strong> {checkoutData.phone}</p>
                    <p><strong>Name:</strong> {checkoutData.firstName} {checkoutData.lastName}</p>
                  </div>
                </div>

                {/* Shipping Address Review */}
                <div className="review-section">
                  <h3>Shipping Address</h3>
                  <div className="review-info">
                    <p>{checkoutData.address}</p>
                    {checkoutData.apartment && <p>{checkoutData.apartment}</p>}
                    <p>{checkoutData.city}, {checkoutData.state} {checkoutData.zipCode}</p>
                    <p>{checkoutData.country}</p>
                  </div>
                </div>

                {/* Payment Method Review */}
                <div className="review-section">
                  <h3>Payment Method</h3>
                  <div className="review-info">
                    <p>
                      <strong>
                        {checkoutData.paymentMethod === 'mpesa' ? 
                         `M-Pesa (${checkoutData.mpesaPhone})` : 
                         'Cash on Delivery'}
                      </strong>
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="checkout-actions">
                  <button 
                    className="btn-secondary"
                    onClick={prevStep}
                    disabled={isSubmitting}
                  >
                    Back to Payment
                  </button>
                  <button 
                    className="btn-primary"
                    onClick={handleSubmitOrder}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="spinner"></div>
                        Processing Order...
                      </>
                    ) : (
                      `Place Order - KSh ${calculateOrderTotal().toLocaleString()}`
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="checkout-summary">
            <OrderSummary 
              items={items} 
              showCheckoutDetails={true}
              className="compact"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;