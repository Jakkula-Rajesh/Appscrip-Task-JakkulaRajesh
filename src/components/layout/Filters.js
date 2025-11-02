import React, { useState, useEffect } from 'react';
import '../../styles/Filters.css';

const Filters = ({ onFilterChange = () => {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState({
    categories: new Set(),
    prices: new Set(),
    colors: new Set(),
    sizes: new Set(),
    stockStatus: new Set()
  });

  const categories = [
    'Dresses',
    'Tops',
    'Bottoms',
    'Outerwear',
    'Accessories'
  ];

  const priceRanges = [
    '0-25',
    '25-50',
    '50-100',
    '100+'
  ];

  const colors = ['black', 'white', 'red', 'blue', 'green'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  useEffect(() => {
    // send a simple serializable object to parent
    const filterObj = {
      categories: Array.from(selected.categories),
      prices: Array.from(selected.prices),
      colors: Array.from(selected.colors),
      sizes: Array.from(selected.sizes),
      stockStatus: Array.from(selected.stockStatus)
    };
    onFilterChange(filterObj);
  }, [selected, onFilterChange]);

  const toggleSet = (key, value) => {
    setSelected(prev => {
      const next = {
        categories: new Set(prev.categories),
        prices: new Set(prev.prices),
        colors: new Set(prev.colors),
        sizes: new Set(prev.sizes),
        stockStatus: new Set(prev.stockStatus)
      };

      if (next[key].has(value)) next[key].delete(value);
      else next[key].add(value);

      return next;
    });
  };

  return (
    <div className={`filters ${isOpen ? 'open' : ''}`}>
      <button 
        className="filters-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        Filters {isOpen ? '✕' : '☰'}
      </button>

      <div className="filters-content">
        <div className="filter-section">
          <h3>Category</h3>
          <div className="filter-options">
            <label className="filter-option">
              <input
                type="radio"
                name="category"
                checked={selected.categories.size === 0}
                onChange={() => setSelected(prev => ({ ...prev, categories: new Set() }))}
              />
              All
            </label>
            {categories.map((category) => (
              <label key={category} className="filter-option">
                <input
                  type="radio"
                  name="category"
                  checked={selected.categories.has(category)}
                  onChange={() => {
                    setSelected(prev => ({
                      ...prev,
                      categories: new Set([category])
                    }));
                  }}
                />
                {category}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <h3>Availability</h3>
          <label className="filter-option">
            <input
              type="checkbox"
              checked={selected.stockStatus.has('in-stock')}
              onChange={() => toggleSet('stockStatus', 'in-stock')}
            />
            In Stock
          </label>
          <label className="filter-option">
            <input
              type="checkbox"
              checked={selected.stockStatus.has('out-of-stock')}
              onChange={() => toggleSet('stockStatus', 'out-of-stock')}
            />
            Out of Stock
          </label>
        </div>

        <div className="filter-section">
          <h3>Price Range</h3>
          <div className="filter-options">
            <label className="filter-option">
              <input
                type="radio"
                name="price"
                checked={selected.prices.size === 0}
                onChange={() => setSelected(prev => ({ ...prev, prices: new Set() }))}
              />
              All Prices
            </label>
            {priceRanges.map((range) => (
              <label key={range} className="filter-option">
                <input
                  type="radio"
                  name="price"
                  checked={selected.prices.has(range)}
                  onChange={() => {
                    setSelected(prev => ({
                      ...prev,
                      prices: new Set([range])
                    }));
                  }}
                />
                {range === '100+' ? '₹100+' : `₹${range.replace('-', ' - ₹')}`}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <h3>Color</h3>
          <div className="color-options">
            {colors.map((color) => (
              <button
                key={color}
                className={`color-option ${selected.colors.has(color) ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                title={color}
                onClick={() => toggleSet('colors', color)}
              />
            ))}
          </div>
        </div>

        <div className="filter-section">
          <h3>Size</h3>
          <div className="size-options">
            {sizes.map((size) => (
              <button
                key={size}
                className={`size-option ${selected.sizes.has(size) ? 'selected' : ''}`}
                onClick={() => toggleSet('sizes', size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;