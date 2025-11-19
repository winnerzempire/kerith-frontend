// src/api/authAPI.js
import api from '../api';

export const authAPI = {
  // 🔐 User login
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/token/', {
        email: credentials.email,
        password: credentials.password,
      });

      // Store access token
      if (response.data.access) {
        if (credentials.remember_me) {
          localStorage.setItem('authToken', response.data.access);
        } else {
          sessionStorage.setItem('authToken', response.data.access);
        }
      }

      return { success: true, data: response.data };
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.detail || 'Invalid email or password',
      };
    }
  },
};
