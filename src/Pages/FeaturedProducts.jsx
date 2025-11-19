import React from "react";
import ProductCard from "../Components/Comm/ProductCard";
import "./FeaturedProducts.css";

const FeaturedProducts = ({ products = [] }) => {
  // Filter only featured products
  const featured = products.filter(p => p.is_featured);

  if (!featured.length) {
    return null; // hide section if none are featured
  }

  return (
    <section className="featured-products">
      <div className="container">
        <div className="section-header">
          <h2>Featured Products</h2>
          <p>Our top picks, hand-selected for you</p>
        </div>

        <div className="featured-grid">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
