import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import OrderSummary from '../Components/checkout/OrderSummary';
import './CartPage.css';

const CartPage = () => {
  const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, newQuantity);
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  // 🧹 Removed handleProceedToCheckout (OrderSummary handles it internally)

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <ShoppingBag size={64} />
            </div>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <button 
              className="continue-shopping-btn"
              onClick={handleContinueShopping}
            >
              <ArrowLeft size={20} />
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        {/* Page Header */}
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <p>{totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart</p>
        </div>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items-section">
            <div className="cart-items-header">
              <h2>Cart Items</h2>
              <button 
                className="clear-cart-btn"
                onClick={clearCart}
              >
                <Trash2 size={16} />
                Clear Cart
              </button>
            </div>

            <div className="cart-items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  {/* Product Image */}
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  {/* Item Details */}
                  <div className="item-details">
                    <h3 className="item-name">
                      <Link to={`/product/${item.slug}`}>
                        {item.name}
                      </Link>
                    </h3>
                    <p className="item-price">KSh {item.price.toLocaleString()}</p>
                    
                    {/* Quantity Controls */}
                    <div className="quantity-controls">
                      <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="quantity-display">{item.quantity}</span>
                      <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Item Total & Remove */}
                  <div className="item-actions">
                    <div className="item-total">
                      KSh {(item.price * item.quantity).toLocaleString()}
                    </div>
                    <button
                      className="remove-item-btn"
                      onClick={() => handleRemoveItem(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ✅ Show checkout button by setting showCheckoutDetails to false */}
          <OrderSummary 
            items={items} 
            showCheckoutDetails={false}
          />
        </div>
      </div>
    </div>
  );
};

export default CartPage;
