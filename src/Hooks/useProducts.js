import { useState, useEffect, useCallback } from 'react';
import { productAPI } from '../services/api';
import { apiUtils } from '../services/api';

const useProducts = (options = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 12,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  });

  // Default options
  const {
    categorySlug = null,
    brandSlug = null,
    searchQuery = null,
    featured = false,
    page = 1,
    pageSize = 12,
    enabled = true,
    sortBy = 'name',
    sortOrder = 'asc',
    minPrice = null,
    maxPrice = null,
    inStock = null
  } = options;

  // Build filters object
  const buildFilters = useCallback(() => {
    const filters = {
      page,
      page_size: pageSize,
      ordering: sortOrder === 'desc' ? `-${sortBy}` : sortBy
    };

    if (categorySlug) filters.category = categorySlug;
    if (brandSlug) filters.brand_slug = brandSlug; // ✅ FIXED HERE
    if (searchQuery) filters.search = searchQuery;
    if (featured) filters.featured = true;
    if (minPrice !== null) filters.min_price = minPrice;
    if (maxPrice !== null) filters.max_price = maxPrice;
    if (inStock !== null) filters.in_stock = inStock;

    return filters;
  }, [
    categorySlug,
    brandSlug,
    searchQuery,
    featured,
    page,
    pageSize,
    sortBy,
    sortOrder,
    minPrice,
    maxPrice,
    inStock
  ]);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    if (!enabled) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const filters = buildFilters();
      console.log('🔄 useProducts: Fetching products with filters:', filters);

      const response = await productAPI.getProducts(filters);

      console.log('✅ useProducts: Products data received:', {
        count: response.count,
        results: response.results?.length || 0
      });

      // Set products
      setProducts(response.results || response || []);

      // Set pagination info
      if (response) {
        setPagination({
          page: response.current_page || page,
          pageSize: response.page_size || pageSize,
          total: response.count || response.total || 0,
          totalPages:
            response.total_pages ||
            Math.ceil((response.count || 0) / pageSize),
          hasNext: !!response.next,
          hasPrev: !!response.previous
        });
      }
    } catch (err) {
      console.error('❌ useProducts: Error fetching products:', err);
      const formattedError = apiUtils.handleApiError(err);
      setError(formattedError);
      setProducts([]);
      setPagination(prev => ({ ...prev, total: 0, totalPages: 0 }));
    } finally {
      setLoading(false);
    }
  }, [buildFilters, enabled, page, pageSize]);

  // Fetch products by category
  const fetchProductsByCategory = useCallback(
    async (slug, pageNum = 1) => {
      try {
        setLoading(true);
        setError(null);

        console.log(`🔄 useProducts: Fetching products for category: ${slug}, page: ${pageNum}`);

        const response = await productAPI.getProductsByCategory(slug, pageNum, pageSize);
        setProducts(response.results || []);

        if (response) {
          setPagination({
            page: pageNum,
            pageSize,
            total: response.count || 0,
            totalPages: Math.ceil((response.count || 0) / pageSize),
            hasNext: !!response.next,
            hasPrev: !!response.previous
          });
        }
      } catch (err) {
        console.error('❌ useProducts: Error fetching products by category:', err);
        const formattedError = apiUtils.handleApiError(err);
        setError(formattedError);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    },
    [pageSize]
  );

  // Fetch products by brand
  const fetchProductsByBrand = useCallback(
    async (slug, pageNum = 1) => {
      try {
        setLoading(true);
        setError(null);

        console.log(`🔄 useProducts: Fetching products for brand: ${slug}, page: ${pageNum}`);

        const response = await productAPI.getProductsByBrand(slug, pageNum, pageSize);
        setProducts(response.results || []);

        if (response) {
          setPagination({
            page: pageNum,
            pageSize,
            total: response.count || 0,
            totalPages: Math.ceil((response.count || 0) / pageSize),
            hasNext: !!response.next,
            hasPrev: !!response.previous
          });
        }
      } catch (err) {
        console.error('❌ useProducts: Error fetching products by brand:', err);
        const formattedError = apiUtils.handleApiError(err);
        setError(formattedError);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    },
    [pageSize]
  );

  // Search products
  const searchProducts = useCallback(
    async (query, pageNum = 1) => {
      try {
        setLoading(true);
        setError(null);

        console.log(`🔄 useProducts: Searching products for: "${query}", page: ${pageNum}`);

        const response = await productAPI.searchProducts(query, pageNum, pageSize);
        setProducts(response.results || []);

        if (response) {
          setPagination({
            page: pageNum,
            pageSize,
            total: response.count || 0,
            totalPages: Math.ceil((response.count || 0) / pageSize),
            hasNext: !!response.next,
            hasPrev: !!response.previous
          });
        }
      } catch (err) {
        console.error('❌ useProducts: Error searching products:', err);
        const formattedError = apiUtils.handleApiError(err);
        setError(formattedError);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    },
    [pageSize]
  );

  // Fetch featured products
  const fetchFeaturedProducts = useCallback(async (limit = 8) => {
    try {
      setLoading(true);
      setError(null);

      console.log(`🔄 useProducts: Fetching featured products, limit: ${limit}`);
      const response = await productAPI.getFeaturedProducts(limit);

      setProducts(response.results || response || []);
    } catch (err) {
      console.error('❌ useProducts: Error fetching featured products:', err);
      const formattedError = apiUtils.handleApiError(err);
      setError(formattedError);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load more products (pagination)
  const loadMore = useCallback(async () => {
    if (loading || !pagination.hasNext) return;

    try {
      setLoading(true);

      const nextPage = pagination.page + 1;
      const filters = buildFilters();
      filters.page = nextPage;

      console.log(`🔄 useProducts: Loading more products, page: ${nextPage}`);
      const response = await productAPI.getProducts(filters);

      const newProducts = response.results || [];
      setProducts(prev => [...prev, ...newProducts]);

      if (response) {
        setPagination(prev => ({
          ...prev,
          page: nextPage,
          hasNext: !!response.next,
          hasPrev: !!response.previous
        }));
      }
    } catch (err) {
      console.error('❌ useProducts: Error loading more products:', err);
      const formattedError = apiUtils.handleApiError(err);
      setError(formattedError);
    } finally {
      setLoading(false);
    }
  }, [loading, pagination.hasNext, pagination.page, buildFilters]);

  // Refresh and reset
  const refresh = useCallback(() => fetchProducts(), [fetchProducts]);

  const reset = useCallback(() => {
    setProducts([]);
    setLoading(true);
    setError(null);
    setPagination({
      page: 1,
      pageSize: 12,
      total: 0,
      totalPages: 0,
      hasNext: false,
      hasPrev: false
    });
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    loading,
    error,
    pagination,
    refetch: fetchProducts,
    refresh,
    reset,
    loadMore,
    fetchProductsByCategory,
    fetchProductsByBrand,
    searchProducts,
    fetchFeaturedProducts,
    isEmpty: products.length === 0 && !loading,
    hasProducts: products.length > 0,
    totalProducts: pagination.total,
    currentPage: pagination.page,
    isError: !!error,
    isNetworkError: error?.isNetworkError,
    isAuthError: error?.isAuthError,
    isServerError: error?.isServerError
  };
};

export default useProducts;
