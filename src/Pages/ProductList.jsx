import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../Components/product/ProductGrid';
import ProductFilters from '../Components/product/ProductFiltes';
import SearchBar from '../Components/Comm/SearchBar';
import Pagination from '../Components/Comm/Pagination';
import useProducts from '../Hooks/useProducts';
import './ProductList.css';

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  // Extract filters from URL
  const categorySlug = searchParams.get('category');
  const brandSlug = searchParams.get('brand_slug');
  const searchQuery = searchParams.get('search');
  const minPrice = searchParams.get('min_price');
  const maxPrice = searchParams.get('max_price');
  const sortBy = searchParams.get('sortBy') || 'name';
  const sortOrder = searchParams.get('sortOrder') || 'asc';
  const page = parseInt(searchParams.get('page')) || 1;

  // Fetch products
  const { products, loading, error, pagination } = useProducts({
    categorySlug,
    brandSlug,
    searchQuery,
    minPrice,
    maxPrice,
    page,
    sortBy,
    sortOrder,
  });

  // Update search params in URL
  const updateSearchParams = (updates) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value) newParams.delete(key);
      else newParams.set(key, value);
    });
    setSearchParams(newParams);
  };

  const handleSortChange = (e) => {
    const [sortByValue, sortOrderValue] = e.target.value.split(':');
    updateSearchParams({ sortBy: sortByValue, sortOrder: sortOrderValue });
  };

  const handlePageChange = (newPage) => updateSearchParams({ page: newPage });

  // Dynamic SEO title
  const pageTitle = searchQuery
    ? `Search results for "${searchQuery}" | Kerith Office Technologies`
    : brandSlug
    ? `${brandSlug.replace(/-/g, ' ')} Printers & Toners | Kerith Office Technologies`
    : categorySlug
    ? `${categorySlug.replace(/-/g, ' ')} | Kerith Office Technologies`
    : 'Printers & Toners | Kerith Office Technologies';

  return (
    <main className="product-list-page" aria-label="Product Listings Page">
      <div className="container">
        {/* Dynamic SEO Header */}
        <header className="page-header">
          <h1>{pageTitle.replace(' | Kerith Office Technologies', '')}</h1>
          <p className="subheading">
            Shop genuine printers, toners, and office equipment from trusted brands.
          </p>
        </header>

        {/* Search Bar */}
        <section className="search-section" aria-label="Search Products">
          <SearchBar />
        </section>

        {/* Mobile Filter Toggle */}
        <button
          className="mobile-filter-toggle"
          onClick={() => setShowFilters(!showFilters)}
          aria-expanded={showFilters}
          aria-controls="filters-sidebar"
        >
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>

        <section className="product-list-content">
          {/* Filters Sidebar */}
          <aside
            id="filters-sidebar"
            className={`filters-sidebar ${showFilters ? 'show' : ''}`}
            aria-label="Filter Products"
          >
            <ProductFilters
              currentFilters={{ categorySlug, brandSlug, minPrice, maxPrice }}
              onFilterChange={updateSearchParams}
            />
          </aside>

          {/* Products Section */}
          <div className="products-main">
            <div className="results-header">
              <div className="results-count">
                {!loading && (
                  <p>
                    Showing {products.length}
                    {pagination?.total ? ` of ${pagination.total}` : ''} products
                  </p>
                )}
              </div>

              {/* Sorting */}
              <div className="sort-options">
                <label htmlFor="sort-select" className="sr-only">
                  Sort Products
                </label>
                <select
                  id="sort-select"
                  value={`${sortBy}:${sortOrder}`}
                  onChange={handleSortChange}
                  className="sort-select"
                >
                  <option value="name:asc">Name (A–Z)</option>
                  <option value="name:desc">Name (Z–A)</option>
                  <option value="price:asc">Price: Low → High</option>
                  <option value="price:desc">Price: High → Low</option>
                  <option value="created_at:desc">Newest First</option>
                  <option value="created_at:asc">Oldest First</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <ProductGrid products={products} loading={loading} error={error} />

            {/* Pagination */}
            {pagination?.totalPages > 1 && (
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default ProductList;
