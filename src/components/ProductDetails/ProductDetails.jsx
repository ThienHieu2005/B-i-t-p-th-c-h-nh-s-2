import React, { useState } from 'react';
import QuantityPicker from '../QuantityPicker/QuantityPicker';
import './ProductDetails.css';

const ProductDetails = ({ product }) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="details-container">
      <h1 className="details-title">{product.title}</h1>
      <p className="details-meta">
        Hãng: <span className="highlight-blue">{product.brand}</span> • Danh mục: <span className="highlight-blue">{product.category}</span>
      </p>
      
      <div className="details-price-row">
        <span className="price-now">{product.price.toLocaleString()} ₫</span>
        <span className="price-old">{product.oldPrice.toLocaleString()} ₫</span>
      </div>

      <p className="details-desc">{product.description}</p>

      <QuantityPicker quantity={quantity} setQuantity={setQuantity} stock={product.stock} />

      <div className="details-actions">
        <button className="btn-cart">
            <span className="icon">🛒</span> Thêm vào giỏ
        </button>
        <button className="btn-buy">Mua ngay</button>
      </div>
    </div>
  );
};

export default ProductDetails;