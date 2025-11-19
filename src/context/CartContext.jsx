import React, { createContext, useContext, useReducer, useMemo } from 'react';

const CartContext = createContext();

// -------------------- Cart Reducer --------------------
const cartReducer = (state, action) => {
  switch (action.type) {

    // ✅ Add to Cart — supports quantity
    case 'ADD_TO_CART': {
      const { id, quantity = 1 } = action.payload;
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === id
              ? { ...item, quantity: item.quantity + quantity } // ✅ Add selected quantity
              : item
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity }], // ✅ Use passed quantity
      };
    }

    // 🗑️ Remove item from cart
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      };

    // 🔁 Update quantity directly
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };

    // 🧹 Clear entire cart
    case 'CLEAR_CART':
      return { ...state, items: [] };

    default:
      return state;
  }
};

const initialState = { items: [] };

// -------------------- Cart Provider --------------------
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // ✅ Add product with selected quantity
  const addToCart = (product, quantity = 1) => {
    dispatch({ type: 'ADD_TO_CART', payload: { ...product, quantity } });
  };

  // 🗑️ Remove product
  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  // 🔁 Update item quantity (used for cart page)
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) return removeFromCart(productId);
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  // 🧹 Clear all items
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  // 💰 Total price
  const getCartTotal = useMemo(() =>
    state.items.reduce((total, item) => total + parseFloat(item.price || 0) * item.quantity, 0),
    [state.items]
  );

  // 🧾 Total number of items
  const getCartItemsCount = useMemo(() =>
    state.items.reduce((total, item) => total + item.quantity, 0),
    [state.items]
  );

  // 🔍 Get quantity for specific item
  const getItemQuantity = (productId) => {
    const item = state.items.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  // ✅ Check if product is already in cart
  const isInCart = (productId) => {
    return state.items.some(item => item.id === productId);
  };

  // 🚀 Memoize all values for performance
  const value = useMemo(() => ({
    items: state.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    getItemQuantity,
    isInCart,
  }), [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// -------------------- Hook --------------------
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

export default CartContext;
