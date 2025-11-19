import React, { useState, useEffect } from 'react';
import { useCategories } from '../../Hooks/useCategories';
import { useBrands } from '../../Hooks/useBrands';
import './ProductFilters.css';

const ProductFilters = ({ currentFilters, onFilterChange }) => {
  const { categories, loading: categoriesLoading } = useCategories();
  const { brands, loading: brandsLoading } = useBrands();

  const [priceRange, setPriceRange] = useState({
    min: currentFilters.minPrice || '',
    max: currentFilters.maxPrice || ''
  });

  const [selectedCategory, setSelectedCategory] = useState(currentFilters.categorySlug || '');
  const [selectedBrand, setSelectedBrand] = useState(currentFilters.brandSlug || '');
  const [inStock, setInStock] = useState(currentFilters.inStock || false);

  // ✅ Keep filters in sync with URL query
  useEffect(() => {
    setSelectedCategory(currentFilters.categorySlug || '');
    setSelectedBrand(currentFilters.brandSlug || '');
    setPriceRange({
      min: currentFilters.minPrice || '',
      max: currentFilters.maxPrice || ''
    });
    setInStock(currentFilters.inStock || false);
  }, [currentFilters]);

  // ✅ Category select/deselect
  const handleCategoryChange = (slug) => {
    const newCategory = selectedCategory === slug ? '' : slug;
    setSelectedCategory(newCategory);
    onFilterChange({ category: newCategory || null, page: 1 });
  };

  // ✅ Brand select/deselect
  const handleBrandChange = (slug) => {
    const newBrand = selectedBrand === slug ? '' : slug;
    setSelectedBrand(newBrand);
    onFilterChange({ brand_slug: newBrand || null, page: 1 });
  };

  // ✅ Price input
  const handlePriceChange = (type, value) => {
    const newRange = { ...priceRange, [type]: value };
    setPriceRange(newRange);
    onFilterChange({
      min_price: newRange.min || null,
      max_price: newRange.max || null,
      page: 1
    });
  };

  // ✅ Stock checkbox
  const handleStockChange = (checked) => {
    setInStock(checked);
    onFilterChange({ in_stock: checked ? true : null, page: 1 });
  };

  // ✅ Clear filters
  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange({ min: '', max: '' });
    setInStock(false);

    onFilterChange({
      category: null,
      brand_slug: null,
      min_price: null,
      max_price: null,
      in_stock: null,
      page: 1
    });
  };

  const hasActiveFilters =
    selectedCategory || selectedBrand || priceRange.min || priceRange.max || inStock;

  // ✅ Ensure categories and brands are always arrays
  const categoriesList = Array.isArray(categories?.results)
    ? categories.results
    : Array.isArray(categories)
    ? categories
    : [];

  const brandsList = Array.isArray(brands?.results)
    ? brands.results
    : Array.isArray(brands)
    ? brands
    : [];

  return (
    <div className="product-filters">
      {/* Header */}
      <div className="filters-header">
        <h3>Filters</h3>
        {hasActiveFilters && (
          <button className="clear-filters" onClick={clearFilters}>
            Clear All
          </button>
        )}
      </div>

      {/* Categories */}
      <div className="filter-section">
        <h4>Categories</h4>
        {categoriesLoading ? (
          <div className="loading">Loading categories...</div>
        ) : categoriesList.length > 0 ? (
          <div className="categories-list">
            {categoriesList.map((category) => (
              <button
                key={category.slug}
                className={`category-filter ${
                  selectedCategory === category.slug ? 'active' : ''
                }`}
                onClick={() => handleCategoryChange(category.slug)}
              >
                {category.name}
                {category.product_count > 0 && (
                  <span className="product-count"> ({category.product_count})</span>
                )}
              </button>
            ))}
          </div>
        ) : (
          <p className="no-categories">No categories found</p>
        )}
      </div>

      {/* Brands */}
      <div className="filter-section">
        <h4>Brands</h4>
        {brandsLoading ? (
          <div className="loading">Loading brands...</div>
        ) : brandsList.length > 0 ? (
          <div className="brands-list">
            {brandsList.map((brand) => (
              <button
                key={brand.slug}
                className={`brand-filter ${selectedBrand === brand.slug ? 'active' : ''}`}
                onClick={() => handleBrandChange(brand.slug)}
              >
                {brand.name}
              </button>
            ))}
          </div>
        ) : (
          <p className="no-brands">No brands found</p>
        )}
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <h4>Price Range</h4>
        <div className="price-inputs">
          <div className="price-input-group">
            <label>Min (KSh)</label>
            <input
              type="number"
              value={priceRange.min}
              onChange={(e) => handlePriceChange('min', e.target.value)}
              placeholder="0"
            />
          </div>
          <div className="price-input-group">
            <label>Max (KSh)</label>
            <input
              type="number"
              value={priceRange.max}
              onChange={(e) => handlePriceChange('max', e.target.value)}
              placeholder="100000"
            />
          </div>
        </div>
      </div>

      {/* Availability */}
      <div className="filter-section">
        <h4>Availability</h4>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => handleStockChange(e.target.checked)}
          />
          <span className="checkmark"></span>
          In Stock
        </label>
      </div>
    </div>
  );
};

export default ProductFilters;
