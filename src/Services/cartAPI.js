import API from './api';

export const cartAPI = {
  /**
   * Get user's cart
   */
  getCart: () => API.get('/cart/my_cart/'),
  
  /**
   * Add item to cart
   */
  addToCart: (data) => API.post('/cart/add_item/', data),
  
  /**
   * Update cart item quantity
   */
  updateCartItem: (data) => API.post('/cart/update_item/', data),
  
  /**
   * Remove item from cart
   */
  removeFromCart: (data) => API.post('/cart/remove_item/', data),
  
  /**
   * Clear entire cart
   */
  clearCart: () => API.post('/cart/clear/'),
};