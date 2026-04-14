import React from 'react';
import ProductImage from '../../components/ProductImage/ProductImage';
import ProductDetails from '../../components/ProductDetails/ProductDetails';
import './ProductPage.css';

const ProductPage = () => {
  const productData = {
    title: "Gaming PC Core i9 RTX 4090",
    brand: "ASUS",
    category: "PC/Desktop",
    price: 79000000,
    oldPrice: 85000000,
    description: "PC gaming cao cấp với CPU Intel Core i9-13900K, GPU RTX 4090, RAM 32GB DDR5, SSD 2TB NVMe",
    stock: 5,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop" 
  };

  return (
    <div className="page-container">
      <div className="product-layout-card">
        <ProductImage src={productData.image} alt={productData.title} />
        <ProductDetails product={productData} />
      </div>
    </div>
  );
};

export default ProductPage;