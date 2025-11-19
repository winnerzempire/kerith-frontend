// /src/services/api.js
import axios from 'axios';

// API configuration with fallbacks
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT) || 30000;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth and logging
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log API calls in development
    if (import.meta.env.DEV) {
      console.log(`🔄 API Call: ${config.method?.toUpperCase()} ${config.url}`, {
        data: config.data,
        params: config.params
      });
    }

    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for comprehensive error handling
api.interceptors.response.use(
  (response) => {
    // Log successful responses in development
    if (import.meta.env.DEV) {
      console.log(`✅ API Success: ${response.config.method?.toUpperCase()} ${response.config.url}`, {
        status: response.status,
        data: response.data
      });
    }
    return response;
  },
  (error) => {
    // Enhanced error logging
    console.error('❌ API Response Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.message,
      data: error.response?.data
    });

    // Handle specific error cases
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
          // Unauthorized - clear auth and redirect
          localStorage.removeItem('authToken');
          sessionStorage.removeItem('authToken');
          // Only redirect if not already on login page
          if (!window.location.pathname.includes('/login')) {
            window.location.href = '/login?redirect=' + encodeURIComponent(window.location.pathname);
          }
          break;

        case 403:
          // Forbidden - insufficient permissions
          console.warn('Access forbidden:', data?.detail || 'Insufficient permissions');
          break;

        case 404:
          // Not found - resource doesn't exist
          console.warn('Resource not found:', error.config?.url);
          break;

        case 429:
          // Rate limited
          console.warn('Rate limited:', data?.detail || 'Too many requests');
          break;

        case 500:
          // Server error
          console.error('Server error:', data?.detail || 'Internal server error');
          break;

        default:
          console.error(`HTTP ${status}:`, data?.detail || 'Unknown error');
      }
    } else if (error.request) {
      // Network error - no response received
      console.error('Network error:', 'Cannot connect to server. Please check your connection.');
    } else {
      // Request configuration error
      console.error('Request error:', error.message);
    }

    return Promise.reject({
      message: error.response?.data?.detail || error.message || 'An unexpected error occurred',
      status: error.response?.status,
      data: error.response?.data,
      originalError: error
    });
  }
);

// Enhanced API endpoints with better error handling
export const orderAPI = {
  // Create a new order
  createOrder: async (orderData) => {
    const response = await api.post('/orders/', orderData);
    return response.data;
  },

  // Initiate M-Pesa payment
  initiateMpesaPayment: async (paymentData) => {
    const response = await api.post('/mpesa/transactions/initiate-payment/', paymentData);
    return response.data;
  },

  // Check M-Pesa payment status
  checkMpesaStatus: async (checkoutRequestID) => {
    const response = await api.get(`/mpesa/transactions/${checkoutRequestID}/`);
    return response.data;
  },

  // Get order by ID
  getOrder: async (orderId) => {
    const response = await api.get(`/orders/${orderId}/`);
    return response.data;
  },

  // Get user orders
  getUserOrders: async (page = 1, pageSize = 10) => {
    const response = await api.get(`/orders/my-orders/?page=${page}&page_size=${pageSize}`);
    return response.data;
  },

  // Update order status
  updateOrderStatus: async (orderId, status) => {
    const response = await api.patch(`/orders/${orderId}/`, { status });
    return response.data;
  },

  // Cancel order
  cancelOrder: async (orderId) => {
    const response = await api.post(`/orders/${orderId}/cancel/`);
    return response.data;
  },
};

export const productAPI = {
  // Get all products with optional filters
  getProducts: async (filters = {}) => {
    const params = new URLSearchParams();
    
    // Add pagination
    params.append('page', filters.page || 1);
    params.append('page_size', filters.pageSize || 12);
    
    // Add filters
    Object.keys(filters).forEach(key => {
      if (filters[key] && !['page', 'pageSize'].includes(key)) {
        if (Array.isArray(filters[key])) {
          // Handle array parameters (e.g., multiple categories)
          filters[key].forEach(value => params.append(key, value));
        } else {
          params.append(key, filters[key]);
        }
      }
    });
    
    const response = await api.get(`/products/?${params}`);
    return response.data;
  },

  // Get single product by slug or ID
  getProduct: async (identifier) => {
    const response = await api.get(`/products/${identifier}/`);
    return response.data;
  },

  // Get featured products
  getFeaturedProducts: async (limit = 8) => {
    const response = await api.get(`/products/?featured=true&page_size=${limit}`);
    return response.data;
  },

  // Get products by category
  getProductsByCategory: async (categorySlug, page = 1, pageSize = 12) => {
    const response = await api.get(`/products/?category=${categorySlug}&page=${page}&page_size=${pageSize}`);
    return response.data;
  },

 // Get products by brand
getProductsByBrand: async (brandSlug, page = 1, pageSize = 12) => {
  const response = await api.get(`/products/?brand_slug=${brandSlug}&page=${page}&page_size=${pageSize}`);
  return response.data;
},


  // Search products
  searchProducts: async (query, page = 1, pageSize = 12) => {
    const response = await api.get(`/products/?search=${encodeURIComponent(query)}&page=${page}&page_size=${pageSize}`);
    return response.data;
  },

  // Get related products
  getRelatedProducts: async (productId, limit = 4) => {
    const response = await api.get(`/products/${productId}/related/?limit=${limit}`);
    return response.data;
  },
};

export const categoryAPI = {
  // Get all categories
  getCategories: async (includeProducts = false) => {
    const params = includeProducts ? '?include_products=true' : '';
    const response = await api.get(`/categories/${params}`);
    return response.data;
  },

  // Get category by slug
  getCategory: async (slug) => {
    const response = await api.get(`/categories/${slug}/`);
    return response.data;
  },

  // Get category tree (with children)
  getCategoryTree: async () => {
    const response = await api.get('/categories/tree/');
    return response.data;
  },
};

export const brandAPI = {
  // Get all brands
  getBrands: async (includeProducts = false) => {
    const params = includeProducts ? '?include_products=true' : '';
    const response = await api.get(`/brands/${params}`);
    return response.data;
  },

  // Get brand by slug
  getBrand: async (slug) => {
    const response = await api.get(`/brands/${slug}/`);
    return response.data;
  },
 // ✅ This is the function your useProduct() calls
  getProductBySlug: async (slug) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products/slug/${slug}/`);
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching product by slug:', error);
      throw error;
    }
  },
  // Get popular brands
  getPopularBrands: async (limit = 10) => {
    const response = await api.get(`/brands/?popular=true&page_size=${limit}`);
    return response.data;
  },
};

export const authAPI = {
  // User login
  login: async (credentials) => {
  const { email, password, remember_me } = credentials; // <-- destructure here
  const response = await api.post('/auth/token/', { email, password });
  
  // Store token based on remember_me
  if (response.data.token) {
    if (remember_me) {
      localStorage.setItem('authToken', response.data.token);
    } else {
      sessionStorage.setItem('authToken', response.data.token);
    }
  }
  
  return response.data;
}
,

  // User registration
  register: async (userData) => {
    const response = await api.post('/auth/register/', userData);
    return response.data;
  },

  // Get user profile
  getProfile: async () => {
    const response = await api.get('/auth/profile/');
    return response.data;
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const response = await api.put('/auth/profile/', profileData);
    return response.data;
  },

  // Refresh token
  refreshToken: async () => {
    const response = await api.post('/auth/token/refresh/');
    return response.data;
  },

  // Verify token
  verifyToken: async () => {
    const response = await api.post('/auth/token/verify/');
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
    // Optional: Call backend logout endpoint if available
    // return api.post('/auth/logout/');
  },

  // Forgot password
  forgotPassword: async (email) => {
    const response = await api.post('/auth/password/reset/', { email });
    return response.data;
  },

  // Reset password
  resetPassword: async (uid, token, newPassword) => {
    const response = await api.post('/auth/password/reset/confirm/', {
      uid,
      token,
      new_password: newPassword
    });
    return response.data;
  },
};

export const cartAPI = {
  // Get cart
  getCart: async () => {
    const response = await api.get('/cart/');
    return response.data;
  },

  // Add to cart
  addToCart: async (productId, quantity = 1) => {
    const response = await api.post('/cart/items/', { product: productId, quantity });
    return response.data;
  },

  // Update cart item
  updateCartItem: async (itemId, quantity) => {
    const response = await api.patch(`/cart/items/${itemId}/`, { quantity });
    return response.data;
  },

  // Remove from cart
  removeFromCart: async (itemId) => {
    const response = await api.delete(`/cart/items/${itemId}/`);
    return response.data;
  },

  // Clear cart
  clearCart: async () => {
    const response = await api.delete('/cart/clear/');
    return response.data;
  },

  // Get cart count
  getCartCount: async () => {
    const response = await api.get('/cart/count/');
    return response.data;
  },

  // Merge guest cart with user cart after login
  mergeCart: async (guestCartItems) => {
    const response = await api.post('/cart/merge/', { items: guestCartItems });
    return response.data;
  },
};

export const userAPI = {
  // Get user profile
  getProfile: async () => {
    const response = await api.get('/users/profile/');
    return response.data;
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const response = await api.patch('/users/profile/', profileData);
    return response.data;
  },

  // Change password
  changePassword: async (passwordData) => {
    const response = await api.post('/users/change-password/', passwordData);
    return response.data;
  },

  // Get user addresses
  getAddresses: async () => {
    const response = await api.get('/users/addresses/');
    return response.data;
  },

  // Add address
  addAddress: async (addressData) => {
    const response = await api.post('/users/addresses/', addressData);
    return response.data;
  },

  // Update address
  updateAddress: async (addressId, addressData) => {
    const response = await api.put(`/users/addresses/${addressId}/`, addressData);
    return response.data;
  },

  // Delete address
  deleteAddress: async (addressId) => {
    const response = await api.delete(`/users/addresses/${addressId}/`);
    return response.data;
  },

  // Set default address
  setDefaultAddress: async (addressId) => {
    const response = await api.post(`/users/addresses/${addressId}/set-default/`);
    return response.data;
  },
};

export const wishlistAPI = {
  // Get wishlist
  getWishlist: async () => {
    const response = await api.get('/wishlist/');
    return response.data;
  },

  // Add to wishlist
  addToWishlist: async (productId) => {
    const response = await api.post('/wishlist/items/', { product: productId });
    return response.data;
  },

  // Remove from wishlist
  removeFromWishlist: async (itemId) => {
    const response = await api.delete(`/wishlist/items/${itemId}/`);
    return response.data;
  },

  // Check if product is in wishlist
  checkInWishlist: async (productId) => {
    const response = await api.get(`/wishlist/check/${productId}/`);
    return response.data;
  },

  // Move wishlist item to cart
  moveToCart: async (itemId) => {
    const response = await api.post(`/wishlist/items/${itemId}/move-to-cart/`);
    return response.data;
  },
};

export const reviewAPI = {
  // Get product reviews
  getProductReviews: async (productId, page = 1, pageSize = 10) => {
    const response = await api.get(`/reviews/?product=${productId}&page=${page}&page_size=${pageSize}`);
    return response.data;
  },

  // Add review
  addReview: async (productId, reviewData) => {
    const response = await api.post('/reviews/', { product: productId, ...reviewData });
    return response.data;
  },

  // Update review
  updateReview: async (reviewId, reviewData) => {
    const response = await api.put(`/reviews/${reviewId}/`, reviewData);
    return response.data;
  },

  // Delete review
  deleteReview: async (reviewId) => {
    const response = await api.delete(`/reviews/${reviewId}/`);
    return response.data;
  },

  // Get user reviews
  getUserReviews: async (page = 1, pageSize = 10) => {
    const response = await api.get(`/reviews/my-reviews/?page=${page}&page_size=${pageSize}`);
    return response.data;
  },
};

// Utility functions
export const apiUtils = {
  // Check if user is authenticated
  isAuthenticated: () => {
    return !!(localStorage.getItem('authToken') || sessionStorage.getItem('authToken'));
  },

  // Get current auth token
  getAuthToken: () => {
    return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
  },

  // Set auth token
  setAuthToken: (token, remember = false) => {
    if (remember) {
      localStorage.setItem('authToken', token);
    } else {
      sessionStorage.setItem('authToken', token);
    }
  },

  // Clear auth token
  clearAuthToken: () => {
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
  },

  // Handle API errors consistently
  handleApiError: (error) => {
    const errorMessage = error?.message || 'An unexpected error occurred';
    const status = error?.status;
    
    return {
      message: errorMessage,
      status: status,
      isNetworkError: !error?.status,
      isAuthError: status === 401,
      isServerError: status >= 500,
      originalError: error
    };
  },
};

export default api;