import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Eye, TrendingUp, Award, Clock } from 'lucide-react';
import AddToCart from '../cart/AddToCart';
import './ProductCard.css';

const ProductCard = ({ product, onAddToWishlist }) => {

  const formatPrice = (price) => {
    if (!price) return 'KSh 0';
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES'
    }).format(typeof price === 'string' ? parseFloat(price) : price);
  };

  const renderStars = (rating) => {
    const numericRating = typeof rating === 'string' ? parseFloat(rating) : rating;
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={14}
        className={index < numericRating ? 'star filled' : 'star'}
        fill={index < numericRating ? '#ffc107' : 'none'}
      />
    ));
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <Link to={`/product/${product.slug || product.id}`} className="product-image-link">
          {product.main_image ? (
            <img
              src={product.main_image}
              alt={product.name}
              className="product-image"
              loading="lazy"
            />
          ) : (
            <div className="image-fallback">
              <span>No Image</span>
            </div>
          )}
        </Link>

        <div className="product-badges">
          {product.featured && <span className="badge badge-featured"><Award size={12}/>Featured</span>}
          {product.best_seller && <span className="badge badge-best-seller"><TrendingUp size={12}/>Best Seller</span>}
          {product.new_arrival && <span className="badge badge-new"><Clock size={12}/>New</span>}
          {product.on_sale && <span className="badge badge-sale">Sale</span>}
        </div>

        <div className="product-actions">
          <button className="action-btn wishlist-btn" onClick={() => onAddToWishlist && onAddToWishlist(product)}>
            <Heart size={18} />
          </button>
          <button className="action-btn quick-view-btn">
            <Eye size={18} />
          </button>
        </div>

        {!product.in_stock && <div className="out-of-stock-overlay"><span>Out of Stock</span></div>}
      </div>

      <div className="product-info">
        {product.sku && <div className="product-sku">SKU: {product.sku}</div>}
        <Link to={`/product/${product.slug || product.id}`} className="product-name"><h3>{product.name}</h3></Link>
        {product.short_description && <div className="product-short-description">{product.short_description}</div>}
        {product.average_rating > 0 && (
          <div className="product-rating">
            <div className="stars">{renderStars(product.average_rating)}</div>
            <span className="rating-count">({product.review_count || 0})</span>
          </div>
        )}
        <div className="product-price">
          {product.compare_price && parseFloat(product.compare_price) > parseFloat(product.price) ? (
            <>
              <span className="current-price">{formatPrice(product.price)}</span>
              <span className="original-price">{formatPrice(product.compare_price)}</span>
              {product.discount_percentage > 0 && <span className="discount-badge">-{Math.round(product.discount_percentage)}%</span>}
            </>
          ) : (
            <span className="current-price">{formatPrice(product.price)}</span>
          )}
        </div>
        <AddToCart product={product} size="medium" showIcon={true} />
      </div>
    </div>
  );
};

export default ProductCard;
