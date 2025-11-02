import React from 'react';
import '../../styles/Header.css';

const Header = ({ onSearch = () => {}, cartCount = 0, onOpenCart = () => {}, onOpenTrackOrder = () => {} }) => {
  const [searchValue, setSearchValue] = React.useState('');
  
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearch(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchValue);
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-top-left">
          <button className="language-btn">English</button>
          <button className="currency-btn">USD</button>
        </div>
        <div className="header-top-right">
          <nav>
            <ul>
              <li><a href="/">Help</a></li>
              <li><a href="/">Contact Us</a></li>
              <li><button className="track-order-btn" onClick={onOpenTrackOrder}>Track Order</button></li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="header-main">
        <div className="logo">LOGO</div>
        <form className="search-bar" onSubmit={handleSubmit}>
          <input 
            type="search" 
            placeholder="Search products, categories..." 
            value={searchValue}
            onChange={handleSearch} 
            aria-label="Search products"
          />
          <button type="submit" className="search-btn" aria-label="Search">
            🔍
          </button>
        </form>
        <div className="header-actions">
          <button className="wishlist-btn" aria-label="Wishlist">❤</button>
          <button className="cart-btn" onClick={onOpenCart} aria-label="Open cart">🛒
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <button className="account-btn" aria-label="Account">👤</button>
        </div>
      </div>
      <nav className="main-nav">
        <ul>
          <li><a href="/">SHOP</a></li>
          <li><a href="/">SKILLS</a></li>
          <li><a href="/">STORIES</a></li>
          <li><a href="/">ABOUT</a></li>
          <li><a href="/">CONTACT US</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;