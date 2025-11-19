import React, { useState } from 'react';
import { ShoppingCart, Check, Loader2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './AddToCart.css';

const AddToCart = ({ product, size = 'medium', showIcon = true, className = '' }) => {
  const { addToCart, items } = useCart();
  const [status, setStatus] = useState('idle'); // idle | adding | added

  // Handle missing id field
  const productId = product.id || product._id;
  const isInCart = items.some(item => item.id === productId);

  const handleAddToCart = async () => {
    if (!product.in_stock || status === 'adding') return;

    setStatus('adding');
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      addToCart({ ...product, id: productId });
      setStatus('added');
      setTimeout(() => setStatus('idle'), 2000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      setStatus('idle');
    }
  };

  const getButtonText = () => {
    if (!product.in_stock) return 'Out of Stock';
    if (status === 'adding') return 'Adding...';
    if (status === 'added') return 'Added!';
    if (isInCart) return 'Add More';
    return 'Add to Cart';
  };

  const getButtonIcon = () => {
    if (status === 'adding') return <Loader2 size={16} className="animate-spin" />;
    if (status === 'added') return <Check size={16} />;
    return showIcon ? <ShoppingCart size={16} /> : null;
  };

  const sizeClasses = {
    small: 'add-to-cart-btn-small',
    medium: 'add-to-cart-btn-medium',
    large: 'add-to-cart-btn-large',
  };

  return (
    <button
      className={`add-to-cart-btn 
        ${sizeClasses[size]} 
        ${!product.in_stock ? 'out-of-stock' : ''} 
        ${status === 'added' ? 'added' : ''} 
        ${className}`}
      onClick={handleAddToCart}
      disabled={!product.in_stock || status === 'adding'}
      title={!product.in_stock ? 'This product is currently out of stock' : 'Add to cart'}
    >
      <span className="btn-icon">{getButtonIcon()}</span>
      <span className="btn-text">{getButtonText()}</span>
    </button>
  );
};

export default AddToCart;
