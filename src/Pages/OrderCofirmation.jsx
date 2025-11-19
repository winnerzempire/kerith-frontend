import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Check, Download, ShoppingBag, Truck, MessageCircle, Home, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();

  // Get order data from navigation state or use mock data for demo
  const orderData = location.state || generateMockOrderData();

  React.useEffect(() => {
    // Clear cart when order is confirmed
    clearCart();
  }, [clearCart]);

  const handleContinueShopping = () => {
    navigate('/products');
  };

  const handleTrackOrder = () => {
    // Navigate to order tracking page (to be built)
    navigate('/orders');
  };

  const handleDownloadInvoice = () => {
    // Generate and download invoice PDF
    generateInvoice(orderData);
  };

  // Mock function to generate order data for demo
  function generateMockOrderData() {
    return {
      orderNumber: 'KT' + Date.now(),
      orderDate: new Date().toLocaleDateString(),
      customer: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+254712345678'
      },
      shippingAddress: {
        address: '123 Main Street',
        city: 'Nairobi',
        state: 'Nairobi County',
        zipCode: '00100',
        country: 'Kenya'
      },
      paymentMethod: 'mpesa',
      items: [
        {
          id: 1,
          name: 'iPhone 15 Pro',
          price: 145000,
          quantity: 1,
          image: '/images/iphone15.jpg'
        },
        {
          id: 2,
          name: 'AirPods Pro',
          price: 25000,
          quantity: 1,
          image: '/images/airpods.jpg'
        }
      ],
      totals: {
        subtotal: 170000,
        shipping: 0,
        tax: 27200,
        total: 197200
      },
      estimatedDelivery: '3-5 business days'
    };
  }

  // Mock function to generate invoice
  function generateInvoice(orderData) {
    alert('Invoice download functionality would be implemented here!');
    // In real implementation, this would generate a PDF
  }

  return (
    <div className="order-confirmation">
      <div className="container">
        {/* Success Header */}
        <div className="confirmation-header">
          <div className="success-animation">
            <div className="success-circle">
              <Check size={48} />
            </div>
          </div>
          <h1>Order Confirmed!</h1>
          <p className="order-number">Order #: {orderData.orderNumber}</p>
          <p className="confirmation-message">
            Thank you for your purchase! We've sent a confirmation email to {orderData.customer.email}
          </p>
        </div>

        <div className="confirmation-layout">
          {/* Order Details */}
          <div className="order-details-section">
            {/* Order Summary */}
            <div className="order-summary-card">
              <h3>Order Summary</h3>
              <div className="order-items">
                {orderData.items.map((item) => (
                  <div key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} className="item-image" />
                    <div className="item-details">
                      <h4 className="item-name">{item.name}</h4>
                      <p className="item-quantity">Qty: {item.quantity}</p>
                    </div>
                    <div className="item-total">
                      KSh {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-totals">
                <div className="total-row">
                  <span>Subtotal</span>
                  <span>KSh {orderData.totals.subtotal.toLocaleString()}</span>
                </div>
                <div className="total-row">
                  <span>Shipping</span>
                  <span className="free-shipping">
                    {orderData.totals.shipping === 0 ? 'FREE' : `KSh ${orderData.totals.shipping.toLocaleString()}`}
                  </span>
                </div>
                <div className="total-row">
                  <span>Tax (16% VAT)</span>
                  <span>KSh {orderData.totals.tax.toLocaleString()}</span>
                </div>
                <div className="total-divider"></div>
                <div className="total-row grand-total">
                  <span>Total</span>
                  <span>KSh {orderData.totals.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Shipping Information */}
            <div className="shipping-info-card">
              <h3>Shipping Information</h3>
              <div className="shipping-details">
                <div className="address-section">
                  <h4>Delivery Address</h4>
                  <p>{orderData.shippingAddress.address}</p>
                  <p>
                    {orderData.shippingAddress.city}, {orderData.shippingAddress.state} {orderData.shippingAddress.zipCode}
                  </p>
                  <p>{orderData.shippingAddress.country}</p>
                </div>
                <div className="delivery-section">
                  <h4>Estimated Delivery</h4>
                  <p className="delivery-date">{orderData.estimatedDelivery}</p>
                  <p className="delivery-note">We'll send you tracking information once your order ships</p>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="payment-info-card">
              <h3>Payment Information</h3>
              <div className="payment-details">
                <div className="payment-method">
                  <strong>Payment Method:</strong>
                  <span className="method-badge">
                    {orderData.paymentMethod === 'mpesa' ? 'M-Pesa' : 
                     orderData.paymentMethod === 'card' ? 'Credit/Debit Card' : 
                     'Cash on Delivery'}
                  </span>
                </div>
                <div className="payment-status">
                  <strong>Status:</strong>
                  <span className="status-badge paid">Paid</span>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps Sidebar */}
          <div className="next-steps-sidebar">
            {/* Action Cards */}
            <div className="action-card">
              <div className="action-icon">
                <Truck size={24} />
              </div>
              <div className="action-content">
                <h4>Track Your Order</h4>
                <p>Get real-time updates on your delivery</p>
                <button className="action-btn" onClick={handleTrackOrder}>
                  Track Order
                </button>
              </div>
            </div>

            <div className="action-card">
              <div className="action-icon">
                <Download size={24} />
              </div>
              <div className="action-content">
                <h4>Download Invoice</h4>
                <p>Get a copy of your receipt for records</p>
                <button className="action-btn secondary" onClick={handleDownloadInvoice}>
                  Download PDF
                </button>
              </div>
            </div>

            <div className="action-card">
              <div className="action-icon">
                <MessageCircle size={24} />
              </div>
              <div className="action-content">
                <h4>Need Help?</h4>
                <p>Our support team is here to assist you</p>
                <div className="contact-info">
                  <p>📞 +254 727 735 633</p>
                  <p>✉️ kerithofficetechltd@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <h4>What's Next?</h4>
              <div className="timeline">
                <div className="timeline-step current">
                  <div className="step-indicator"></div>
                  <div className="step-content">
                    <strong>Order Confirmed</strong>
                    <span>We've received your order</span>
                  </div>
                </div>
                <div className="timeline-step">
                  <div className="step-indicator"></div>
                  <div className="step-content">
                    <strong>Processing</strong>
                    <span>Preparing your items</span>
                  </div>
                </div>
                <div className="timeline-step">
                  <div className="step-indicator"></div>
                  <div className="step-content">
                    <strong>Shipped</strong>
                    <span>On its way to you</span>
                  </div>
                </div>
                <div className="timeline-step">
                  <div className="step-indicator"></div>
                  <div className="step-content">
                    <strong>Delivered</strong>
                    <span>Expected in 3-5 days</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Continue Shopping */}
            <div className="continue-shopping-card">
              <ShoppingBag size={32} />
              <h4>Continue Shopping</h4>
              <p>Discover more great products</p>
              <button className="primary-btn" onClick={handleContinueShopping}>
                <ShoppingCart size={20} />
                Back to Store
              </button>
              <Link to="/" className="home-link">
                <Home size={16} />
                Go to Homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;