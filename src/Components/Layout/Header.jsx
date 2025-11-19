import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  User, 
  Heart, 
  Menu, 
  X,
  Phone,
  Mail,
  LogOut,
  Settings
} from 'lucide-react';
import useAuth from "../../Hooks/useAuth";
import { useCart } from '../../context/CartContext'; // Cart context
import SearchBar from '../Comm/SearchBar';
import './Header.css';
import Navigation from './Nav';
import logo from "../../assets/KERITH TECHNOLOGY -01.png";
import CartIcon from '../cart/CartIcon';
import CartSidebar from '../cart/CartSidebar';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { getCartItemsCount } = useCart(); // ✅ value, not a function

  const handleLogout = () => {
    logout();
    setIsUserDropdownOpen(false);
    navigate('/');
  };

  const handleProfileClick = () => {
    navigate('/profile');
    setIsUserDropdownOpen(false);
  };

  const handleWishlistClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate('/wishlist');
    }
  };

  return (
    <header className="header">
      {/* Top Bar */}
      <div className="header-top">
        <div className="container">
          <div className="container-content">
            <div className="contact">
              <div className="contact-item">
                <Phone size={14} />
                <span>Hotline: +254 727 735 633</span>
              </div>
              <div className="contact-item">
                <Phone size={14} />
                <span>Hotline: +254 785 590 348</span>
              </div>
              <div className="contact-item">
                <Mail size={14} />
                <span>Support: kerithofficetechltd@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Navigation />

      {/* Main Header */}
      <div className="header-main">
        <div className="container">
          <div className="header-content">

            {/* Search Bar - Desktop */}
            <div className="header-search-desktop">
              <SearchBar />
            </div>

            {/* Actions */}
            <div className="header-actions">

              {/* Wishlist */}
              <button 
                className="action-btn"
                onClick={handleWishlistClick}
              >
                <Heart size={24} />
                <span className="action-text">Wishlist</span>
              </button>

              {/* Account Dropdown */}
              <div className="account-dropdown">
                <button 
                  className="action-btn"
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                >
                  <User size={24} />
                  <span className="action-text">
                    {isAuthenticated ? user?.first_name : 'Account'}
                  </span>
                </button>
                
                {isUserDropdownOpen && (
                  <div className="dropdown-menu">
                    {isAuthenticated ? (
                      <>
                        <div className="user-info">
                          <div className="user-greeting">
                            Hello, {user?.first_name}!
                          </div>
                          <div className="user-email">
                            {user?.email}
                          </div>
                        </div>
                        <div className="dropdown-divider"></div>
                        <Link 
                          to="/profile" 
                          className="dropdown-item"
                          onClick={() => setIsUserDropdownOpen(false)}
                        >
                          <User size={16} /> My Profile
                        </Link>
                        <Link 
                          to="/orders" 
                          className="dropdown-item"
                          onClick={() => setIsUserDropdownOpen(false)}
                        >
                          <ShoppingCart size={16} /> My Orders
                        </Link>
                        <Link 
                          to="/wishlist" 
                          className="dropdown-item"
                          onClick={() => setIsUserDropdownOpen(false)}
                        >
                          <Heart size={16} /> My Wishlist
                        </Link>
                        <div className="dropdown-divider"></div>
                        <button 
                          className="dropdown-item logout-btn"
                          onClick={handleLogout}
                        >
                          <LogOut size={16} /> Log Out
                        </button>
                      </>
                    ) : (
                      <>
                        <Link 
                          to="/login" 
                          className="dropdown-item"
                          onClick={() => setIsUserDropdownOpen(false)}
                        >
                          <User size={16} /> Sign In
                        </Link>
                        <Link 
                          to="/register" 
                          className="dropdown-item"
                          onClick={() => setIsUserDropdownOpen(false)}
                        >
                          <Settings size={16} /> Create Account
                        </Link>
                        <div className="dropdown-divider"></div>
                        <div className="dropdown-note">
                          Sign in for better experience
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <div className="cart-container">
                <button 
                  className="action-btn cart-btn"
                  onClick={() => setIsCartOpen(true)}
                >
                  <CartIcon />
                  <span className="action-text">Cart</span>
                  {getCartItemsCount > 0 && (   // ✅ use value, not function
                    <span className="cart-count-badge">
                      {getCartItemsCount}        // ✅ value
                    </span>
                  )}
                </button>

                <CartSidebar 
                  isOpen={isCartOpen} 
                  onClose={() => setIsCartOpen(false)} 
                />
              </div>

              {/* Mobile Menu Button */}
              <button 
                className="action-btn mobile-menu-btn"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="header-search-mobile">
            <SearchBar />
          </div>
        </div>
      </div>

      {/* Close dropdown overlay */}
      {isUserDropdownOpen && (
        <div 
          className="dropdown-overlay"
          onClick={() => setIsUserDropdownOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;
