import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './AuthPages.css'; // We'll create this in the components/auth folder

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [clientError, setClientError] = useState('');

  const { login, loading, error, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setClientError('');
  };

  const validateForm = () => {
    if (!formData.email) {
      setClientError('Email is required');
      return false;
    }
    if (!formData.password) {
      setClientError('Password is required');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setClientError('Please enter a valid email address');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const result = await login(formData);
    
    if (result.success) {
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  };

  const handleDemoLogin = async () => {
    const demoCredentials = {
      email: 'demo@kerithtech.com',
      password: 'demo123'
    };
    
    setFormData(demoCredentials);
    const result = await login(demoCredentials);
    
    if (result.success) {
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-card">
            <div className="auth-header">
              <h1>Welcome Back</h1>
              <p>Sign in to your account to continue</p>
            </div>

            {/* Demo Login Banner */}
            <div className="demo-banner">
              <p>
                <strong>Demo Access:</strong> Use email: <code>demo@kerithtech.com</code> / password: <code>demo123</code>
              </p>
              <button 
                type="button" 
                className="demo-login-btn"
                onClick={handleDemoLogin}
                disabled={loading}
              >
                Quick Demo Login
              </button>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {/* Error Display */}
              {(error || clientError) && (
                <div className="error-banner">
                  <div className="error-content">
                    <span className="error-icon">⚠️</span>
                    <span>{error || clientError}</span>
                  </div>
                </div>
              )}

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  <Mail size={18} />
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="your.email@example.com"
                  disabled={loading}
                />
              </div>

              {/* Password Field */}
              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  <Lock size={18} />
                  Password
                </label>
                <div className="password-input-container">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" className="checkbox-input" />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <Link to="/forgot-password" className="forgot-password">
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <LogIn size={20} />
                    Sign In
                  </>
                )}
              </button>
            </form>

            {/* Social Login (Optional) */}
            <div className="social-login">
              <div className="divider">
                <span>Or continue with</span>
              </div>
              <div className="social-buttons">
                <button type="button" className="social-btn google-btn" disabled>
                  <img src="/icons/google.svg" alt="Google" />
                  Google
                </button>
                <button type="button" className="social-btn facebook-btn" disabled>
                  <img src="/icons/facebook.svg" alt="Facebook" />
                  Facebook
                </button>
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="auth-footer">
              <p>
                Don't have an account?{' '}
                <Link to="/register" className="auth-link">
                  Sign up here
                </Link>
              </p>
            </div>
          </div>

          {/* Auth Benefits Sidebar */}
          <div className="auth-sidebar">
            <div className="sidebar-content">
              <div className="benefits-list">
                <h3>Benefits of Creating an Account</h3>
                <div className="benefit-item">
                  <div className="benefit-icon">📦</div>
                  <div className="benefit-text">
                    <strong>Order Tracking</strong>
                    <span>Track your orders in real-time</span>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">❤️</div>
                  <div className="benefit-text">
                    <strong>Wishlist</strong>
                    <span>Save your favorite products</span>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">🎁</div>
                  <div className="benefit-text">
                    <strong>Exclusive Offers</strong>
                    <span>Get special discounts and deals</span>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">⚡</div>
                  <div className="benefit-text">
                    <strong>Faster Checkout</strong>
                    <span>Save your details for quick purchases</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;