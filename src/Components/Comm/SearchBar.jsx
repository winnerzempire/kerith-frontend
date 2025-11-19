import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDebounce } from '../../hooks/useDebounce';
import './SearchBar.css';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const debouncedQuery = useDebounce(query, 300);
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch search suggestions
  useEffect(() => {
    if (debouncedQuery.length > 2) {
      fetchSuggestions(debouncedQuery);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [debouncedQuery]);

  const fetchSuggestions = async (searchQuery) => {
    setIsLoading(true);
    try {
      // Mock suggestions - replace with actual API call
      const mockSuggestions = [
        { id: 1, name: '3D Printer Pro', type: 'product' },
        { id: 2, name: 'Laser Printer Home', type: 'product' },
        { id: 3, name: 'Inkjet Printers', type: 'category' },
        { id: 4, name: 'Photo Printers', type: 'category' },
      ].filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      setSuggestions(mockSuggestions);
      setShowSuggestions(true);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'product') {
      navigate(`/product/${suggestion.id}`);
    } else if (suggestion.type === 'category') {
      navigate(`/products?category=${suggestion.name.toLowerCase().replace(' ', '-')}`);
    }
    setShowSuggestions(false);
    setQuery('');
  };

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleInputFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    
    // If we're on search results page, clear the search
    if (location.pathname === '/products' && location.search.includes('search')) {
      navigate('/products');
    }
  };

  return (
    <div className="search-bar" ref={searchRef}>
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-container">
          <input
            type="text"
            placeholder="Search for printers, brands, or categories..."
            value={query}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            className="search-input"
          />
          
          {/* Clear button */}
          {query && (
            <button 
              type="button" 
              className="clear-button"
              onClick={clearSearch}
            >
              ×
            </button>
          )}
          
          {/* Search button */}
          <button type="submit" className="search-button">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Search Suggestions */}
        {showSuggestions && (
          <div className="search-suggestions">
            {isLoading ? (
              <div className="suggestion-item loading">Searching...</div>
            ) : suggestions.length > 0 ? (
              <>
                <div className="suggestions-header">
                  <span>Suggestions</span>
                </div>
                {suggestions.map((suggestion) => (
                  <div
                    key={`${suggestion.type}-${suggestion.id}`}
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <span className="suggestion-text">{suggestion.name}</span>
                    <span className={`suggestion-type ${suggestion.type}`}>
                      {suggestion.type}
                    </span>
                  </div>
                ))}
                <div 
                  className="suggestion-item view-all"
                  onClick={handleSearch}
                >
                  View all results for "{query}"
                </div>
              </>
            ) : debouncedQuery.length > 2 ? (
              <div className="suggestion-item no-results">
                No results found for "{debouncedQuery}"
              </div>
            ) : null}
          </div>
        )}
      </form>
    </div>
  );
};

export default SearchBar;