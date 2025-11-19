import React from "react";
import { Helmet } from "react-helmet-async";
import ProductGrid from "../Components/product/ProductGrid";
import useProducts from "../Hooks/useProducts";
import "./NewArrivals.css";

const NewArrivals = () => {
  const { products, loading, error } = useProducts({
    new_arrival: true,
    ordering: "-created_at",
  });

  return (
    <section className="new-arrivals-section" aria-labelledby="new-arrivals-heading">
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>New Arrivals | Kerith Office Technology</title>
        <meta
          name="description"
          content="Discover the latest printers, toners, and office technology at Kerith Office Technology. Fresh stock updated regularly for businesses across Kenya."
        />
        <meta
          name="keywords"
          content="new printers Kenya, latest toners Nairobi, office tech Kenya, new office equipment, Kerith Office Technology"
        />
        <meta property="og:title" content="New Arrivals | Kerith Office Technology" />
        <meta
          property="og:description"
          content="Explore our newest arrivals — top brands in printers, copiers, toners, and accessories. Shop online or visit us in Nairobi."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kerith.co.ke/new-arrivals" />
        <link rel="canonical" href="https://kerith.co.ke/new-arrivals" />
      </Helmet>

      <div className="newarrivalcontainer">
        <header className="new-arrivals-header">
          <h2 id="new-arrivals-heading" className="section-title">
            🆕 New Arrivals
          </h2>
          <p className="section-subtitle">
            Check out our latest stock — high-quality printers, toners, and accessories now available.
          </p>
        </header>

        {/* ✅ Product Grid */}
        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          columns={5}
        />

        {/* ✅ View All Link */}
        <div className="view-all-container">
          <a
            href="/products"
            className="view-all-btn"
            aria-label="View all available products at Kerith Office Technology"
          >
            View All →
          </a>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
