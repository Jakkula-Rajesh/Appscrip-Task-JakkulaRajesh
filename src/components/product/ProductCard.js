import React from 'react';
import '../../styles/ProductCard.css';

const ProductCard = ({ 
  product, 
  onAddToCart = () => {}, 
  isWishlisted = false, 
  onToggleWishlist = () => {} 
}) => {
  return (
    <div className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
      <div className="product-image">
        <img src={product.image} alt={product.title} />
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => onToggleWishlist(product)}
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          {isWishlisted ? '❤️' : '🤍'}
        </button>
        {!product.inStock && <div className="stock-badge">Out of Stock</div>}
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-price">
          <span className="current-price">${product.price}</span>
          {product.oldPrice && (
            <span className="old-price">${product.oldPrice}</span>
          )}
        </div>
        <div className="product-meta">
          <div className="product-info-top">
            <span className="product-rating">★ {product.rating?.rate || '4.5'}</span>
            <span className="product-verified">✓ Verified</span>
          </div>
          <div className="product-colors">
            {product.colors.map(color => (
              <span 
                key={color}
                className="color-dot"
                style={{ backgroundColor: color }}
                title={color.charAt(0).toUpperCase() + color.slice(1)}
              />
            ))}
          </div>
        </div>
        <div className="product-actions">
          <button 
            className="add-to-cart" 
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;