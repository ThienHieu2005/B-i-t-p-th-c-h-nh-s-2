import React from 'react';
import './QuantityPicker.css';

const QuantityPicker = ({ quantity, setQuantity, stock }) => {
  const increment = () => quantity < stock && setQuantity(quantity + 1);
  const decrement = () => quantity > 1 && setQuantity(quantity - 1);

  return (
    <div className="qty-picker-container">
      <label className="qty-label">Số lượng</label>
      <div className="qty-controls-wrapper">
        <div className="qty-controls">
          <button onClick={decrement}>-</button>
          <input type="number" value={quantity} readOnly />
          <button onClick={increment}>+</button>
        </div>
        <span className="qty-stock-text">{stock} sản phẩm có sẵn</span>
      </div>
    </div>
  );
};

export default QuantityPicker;