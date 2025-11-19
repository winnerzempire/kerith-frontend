import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Truck, Shield, RotateCcw } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './OrderSummary.css';

const OrderSummary = ({ items, showCheckoutDetails = false, className = '' }) => {
  const { getCartTotal, getCartItemsCount } = useCart(); // these are values now
  const navigate = useNavigate();

  const totalPrice = getCartTotal || 0;   // ✅ use value
  const totalItems = getCartItemsCount || 0; // ✅ use value

  const calculateOrderTotals = () => {
    const subtotal = totalPrice;
    const shipping = subtotal >= 5000 ? 0 : 300;
    const tax = Math.round(subtotal * 0.16);
    const total = subtotal + shipping + tax;

    return { subtotal, shipping, tax, total };
  };

  const totals = calculateOrderTotals();

  const handleProceedToCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className={`order-summary ${className}`}>
      <div className="summary-header">
        <h3>Order Summary</h3>
        {showCheckoutDetails && (
          <span className="items-count">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </span>
        )}
      </div>

      <div className="items-section">
        <h4>Items in Order</h4>
        <div className="items-list">
          {items.map((item) => (
            <div key={item.id} className="order-item">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
                <span className="item-quantity">{item.quantity}</span>
              </div>

              <div className="item-details">
                <Link to={`/product/${item.slug}`} className="item-name">
                  {item.name}
                </Link>
                <div className="item-price">
                  KSh {(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="totals-section">
        <h4>Order Total</h4>
        <div className="totals-list">
          <div className="total-row">
            <span>Subtotal ({totalItems} items)</span>
            <span>KSh {totals.subtotal.toLocaleString()}</span>
          </div>

          <div className="total-row">
            <span>Shipping</span>
            <span className={totals.shipping === 0 ? 'free-shipping' : ''}>
              {totals.shipping === 0 ? 'FREE' : `KSh ${totals.shipping.toLocaleString()}`}
            </span>
          </div>

          <div className="total-row">
            <span>Tax (16% VAT)</span>
            <span>KSh {totals.tax.toLocaleString()}</span>
          </div>

          <div className="total-divider"></div>

          <div className="total-row grand-total">
            <span>Total</span>
            <span>KSh {totals.total.toLocaleString()}</span>
          </div>
        </div>

        {!showCheckoutDetails && (
          <button className="proceed-checkout-btn" onClick={handleProceedToCheckout}>
            Proceed to Checkout
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderSummary;
