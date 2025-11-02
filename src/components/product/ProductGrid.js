import React from 'react';
import ProductCard from './ProductCard';
import '../../styles/ProductGrid.css';

const ProductGrid = ({ 
  products, 
  onAddToCart = () => {}, 
  wishlistItems = [], 
  onToggleWishlist = () => {} 
}) => {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onAddToCart={onAddToCart}
          isWishlisted={wishlistItems.some(item => item.id === product.id)}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </div>
  );
};

export default ProductGrid;