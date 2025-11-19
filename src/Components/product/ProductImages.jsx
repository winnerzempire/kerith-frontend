import React, { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';
import './ProductImages.css';

const ProductImages = ({ product }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // ✅ Prevent crash if product is undefined or missing image fields
  if (!product || !product.main_image) {
    return null; // simply skip rendering until product is ready
  }

  const images = [
    product.main_image,
    ...(product.additional_images?.map(img => img.image) || [])
  ];

  const openZoom = (index) => {
    setSelectedImage(index);
    setIsZoomed(true);
  };

  const closeZoom = () => {
    setIsZoomed(false);
  };

  return (
    <div className="product-images">
      {/* Main Image */}
      <div
        className="main-image-container"
        onClick={() => openZoom(selectedImage)}
      >
        <img
          src={images[selectedImage]}
          alt={product.name || 'Product image'}
          className="main-image"
        />
        <div className="zoom-icon">
          <ZoomIn size={20} />
        </div>
      </div>

      {/* Thumbnail Gallery */}
      <div className="thumbnail-container">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Product view ${index + 1}`}
            className={`thumbnail ${
              index === selectedImage ? 'active' : ''
            }`}
            onClick={() => setSelectedImage(index)}
          />
        ))}
      </div>

      {/* Zoom Modal */}
      {isZoomed && (
        <div className="zoom-modal" onClick={closeZoom}>
          <div className="zoom-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeZoom}>
              <X size={24} />
            </button>
            <img
              src={images[selectedImage]}
              alt={product.name || 'Zoomed image'}
              className="zoomed-image"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductImages;
