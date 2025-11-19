import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import CartSidebar from './CartSidebar';
import './CartIcon.css';

const CartIcon = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { getCartItemsCount } = useCart(); // ✅ Correct from context

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      <button
        className="cart-icon"
        onClick={toggleSidebar}
        aria-label={`Shopping cart with ${getCartItemsCount} items`}
      >
        <ShoppingCart size={24} />
        {getCartItemsCount > 0 && (
          <span className="cart-badge">
            {getCartItemsCount > 99 ? '99+' : getCartItemsCount}
          </span>
        )}
      </button>

      <CartSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
    </>
  );
};

export default CartIcon;
