import React from "react";
import { Helmet } from "react-helmet-async";
import useProducts from "../Hooks/useProducts";
import ProductList from "./ProductList";
import FeaturedProducts from "./FeaturedProducts";
import FeaturedCategories from "../Components/product/FeaturedCategories";
import Brands from "../Components/product/Brands";
import PromoSection from "../Components/Layout/PromoSection";
import Hero from "../Components/Layout/Hero";
import NewArrivals from "./NewArrivals";
import LoadingSpinner from "../Components/Comm/LoadingSpiner";

const Home = () => {
  const { products: featuredProducts, loading: featuredLoading } = useProducts({ featured: true });
  const { products: newArrivals, loading: arrivalsLoading } = useProducts({ new_arrivals: true });

  return (
    <div className="home-page">
      {/* ================= META TAGS ================= */}
      <Helmet>
        <title>Kerith Office Technologies | Printers, Toners & Office Supplies</title>
        <meta
          name="description"
          content="Kerith Office Technologies provides high-quality printers, toners, and office equipment in Kenya. Shop reliable brands and enjoy fast delivery across the country."
        />
        <meta
          name="keywords"
          content="Kerith Office Technologies, printers in Kenya, toner cartridges, office supplies, Canon, HP, Epson, Ricoh, Brother, affordable printers, printer repairs"
        />
        <meta name="author" content="Kerith Office Technologies" />
        <link rel="canonical" href="https://kerithofficetech.co.ke/" />

        {/* Open Graph for social media */}
        <meta property="og:title" content="Kerith Office Technologies | Printers & Toners in Kenya" />
        <meta
          property="og:description"
          content="Explore top-quality printers, toners, and office supplies from trusted brands. Available at Kerith Office Technologies, Kenya."
        />
        <meta property="og:image" content="/images/og-banner.jpg" />
        <meta property="og:url" content="https://kerithofficetech.co.ke/" />
        <meta property="og:type" content="website" />

        {/* Twitter Meta */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Kerith Office Technologies | Printers & Toners in Kenya" />
        <meta
          name="twitter:description"
          content="Shop printers, toners, and office supplies at Kerith Office Technologies. Quality products. Reliable delivery."
        />
        <meta name="twitter:image" content="/images/og-banner.jpg" />
      </Helmet>

      {/* ================= PAGE CONTENT ================= */}
      <Hero />

      <section aria-label="Promotions and Special Offers">
        <PromoSection />
      </section>

      <section aria-label="Product Listings">
        <ProductList />
      </section>

      <section className="new-arrivals-section" aria-label="New Arrivals">
        {arrivalsLoading ? <LoadingSpinner /> : <NewArrivals />}
      </section>

      {/* <section className="featured-products-section" aria-label="Featured Products">
        <h2 className="section-title">⭐ Featured Products</h2>
        {featuredLoading ? <LoadingSpinner /> : <FeaturedProducts products={featuredProducts} />}
      </section> */}

      <section aria-label="Browse by Category">
        <FeaturedCategories />
      </section>

      <section aria-label="Top Brands Available">
        <Brands />
      </section>
    </div>
  );
};

export default Home;
