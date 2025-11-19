import React, { useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import useProducts from '../Hooks/useProducts';
import ProductGrid from '../Components/product/ProductGrid';
import ProductFilters from '../Components/product/ProductFiltes';
import ProductSort from '../Components/product/ProductSort';
import LoadingSpinner from '../Components/Comm/LoadingSpiner';
// import ErrorMessage from '../Components/common/ErrorMessage';

const ProductsPage = () => {
  const { categorySlug } = useParams(); // ✅ Only category comes from route
  const [searchParams, setSearchParams] = useSearchParams();

  // ✅ Query parameters
  const brandSlug = searchParams.get('brand_slug') || null;
  const currentPage = parseInt(searchParams.get('page')) || 1;
  const searchQuery = searchParams.get('search') || null;
  const sortBy = searchParams.get('sort') || 'name';
  const sortOrder = searchParams.get('order') || 'asc';
  const minPrice = searchParams.get('min_price') || null;
  const maxPrice = searchParams.get('max_price') || null;
  const inStock = searchParams.get('in_stock')
    ? searchParams.get('in_stock') === 'true'
    : null;

  // ✅ Fetch products
  const {
    products,
    loading,
    error,
    pagination,
    fetchProductsByCategory,
    fetchProductsByBrand,
    searchProducts,
    loadMore,
    refresh,
    isEmpty,
    hasProducts,
    totalProducts,
    isNetworkError,
    isServerError
  } = useProducts({
    categorySlug,
    brandSlug,
    searchQuery,
    page: currentPage,
    pageSize: 12,
    sortBy,
    sortOrder,
    minPrice: minPrice ? parseFloat(minPrice) : null,
    maxPrice: maxPrice ? parseFloat(maxPrice) : null,
    inStock
  });

  // ✅ Update URL when filters/sorts/pages change
  const updateSearchParams = (updates) => {
    const newParams = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === '' || value === undefined) {
        newParams.delete(key);
      } else {
        newParams.set(key, value.toString());
      }
    });

    if (!updates.page) {
      newParams.set('page', '1');
    }

    setSearchParams(newParams);
  };

  // ✅ Handle page change
  const handlePageChange = (newPage) => {
    updateSearchParams({ page: newPage });
  };

  // ✅ Handle sort change
  const handleSortChange = (newSortBy, newSortOrder) => {
    updateSearchParams({
      sort: newSortBy,
      order: newSortOrder,
      page: 1
    });
  };

  // ✅ Handle filter change
  const handleFilterChange = (newFilters) => {
    updateSearchParams({
      ...newFilters,
      page: 1
    });
  };

  // ✅ Handle search
  const handleSearch = (query) => {
    if (query.trim()) {
      updateSearchParams({ search: query.trim(), page: 1 });
    } else {
      updateSearchParams({ search: null, page: 1 });
    }
  };

  // ✅ Page title
  const getPageTitle = () => {
    if (categorySlug) {
      const categoryName = categorySlug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      return `${categoryName} Products`;
    }

    if (brandSlug) {
      const brandName = brandSlug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      return `${brandName} Products`;
    }

    if (searchQuery) {
      return `Search Results for "${searchQuery}"`;
    }

    return 'Our Products';
  };

  // ✅ Page description
  const getPageDescription = () => {
    if (categorySlug) {
      return `Browse our selection of ${categorySlug.split('-').join(' ')}`;
    }

    if (brandSlug) {
      return `Browse ${brandSlug.split('-').join(' ')} products`;
    }

    if (searchQuery) {
      return `Found ${totalProducts} products matching "${searchQuery}"`;
    }

    return 'Quality printers, toners, and office equipment';
  };

  // ✅ Show loading state
  if (loading && products.length === 0) {
    return (
      <div className="products-page">
        <div className="container">
          <div className="page-header" style={{ textAlign: 'center', padding: '40px 0' }}>
            <LoadingSpinner size="large" />
            <p style={{ marginTop: '20px', color: '#666' }}>Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  // ✅ Show error state
  if (error && products.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h3 style={{ color: '#cc0000' }}>Failed to Load Products</h3>
        <p style={{ color: '#888' }}>{error.message || 'An error occurred while fetching products.'}</p>
        <button
          onClick={refresh}
          style={{
            background: '#007bff',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            marginTop: '15px'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header" style={{ textAlign: 'center', padding: '40px 0' }}>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '2.5rem', color: '#333' }}>
            {getPageTitle()}
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#666', margin: 0 }}>
            {getPageDescription()}
          </p>

          {/* Results Summary */}
          {(categorySlug || brandSlug || searchQuery || hasProducts) && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '20px',
                marginTop: '20px',
                flexWrap: 'wrap'
              }}
            >
              <p style={{ fontSize: '1rem', color: '#888', margin: 0 }}>
                Showing {products.length} of {totalProducts} product
                {totalProducts !== 1 ? 's' : ''}
              </p>

              {/* Sort Component */}
              <ProductSort
                currentSort={sortBy}
                currentOrder={sortOrder}
                onSortChange={handleSortChange}
              />
            </div>
          )}
        </div>

        {/* Filters + Products */}
        <div style={{ display: 'flex', gap: '30px', minHeight: '500px' }}>
          {/* Filters Sidebar */}
          <aside style={{ flex: '0 0 280px' }}>
            <ProductFilters
              onFilterChange={handleFilterChange}
              onSearch={handleSearch}
              currentSearch={searchQuery}
              currentFilters={{
                minPrice,
                maxPrice,
                inStock,
                brandSlug
              }}
            />
          </aside>

          {/* Products Grid */}
          <main style={{ flex: 1 }}>
            {isEmpty && !loading ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  background: '#f8f9fa',
                  borderRadius: '12px'
                }}
              >
                <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🔍</div>
                <h3 style={{ color: '#666', marginBottom: '10px' }}>No Products Found</h3>
                <p style={{ color: '#888', marginBottom: '30px' }}>
                  No products available for the selected filters.
                </p>
                <button
                  onClick={refresh}
                  style={{
                    background: '#007bff',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  Refresh Products
                </button>
              </div>
            ) : (
              <>
                <ProductGrid
                  products={products}
                  loading={loading && products.length === 0}
                  onAddToWishlist={(product) => console.log('Add to wishlist:', product)}
                  onAddToCart={(product, quantity = 1) =>
                    console.log('Add to cart:', product, 'Qty:', quantity)
                  }
                  columns={3}
                />
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
