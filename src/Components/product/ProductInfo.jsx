import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import ProductAddToCart from "./ProductDetailAddToCart";
import "./ProductInfo.css";

const ProductInfo = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${slug}/`);
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [slug]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-info-container">
      {/* Left side – image */}
      {/* <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div> */}

      {/* Right side – description and add-to-cart */}
      <div className="product-details">
        {/* <h2>{product.name}</h2>
        <p className="short-description">{product.short_description}</p>
        <div className="long-description">{product.description}</div> */}

        {/* Add to Cart Section */}
        <ProductAddToCart product={product} />
      </div>
    </div>
  );
};

export default ProductInfo;
