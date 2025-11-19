import React from 'react';
import { Plus, Minus, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES'
    }).format(typeof price === 'string' ? parseFloat(price) : price);
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    } else {
      removeFromCart(item.id);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const subtotal = parseFloat(item.price) * item.quantity;

  return (
    <div className="cart-item">
      {/* Product Image */}
      <div className="cart-item-image-container">
        {item.main_image ? (
          <img
            src={item.main_image}
            alt={item.name}
            className="cart-item-image"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className="cart-item-image-fallback">
          <ShoppingBag size={20} />
        </div>
      </div>

      {/* Product Details */}
      <div className="cart-item-details">
        <h4 className="cart-item-name">{item.name}</h4>
        
        {item.sku && (
          <div className="cart-item-sku">SKU: {item.sku}</div>
        )}

        <div className="cart-item-price">
          {formatPrice(item.price)} each
        </div>

        {/* Quantity Controls */}
        <div className="cart-item-controls">
          <div className="quantity-controls">
            <button
              onClick={handleDecrease}
              className="quantity-btn"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            
            <span className="quantity-display">
              {item.quantity}
            </span>
            
            <button
              onClick={handleIncrease}
              className="quantity-btn"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Subtotal */}
          <div className="cart-item-subtotal">
            Subtotal: {formatPrice(subtotal)}
          </div>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemove}
        className="cart-item-remove-btn"
        aria-label="Remove item from cart"
        title="Remove from cart"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default CartItem;