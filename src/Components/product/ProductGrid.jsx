import React from 'react';
import ProductCard from '../Comm/ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ products, onAddToWishlist, loading = false, columns = 4 }) => {
  
  if (loading) {
    return (
      <div className="product-grid loading">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="product-card skeleton">
            <div className="skeleton-image"></div>
            <div className="skeleton-content">
              <div className="skeleton-title"></div>
              <div className="skeleton-price"></div>
              <div className="skeleton-rating"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="product-grid-empty">
        <div className="empty-state">
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`product-grid grid-cols-${columns}`}>
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onAddToWishlist={onAddToWishlist} 
        />
      ))}
    </div>
  );
};

export default ProductGrid;
