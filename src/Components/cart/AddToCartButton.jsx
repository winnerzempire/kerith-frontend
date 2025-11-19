import React, { useState } from 'react';
import { ShoppingCart, Check, Plus, Minus, Loader2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './AddToCartButton.css';

const AddToCartButton = ({ product, variant = 'default', showQuantity = false }) => {
  const [status, setStatus] = useState('idle'); // idle | adding | added
  const [quantity, setQuantity] = useState(1);

  const { addToCart, isInCart, getItemQuantity, updateQuantity } = useCart();

  const isProductInCart = isInCart(product.id);
  const currentQuantity = getItemQuantity(product.id);

  const handleAddToCart = async () => {
    if (status === 'adding' || !product.stock) return;

    setStatus('adding');
    await new Promise(resolve => setTimeout(resolve, 500)); // simulate delay

    addToCart(product, quantity);
    setStatus('added');

    setTimeout(() => {
      setStatus('idle');
      setQuantity(1);
    }, 2000);
  };

  const handleIncrement = () => {
    if (quantity < (product.stock || 10)) setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  const handleQuantityChange = e => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 1 && value <= (product.stock || 10)) setQuantity(value);
  };

  const getButtonClass = () => {
    const base = 'add-to-cart-btn';
    const variantClass = `add-to-cart-${variant}`;
    const state = status !== 'idle' ? status : '';
    return `${base} ${variantClass} ${state}`.trim();
  };

  if (product.stock === 0) {
    return (
      <button className="add-to-cart-btn out-of-stock" disabled>
        Out of Stock
      </button>
    );
  }

  return (
    <div className="add-to-cart-container">
      {showQuantity && (
        <div className="quantity-selector">
          <button
            className="quantity-btn"
            onClick={handleDecrement}
            disabled={quantity <= 1 || status === 'adding'}
            aria-label="Decrease quantity"
          >
            <Minus size={16} />
          </button>
          <input
            type="number"
            min=""
            max={product.stock || 10}
            value={quantity}
            onChange={handleQuantityChange}
            className="quantity-input"
          />
          <button
            className="quantity-btn"
            onClick={handleIncrement}
            disabled={quantity >= (product.stock || 10) || status === 'adding'}
            aria-label="Increase quantity"
          >
            <Plus size={16} />
          </button>
        </div>
      )}

      <button
        className={getButtonClass()}
        onClick={handleAddToCart}
        disabled={status === 'adding' || status === 'added'}
        aria-label={status === 'added' ? 'Product added to cart' : `Add ${product.name} to cart`}
      >
        {status === 'adding' ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Adding...
          </>
        ) : status === 'added' ? (
          <>
            <Check size={20} />
            Added!
          </>
        ) : (
          <>
            <ShoppingCart size={20} />
            {variant === 'small' ? 'Add' : 'Add to Cart'}
            {isProductInCart && currentQuantity > 0 && ` (${currentQuantity})`}
          </>
        )}
      </button>
    </div>
  );
};

export default AddToCartButton;
