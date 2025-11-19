import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductInfo from "../Components/product/ProductInfo";
import ProductImages from "../Components/product/ProductImages";
import ProductTabs from "../Components/product/ProductTabs";
import "./ProductDetails.css";

const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        // ✅ Correct endpoint
        const res = await axios.get(`http://127.0.0.1:8000/api/products/${slug}/`);
        setProduct(res.data);
      } catch (err) {
        console.error("❌ Error fetching product:", err);
        setError("Failed to fetch product details.");
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchProduct();
  }, [slug]);

  if (loading) return <div className="loading">Loading product details...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!product) return <div>No product found.</div>;

  return (
    <div className="product-detail-container">
      {/* Product Images */}
      <ProductImages product={product} />
      
      {/* Product Info (Price, Add to Cart, Options) */}
      <ProductInfo product={product} />

      {/* Tabs (Description, Specs, Reviews) */}
      <ProductTabs product={product} />
    </div>
  );
};

export default ProductDetail;
