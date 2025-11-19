import React, { useState } from 'react';
import './ProductTabs.css';

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState('description');

  if (!product) {
    return (
      <div className="product-tabs-loading">
        <p>Loading product details...</p>
      </div>
    );
  }

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'description':
        return (
          <div className="tab-content">
            <h3>Product Description</h3>
            {product.description ? (
              <p>{product.description}</p>
            ) : (
              <p>No description available for this product.</p>
            )}
            {product.short_description && (
              <p className="short-description">{product.short_description}</p>
            )}
          </div>
        );

      case 'specifications':
        return (
          <div className="tab-content">
            <h3>Specifications</h3>
            {product.attributes && product.attributes.length > 0 ? (
              <table className="specs-table">
                <tbody>
                  {product.attributes.map((attr, index) => (
                    <tr key={index}>
                      <td className="spec-name">{attr.name}</td>
                      <td className="spec-value">{attr.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No specifications available.</p>
            )}
          </div>
        );

      case 'reviews':
        return (
          <div className="tab-content">
            <h3>Customer Reviews</h3>
            {product.reviews && product.reviews.length > 0 ? (
              <div className="reviews-list">
                {product.reviews.map((review) => (
                  <div key={review.id || Math.random()} className="review-item">
                    <div className="review-header">
                      <span className="reviewer">{review.user || 'Anonymous'}</span>
                      <div className="review-rating">
                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      </div>
                    </div>
                    {review.title && <h4 className="review-title">{review.title}</h4>}
                    {review.comment && <p className="review-comment">{review.comment}</p>}
                    <div className="review-meta">
                      <span className="review-date">
                        {review.created_at
                          ? new Date(review.created_at).toLocaleDateString()
                          : ''}
                      </span>
                      {review.verified_purchase && (
                        <span className="verified-badge">Verified Purchase</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-reviews">
                <p>No reviews yet. Be the first to review this product!</p>
                <button className="btn btn-primary">Write a Review</button>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="product-tabs">
      {/* Tab Headers */}
      <div className="tab-headers">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-header ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content-wrapper">{renderTabContent()}</div>
    </div>
  );
};

export default ProductTabs;
