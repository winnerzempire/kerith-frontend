import API from './api';

export const productAPI = {
  /**
   * Get all products with optional filters
   */
  getProducts: (params = {}) => API.get('/products/', { params }),
  
  /**
   * Get product by slug
   */
  getProduct: (slug) => API.get(`/products/${slug}/`),
  
  /**
   * Get featured products
   */
  getFeaturedProducts: () => API.get('/products/featured/'),
  
  /**
   * Get best seller products
   */
  getBestSellers: () => API.get('/products/best_sellers/'),
  
  /**
   * Get new arrival products
   */
  getNewArrivals: () => API.get('/products/new_arrivals/'),
  
  /**
   * Get products on sale
   */
  getOnSale: () => API.get('/products/on_sale/'),
  
  /**
   * Search products
   */
  searchProducts: (query, params = {}) => 
    API.get('/products/', { params: { search: query, ...params } }),
};