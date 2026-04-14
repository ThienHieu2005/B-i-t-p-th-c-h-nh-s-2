import React from 'react';
import './ProductImage.css';

const ProductImage = ({ src, alt }) => {
  return (
    <div className="image-viewer-box">
      <img src={src} alt={alt} className="image-main" />
    </div>
  );
};

export default ProductImage;