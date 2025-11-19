import { useState, useEffect } from 'react';
import api from '../services/api'; // your axios instance

export const useCart = (user = null) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('guest_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Save cart to localStorage (for guests)
  useEffect(() => {
    if (!user) {
      localStorage.setItem('guest_cart', JSON.stringify(cart));
    }
  }, [cart, user]);

  // ✅ Auto-sync guest cart to backend when user logs in
  useEffect(() => {
    const syncCart = async () => {
      if (user && cart.length > 0) {
        try {
          setLoading(true);
          await api.post('/cart/sync/', {
            items: cart.map(item => ({
              product_id: item.id,
              quantity: item.quantity
            }))
          });
          localStorage.removeItem('guest_cart'); // clear guest cart
          const response = await api.get('/cart/my_cart/');
          setCart(response.data.items || []);
        } catch (err) {
          console.error('Cart sync failed:', err);
          setError('Failed to sync cart');
        } finally {
          setLoading(false);
        }
      } else if (user) {
        // If user has no local cart, load backend cart
        fetchCart();
      }
    };
    syncCart();
  }, [user]);

  // 🛒 Fetch backend cart for logged-in users
  const fetchCart = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const response = await api.get('/cart/my_cart/');
      setCart(response.data.items || []);
    } catch (err) {
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  // 🟢 Add item (different logic for guest vs user)
  const addToCart = async (product, quantity = 1) => {
    if (user) {
      try {
        await api.post('/cart/add_item/', {
          product_id: product.id,
          quantity
        });
        fetchCart();
      } catch (err) {
        setError('Failed to add item');
      }
    } else {
      setCart(prevCart => {
        const existingItem = prevCart.find(item => item.id === product.id);
        if (existingItem) {
          return prevCart.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prevCart, { ...product, quantity }];
      });
    }
  };

  // 🗑 Remove item
  const removeFromCart = async (productId) => {
    if (user) {
      try {
        await api.post('/cart/remove_item/', { product_id: productId });
        fetchCart();
      } catch (err) {
        setError('Failed to remove item');
      }
    } else {
      setCart(prevCart => prevCart.filter(item => item.id !== productId));
    }
  };

  // 🔁 Update quantity
  const updateQuantity = async (productId, quantity) => {
    if (user) {
      try {
        await api.post('/cart/update_item/', { product_id: productId, quantity });
        fetchCart();
      } catch (err) {
        setError('Failed to update quantity');
      }
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  // Totals
  const getCartItemsCount = () =>
    cart.reduce((sum, item) => sum + item.quantity, 0);

  const getCartTotal = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return {
    cart,
    loading,
    error,
    addToCart,
    removeFromCart,
    updateQuantity,
    getCartItemsCount,
    getCartTotal,
    refetch: fetchCart,
  };
};
