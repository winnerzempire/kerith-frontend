import React, { useState } from 'react';
import { Truck, Shield, RotateCcw } from 'lucide-react';
import AddToCartButton from '../cart/AddToCartButton';
import './ProductDetailAddToCart.css';

const ProductAddToCart = ({ product }) => {
  const [selectedOptions, setSelectedOptions] = useState({});

  // --- Product Option Presets (Optional) ---
  const productOptions = {
    color: ['Black', 'White', 'Silver'],
    storage: ['64GB', '128GB', '256GB'],
    warranty: ['1 Year', '2 Years', '3 Years'],
  };

  const handleOptionChange = (optionType, value) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionType]: value,
    }));
  };

  const calculateDiscount = () => {
    if (product.on_sale && product.original_price && product.price) {
      const discount = ((product.original_price - product.price) / product.original_price) * 100;
      return Math.round(discount);
    }
    return 0;
  };

  return (
    <div className="product-add-to-cart">
      {/* 💰 Price Section */}
      <div className="price-section">
        {product.on_sale ? (
          <>
            <div className="sale-price">KSh {product.price?.toLocaleString()}</div>
            <div className="original-price">KSh {product.original_price?.toLocaleString()}</div>
            <div className="sale-badge">Save {calculateDiscount()}%</div>
          </>
        ) : (
          <div className="current-price">KSh {product.price?.toLocaleString()}</div>
        )}
      </div>

      {/* ⭐ Key Features */}
      {product.short_description && (
        <div className="short-description-section">
          <h4>Key Features</h4>
          <ul>
            {product.short_description
              .split('.')
              .filter(point => point.trim())
              .map((point, index) => (
                <li key={index}>{point.trim()}</li>
              ))}
          </ul>
        </div>
      )}

      {/* 🎛️ Product Options */}
      <div className="product-options">
        {Object.entries(productOptions).map(([optionType, options]) => (
          <div key={optionType} className="option-group">
            <label className="option-label">
              {optionType.charAt(0).toUpperCase() + optionType.slice(1)}:
            </label>
            <div className="option-buttons">
              {options.map(option => (
                <button
                  key={option}
                  className={`option-btn ${selectedOptions[optionType] === option ? 'selected' : ''}`}
                  onClick={() => handleOptionChange(optionType, option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 🏷️ Stock Status */}
      <div className="stock-status">
        {product.stock > 0 ? (
          <span className="in-stock">✓ In Stock ({product.stock} available)</span>
        ) : (
          <span className="out-of-stock">✗ Out of Stock</span>
        )}
      </div>

      {/* 🛒 Add to Cart Button */}
      <div className="add-to-cart-section">
        <AddToCartButton product={product} variant="default" showQuantity />
      </div>

      {/* 🚚 Extra Info Section */}
      <div className="extra-info">
        <div className="info-item">
          <Truck size={18} />
          <span>Fast & reliable delivery</span>
        </div>
        <div className="info-item">
          <Shield size={18} />
          <span>Secure payment</span>
        </div>
        <div className="info-item">
          <RotateCcw size={18} />
          <span>7-day return policy</span>
        </div>
      </div>
    </div>
  );
};

export default ProductAddToCart;
