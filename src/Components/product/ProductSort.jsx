import React from 'react';
import { ChevronDown } from 'lucide-react';
import './ProductSort.css'; // Optional CSS file

const ProductSort = ({ 
  currentSort = 'name', 
  currentOrder = 'asc', 
  onSortChange,
  className = '' 
}) => {
  // Sort options configuration
  const sortOptions = [
    {
      value: 'name',
      label: 'Product Name',
      directions: [
        { value: 'asc', label: 'A to Z' },
        { value: 'desc', label: 'Z to A' }
      ]
    },
    {
      value: 'price',
      label: 'Price',
      directions: [
        { value: 'asc', label: 'Low to High' },
        { value: 'desc', label: 'High to Low' }
      ]
    },
    {
      value: 'created_at',
      label: 'Newest',
      directions: [
        { value: 'desc', label: 'Newest First' },
        { value: 'asc', label: 'Oldest First' }
      ]
    },
    {
      value: 'popularity',
      label: 'Popularity',
      directions: [
        { value: 'desc', label: 'Most Popular' },
        { value: 'asc', label: 'Least Popular' }
      ]
    },
    {
      value: 'rating',
      label: 'Rating',
      directions: [
        { value: 'desc', label: 'Highest Rated' },
        { value: 'asc', label: 'Lowest Rated' }
      ]
    }
  ];

  // Get current sort option
  const currentOption = sortOptions.find(option => option.value === currentSort) || sortOptions[0];
  
  // Get current direction label
  const currentDirection = currentOption.directions.find(dir => dir.value === currentOrder) || currentOption.directions[0];

  const handleSortChange = (newSort) => {
    onSortChange(newSort, currentOrder);
  };

  const handleOrderChange = (newOrder) => {
    onSortChange(currentSort, newOrder);
  };

  const handlePresetChange = (preset) => {
    const [sort, order] = preset.split('_');
    onSortChange(sort, order);
  };

  // Quick preset options
  const quickPresets = [
    { value: 'name_asc', label: 'Name: A-Z' },
    { value: 'name_desc', label: 'Name: Z-A' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'created_at_desc', label: 'Newest First' }
  ];

  return (
    <div className={`product-sort ${className}`}>
      {/* Mobile View - Simplified Select */}
      <div className="product-sort-mobile">
        <label htmlFor="sort-select" className="sort-label">
          Sort by:
        </label>
        <select
          id="sort-select"
          value={`${currentSort}_${currentOrder}`}
          onChange={(e) => handlePresetChange(e.target.value)}
          className="sort-select"
        >
          {quickPresets.map(preset => (
            <option key={preset.value} value={preset.value}>
              {preset.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="select-arrow" />
      </div>

      {/* Desktop View - Detailed Controls */}
      <div className="product-sort-desktop">
        <div className="sort-controls">
          {/* Sort By Dropdown */}
          <div className="sort-dropdown">
            <label className="sort-label">Sort by:</label>
            <div className="dropdown">
              <button className="dropdown-toggle">
                <span>{currentOption.label}</span>
                <ChevronDown size={16} />
              </button>
              <div className="dropdown-menu">
                {sortOptions.map(option => (
                  <button
                    key={option.value}
                    className={`dropdown-item ${currentSort === option.value ? 'active' : ''}`}
                    onClick={() => handleSortChange(option.value)}
                  >
                    {option.label}
                    {currentSort === option.value && (
                      <span className="checkmark">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Order Direction Dropdown */}
          <div className="sort-dropdown">
            <label className="sort-label">Order:</label>
            <div className="dropdown">
              <button className="dropdown-toggle">
                <span>{currentDirection.label}</span>
                <ChevronDown size={16} />
              </button>
              <div className="dropdown-menu">
                {currentOption.directions.map(direction => (
                  <button
                    key={direction.value}
                    className={`dropdown-item ${currentOrder === direction.value ? 'active' : ''}`}
                    onClick={() => handleOrderChange(direction.value)}
                  >
                    {direction.label}
                    {currentOrder === direction.value && (
                      <span className="checkmark">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="sort-presets">
            <span className="preset-label">Quick sort:</span>
            <div className="preset-buttons">
              {quickPresets.map(preset => {
                const isActive = `${currentSort}_${currentOrder}` === preset.value;
                return (
                  <button
                    key={preset.value}
                    className={`preset-button ${isActive ? 'active' : ''}`}
                    onClick={() => handlePresetChange(preset.value)}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Current Sort Display */}
        <div className="current-sort-display">
          <span className="current-sort-text">
            Sorted by: <strong>{currentOption.label}</strong> ({currentDirection.label})
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductSort;