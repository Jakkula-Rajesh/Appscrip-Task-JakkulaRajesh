import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet';
import Header from './components/layout/Header';
import Filters from './components/layout/Filters';
import ProductGrid from './components/product/ProductGrid';
import Cart from './components/layout/Cart';
import TrackOrder from './components/layout/TrackOrder';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ categories: [], prices: [], colors: [], sizes: [] });

  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);
  const [wishlistItems, setWishlistItems] = useState([]);

  // Additional mock products (none currently)
  const additionalProducts = [];

  // Load products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        // Combine API products with additional products
        const allProducts = [...response.data, ...additionalProducts];
        
        // Add stock status, colors, and map categories to match our UI
        const productsWithStock = allProducts.map(p => ({
          ...p,
          // Mark some specific products as out of stock
          inStock: ![3, 8, 20].includes(p.id),
          category: mapCategory(p.category),
          // Assign colors based on product characteristics
          colors: assignProductColors(p)
        }));
        setProducts(productsWithStock);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch products');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Load cart and wishlist from localStorage
  useEffect(() => {
    try {
      const cartRaw = localStorage.getItem('plp_cart');
      if (cartRaw) setCartItems(JSON.parse(cartRaw));
      
      const wishlistRaw = localStorage.getItem('plp_wishlist');
      if (wishlistRaw) setWishlistItems(JSON.parse(wishlistRaw));
    } catch (e) {
      // ignore
    }
  }, []);

  // Persist cart and wishlist
  useEffect(() => {
    localStorage.setItem('plp_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('plp_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const handleSearch = (q) => {
    setSearchQuery(q || '');
  };

  const handleFilterChange = (f) => {
    setFilters(f);
  };

  const addToCart = (product) => {
    setCartItems(prev => [...prev, product]);
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(p => p.id !== id));
  };

  const toggleWishlist = (product) => {
    setWishlistItems(prev => {
      const isInWishlist = prev.some(item => item.id === product.id);
      if (isInWishlist) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleCheckout = () => {
    // For demo, we'll clear cart and show a fake order id
    setCartItems([]);
    setCartOpen(false);
    alert('Thank you! Your order has been placed. Order ID: ORD-12345');
  };

  const filteredProducts = useMemo(() => {
    let list = products.slice();
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(p => {
        // Search in title, category, and description
        const titleMatch = p.title.toLowerCase().includes(q);
        const categoryMatch = p.category.toLowerCase().includes(q);
        const descriptionMatch = p.description.toLowerCase().includes(q);
        
        // If search term has multiple words, check if all words are present
        if (q.includes(' ')) {
          const searchWords = q.split(' ');
          const productText = `${p.title} ${p.category} ${p.description}`.toLowerCase();
          return searchWords.every(word => productText.includes(word));
        }
        
        // Return true if any field matches
        return titleMatch || categoryMatch || descriptionMatch;
      });
    }

    // categories filter - using mapped categories
    if (filters.categories && filters.categories.length > 0) {
      list = list.filter(p => filters.categories.includes(p.category));
    }

    // price ranges mapping with improved range handling
    if (filters.prices && filters.prices.length > 0) {
      const ranges = filters.prices.map(r => {
        if (r === '100+') return [100, Infinity];
        const [min, max] = r.split('-').map(x => Number(x));
        return [min, max];
      });
      list = list.filter(p => ranges.some(([min, max]) => p.price >= min && p.price <= max));
    }

    // Filter by stock status
    if (filters.stockStatus && filters.stockStatus.length > 0) {
      const showInStock = filters.stockStatus.includes('in-stock');
      const showOutOfStock = filters.stockStatus.includes('out-of-stock');
      
      if (showInStock !== showOutOfStock) {
        list = list.filter(p => p.inStock === showInStock);
      }
    }

    // Filter by colors
    if (filters.colors && filters.colors.length > 0) {
      list = list.filter(p => 
        filters.colors.some(color => p.colors.includes(color))
      );
    }

    // sizes: Fake store doesn't have these fields. For demo, we skip.

    return list;
  }, [products, searchQuery, filters]);

  function mapCategory(category) {
    // Map FakeStore categories to our UI categories
    const mapping = {
      "men's clothing": "Tops",
      "women's clothing": "Dresses",
      "jewelery": "Accessories",
      "electronics": "Accessories"
    };
    return mapping[category] || category;
  }

  function assignProductColors(product) {
    // Assign colors based on product category and title
    const colors = new Set();
    
    // Check product title and description for color mentions
    const text = (product.title + ' ' + product.description).toLowerCase();
    const colorMentions = {
      'black': ['black', 'dark'],
      'white': ['white', 'ivory', 'cream'],
      'blue': ['blue', 'navy', 'azure'],
      'red': ['red', 'maroon', 'burgundy'],
      'green': ['green', 'olive', 'emerald']
    };

    // Add colors based on text mentions
    Object.entries(colorMentions).forEach(([color, keywords]) => {
      if (keywords.some(keyword => text.includes(keyword))) {
        colors.add(color);
      }
    });

    // Add default colors based on category if no colors were found
    if (colors.size === 0) {
      switch (product.category) {
        case "men's clothing":
          colors.add('blue');
          colors.add('black');
          break;
        case "women's clothing":
          colors.add('red');
          colors.add('white');
          break;
        case "jewelery":
          colors.add('white');
          colors.add('green');
          break;
        case "electronics":
          colors.add('black');
          colors.add('white');
          break;
        default:
          colors.add('black');
      }
    }

    return Array.from(colors);
  }

  function capitalize(str){
    if(!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  return (
    <div className="app">
      <Helmet>
        <title>Shop the Latest Fashion | Product Listing</title>
        <meta name="description" content="Discover our latest collection of trendy fashion items. Shop dresses, tops, accessories and more with great deals and discounts." />
      </Helmet>

      <Header onSearch={handleSearch} cartCount={cartItems.length} onOpenCart={() => setCartOpen(true)} onOpenTrackOrder={() => setTrackOpen(true)} />

      <main className="main-content">
        <Filters onFilterChange={handleFilterChange} />

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : (
          <ProductGrid 
            products={filteredProducts} 
            onAddToCart={addToCart} 
            wishlistItems={wishlistItems}
            onToggleWishlist={toggleWishlist}
          />
        )}
      </main>

      <Cart open={cartOpen} items={cartItems} onClose={() => setCartOpen(false)} onRemove={removeFromCart} onCheckout={handleCheckout} />
      <TrackOrder open={trackOpen} onClose={() => setTrackOpen(false)} />
    </div>
  );
}

export default App;
