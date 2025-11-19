import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Star,
  TrendingUp,
  Clock,
  Shield,
  Loader
} from 'lucide-react';
import './Nav.css';

// NOTE: adjust logoPath if needed
const logoPath = '/logo.png';

const Navigation = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  // API configuration for Vite (keeps your existing env logic)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
  const CATEGORIES_ENDPOINT = `${API_URL}/categories/`;
  const BRANDS_ENDPOINT = `${API_URL}/brands/`;

  // Fetch categories and brands from backend
  useEffect(() => {
    const fetchNavigationData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [categoriesResponse, brandsResponse] = await Promise.all([
          fetch(CATEGORIES_ENDPOINT),
          fetch(BRANDS_ENDPOINT)
        ]);

        if (!categoriesResponse.ok) {
          throw new Error(`Categories API error: ${categoriesResponse.status}`);
        }
        if (!brandsResponse.ok) {
          throw new Error(`Brands API error: ${brandsResponse.status}`);
        }

        const categoriesData = await categoriesResponse.json();
        const brandsData = await brandsResponse.json();

        // Normalize categories list shape
        const catsList = categoriesData.results || categoriesData || [];
        const processedCategories = catsList.map(category => {
          if (!category.slug) category.slug = (category.name || '').toLowerCase().replace(/\s+/g, '-');
          if (typeof category.slug !== 'string') category.slug = String(category.slug).toLowerCase();
          category.slug = category.slug.trim().toLowerCase();

          if (category.children && Array.isArray(category.children)) {
            category.children = category.children.map(child => {
              if (!child.slug) child.slug = (child.name || '').toLowerCase().replace(/\s+/g, '-');
              if (typeof child.slug !== 'string') child.slug = String(child.slug).toLowerCase();
              child.slug = child.slug.trim().toLowerCase();
              return child;
            });
          }
          return category;
        });

        const brandsList = brandsData.results || brandsData || [];
        const processedBrands = brandsList.map(brand => {
          if (!brand.slug) brand.slug = (brand.name || '').toLowerCase().replace(/\s+/g, '-');
          if (typeof brand.slug !== 'string') brand.slug = String(brand.slug).toLowerCase();
          brand.slug = brand.slug.trim().toLowerCase();
          return brand;
        });

        setCategories(processedCategories);
        setBrands(processedBrands);
      } catch (err) {
        console.error('Error fetching navigation data:', err);
        setError('Failed to load navigation data. Please ensure the backend is running.');
        setCategories([]);
        setBrands([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNavigationData();
  }, []); // run once

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileNav = () => {
    setIsMobileNavOpen(prev => !prev);
    setActiveDropdown(null);
  };

  const closeAllMenus = () => {
    setActiveDropdown(null);
    setIsMobileNavOpen(false);
  };

  const isLinkActive = (path) => location.pathname === path;

  const handleCategoryNavigation = (category, e) => {
    if (!category.slug || typeof category.slug !== 'string') {
      e.preventDefault();
      alert('Invalid category link. Please try again.');
      return false;
    }
    closeAllMenus();
    return true;
  };

  const handleBrandNavigation = (brand, e) => {
    if (!brand.slug || typeof brand.slug !== 'string') {
      e.preventDefault();
      alert('Invalid brand link. Please try again.');
      return false;
    }
    closeAllMenus();
    return true;
  };

  const getCategoryIcon = (categoryName) => {
    const map = {
      'Printers/Copier': '🖨️',
      'Toners': '🎨',
      'Service/Maintanance': '🔧',
      'Spares': '⚙️'
    };
    return map[categoryName] || '📦';
  };

  const popularBrands = (brands || []).filter(b => b.product_count > 0).slice(0, 8);

  if (loading) {
    return (
      <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner container">
          <div className="brand-left">
            <Link to="/" className="brand-logo">
              <img src={logoPath} alt="logo" />
            </Link>
          </div>
          <div className="nav-loading">
            <Loader className="spin" size={18} />
            <span className="loading-text">Loading navigation…</span>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner container">
        {/* LEFT - Logo */}
        {/* <div className="brand-left">
          <Link to="/" className="brand-logo" onClick={closeAllMenus}>
            <img src={logoPath} alt="Kerith Technology" />
          </Link>
        </div> */}

        {/* CENTER - Desktop Links */}
        <ul className="nav-list">
          <li className="nav-item">
            <Link to="/" className={`nav-link ${isLinkActive('/') ? 'active' : ''}`} onClick={closeAllMenus}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/products" className={`nav-link ${isLinkActive('/') ? 'active' : ''}`} onClick={closeAllMenus}>
              Shop
            </Link>
          </li>
{/* 
          <li
            className="nav-item mega-menu-container"
            onMouseEnter={() => setActiveDropdown('categories')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="nav-link nav-link-categories" onClick={() => setActiveDropdown(activeDropdown === 'categories' ? null : 'categories')}>
              Shop <ChevronDown size={14} />
              {(categories.length + brands.length) > 0 && (
                <span className="category-count-badge">{categories.length + brands.length}</span>
              )}
            </button>

            {activeDropdown === 'categories' && (
              <div className="mega-menu">
                <div className="mega-menu-content">
                  {categories.length > 0 ? (
                    <div className="categories-section">
                      <h3>Product Categories</h3>
                      <div className="categories-grid">
                        {categories.map(cat => (
                          <div key={cat.id} className="category-column">
                            <Link
                              to={`/category/${cat.slug}`}
                              className="category-main-link"
                              onClick={(e) => handleCategoryNavigation(cat, e)}
                            >
                              <span className="category-icon-large">{getCategoryIcon(cat.name)}</span>
                              <div className="category-info">
                                <span className="category-name">{cat.name}</span>
                                <span className="category-count">{cat.product_count || 0} products</span>
                              </div>
                              {cat.featured && <Star size={14} className="featured-star" />}
                            </Link>

                            {cat.children && cat.children.length > 0 ? (
                              <ul className="subcategory-list">
                                {cat.children.map(child => (
                                  <li key={child.id}>
                                    <Link
                                      to={`/category/${child.slug}`}
                                      className="subcategory-link"
                                      onClick={(e) => handleCategoryNavigation(child, e)}
                                    >
                                      {child.name}
                                      <span className="product-count">({child.product_count || 0})</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <div className="no-subcategories">
                                <Link to={`/category/${cat.slug}`} className="view-all-link" onClick={(e) => handleCategoryNavigation(cat, e)}>
                                  View all products →
                                </Link>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="no-categories-message">No categories available</div>
                  )}

                  {brands.length > 0 && (
                    <div className="brands-section">
                      <div className="brands-header">
                        <h4>Popular Brands</h4>
                        <Link to="/brands" className="view-all-brands" onClick={closeAllMenus}>View All Brands →</Link>
                      </div>
                      <div className="brands-grid">
                        {popularBrands.map(brand => (
                          <Link
                            key={brand.id}
                            to={`/brands/${brand.slug}`}
                            className="brand-link"
                            onClick={(e) => handleBrandNavigation(brand, e)}
                          >
                            <div className="brand-logo-container">
                              {brand.logo ? (
                                <img src={brand.logo} alt={brand.name} className="brand-logo-image" onError={(ev) => { ev.target.style.display = 'none'; }} />
                              ) : null}
                              <div className="brand-logo-fallback">{brand.name.charAt(0).toUpperCase()}</div>
                            </div>
                            <span className="brand-name">{brand.name}</span>
                            {brand.product_count > 0 && <span className="brand-product-count">{brand.product_count}</span>}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="quick-links-section">
                    <h4>Quick Access</h4>
                    <div className="quick-links-grid">
                      <Link to="/deals" className="quick-link" onClick={closeAllMenus}>
                        <TrendingUp size={16} />
                        <div><div className="quick-link-title">Hot Deals</div><div className="quick-link-desc">Special offers</div></div>
                      </Link>
                      <Link to="/new-arrivals" className="quick-link" onClick={closeAllMenus}>
                        <Clock size={16} />
                        <div><div className="quick-link-title">New Arrivals</div><div className="quick-link-desc">Latest products</div></div>
                      </Link>
                      <Link to="/services" className="quick-link" onClick={closeAllMenus}>
                        <Shield size={16} />
                        <div><div className="quick-link-title">Our Services</div><div className="quick-link-desc">Maintenance & support</div></div>
                      </Link>
                      <Link to="/brands" className="quick-link" onClick={closeAllMenus}>
                        <div className="quick-link-icon">🏷️</div>
                        <div><div className="quick-link-title">All Brands</div><div className="quick-link-desc">Browse by brand</div></div>
                      </Link>
                    </div>
                  </div>

                  <div className="mega-menu-promo">
                    <div className="promo-content"><div className="promo-icon">🚚</div><div className="promo-text"><strong>Free Delivery</strong><span>Within Nairobi & Kiambu</span></div></div>
                    <div className="promo-content"><div className="promo-icon">🛡️</div><div className="promo-text"><strong>Warranty</strong><span>On all products</span></div></div>
                    <div className="promo-content"><div className="promo-icon">🔧</div><div className="promo-text"><strong>Support</strong><span>Technical assistance</span></div></div>
                  </div>
                </div>
              </div>
            )}
          </li> */}

          {/* <li className="nav-item">
            <Link to="/brands" className={`nav-link ${isLinkActive('/brands') ? 'active' : ''}`} onClick={closeAllMenus}>Brands</Link>
          </li> */}

          {/* <li className="nav-item">
            <Link to="/deals" className="nav-link nav-special" onClick={closeAllMenus}>Hot Deals <span className="sale-pulse" /></Link>
          </li> */}

          <li className="nav-item">
            <Link to="/new-arrivals" className="nav-link" onClick={closeAllMenus}>New Arrivals</Link>
          </li>

          <li className="nav-item">
            <Link to="/about-us" className="nav-link" onClick={closeAllMenus}>About Us</Link>
          </li>

          <li className="nav-item">
            <Link to="/contact-us" className="nav-link" onClick={closeAllMenus}>Contact Us</Link>
          </li>

          <li className="nav-item">
            <Link to="/quotation" className="nav-link" onClick={closeAllMenus}>
            <button className="cta-btn" onClick={() => { /* optionally open quote modal */ closeAllMenus(); }}>Request Quote</button>
            <button className="mobile-nav-toggle" onClick={toggleMobileNav} aria-label="Toggle menu">
            {isMobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/request-service" className="nav-link" onClick={closeAllMenus}>
            <button className="cta-btn" onClick={() => { /* optionally open quote modal */ closeAllMenus(); }}>Request Service</button>
            <button className="mobile-nav-toggle" onClick={toggleMobileNav} aria-label="Toggle menu">
            {isMobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            </Link>
          </li>
        </ul>
      </div>

      {/* MOBILE NAV PANEL */}
      <div className={`mobile-nav ${isMobileNavOpen ? 'open' : ''}`}>
        <div className="mobile-nav-inner">
          <div className="mobile-nav-links">
            <Link to="/" onClick={closeAllMenus}>Home</Link>
            <Link to="/shop" onClick={closeAllMenus}>Shop</Link>

            {/* categories short list for mobile */}
            {categories.slice(0, 6).map(cat => (
              <Link key={cat.id} to={`/category/${cat.slug}`} onClick={(e) => handleCategoryNavigation(cat, e)}>
                {cat.name} {cat.product_count ? `(${cat.product_count})` : ''}
              </Link>
            ))}

            <Link to="/brands" onClick={closeAllMenus}>Brands</Link>
            <Link to="/new-arrivals" onClick={closeAllMenus}>New Arrivals</Link>
            <Link to="/contact-us" onClick={closeAllMenus}>Contact Us</Link>
          </div>

          <div className="mobile-nav-cta">
            <button className="mobile-cta" onClick={() => { /* mobile CTA action */ closeAllMenus(); }}>Request Quote</button>
          </div>
        </div>
      </div>

      {/* Error message */}
      {error && <div className="nav-error"><small>{error}</small></div>}
    </nav>
  );
};

export default Navigation;
