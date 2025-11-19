import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI, orderAPI } from '../services/api';
import { User, Mail, Phone, MapPin, Edit, Save, X, ShoppingBag, Clock, CheckCircle, Truck } from 'lucide-react';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user, updateProfile, changePassword, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  // Address form state
  const [addressForm, setAddressForm] = useState({
    address: user?.address || '',
    city: user?.city || '',
    state: user?.state || '',
    zip_code: user?.zip_code || '',
  });

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });

  // Orders state
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Load user orders
  const loadOrders = async () => {
    if (activeTab === 'orders' && orders.length === 0) {
      setOrdersLoading(true);
      try {
        const response = await orderAPI.getMyOrders();
        setOrders(response.orders || []);
      } catch (error) {
        console.error('Failed to load orders:', error);
      } finally {
        setOrdersLoading(false);
      }
    }
  };

  React.useEffect(() => {
    loadOrders();
  }, [activeTab]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddressForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({ ...prev, [name]: value }));
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const result = await updateProfile({
        ...profileForm,
        address: addressForm
      });

      if (result.success) {
        setSuccess('Profile updated successfully!');
        setIsEditing(false);
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (passwordForm.new_password !== passwordForm.confirm_password) {
      setError('New passwords do not match');
      setLoading(false);
      return;
    }

    if (passwordForm.new_password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      const result = await changePassword({
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password,
      });

      if (result.success) {
        setSuccess('Password changed successfully!');
        setIsChangingPassword(false);
        setPasswordForm({
          current_password: '',
          new_password: '',
          confirm_password: '',
        });
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError('Failed to change password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setProfileForm({
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    });
    setAddressForm({
      address: user?.address || '',
      city: user?.city || '',
      state: user?.state || '',
      zip_code: user?.zip_code || '',
    });
  };

  const cancelPasswordChange = () => {
    setIsChangingPassword(false);
    setPasswordForm({
      current_password: '',
      new_password: '',
      confirm_password: '',
    });
  };

  const getOrderStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return <CheckCircle size={16} className="status-delivered" />;
      case 'shipped':
        return <Truck size={16} className="status-shipped" />;
      case 'processing':
        return <Clock size={16} className="status-processing" />;
      default:
        return <Clock size={16} className="status-pending" />;
    }
  };

  const getOrderStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return 'status-delivered';
      case 'shipped':
        return 'status-shipped';
      case 'processing':
        return 'status-processing';
      default:
        return 'status-pending';
    }
  };

  if (!user) {
    return (
      <div className="profile-page">
        <div className="container">
          <div className="not-authenticated">
            <h2>Please log in to view your profile</h2>
            <p>You need to be logged in to access this page.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        {/* Page Header */}
        <div className="profile-header">
          <div className="user-avatar">
            <div className="avatar-circle">
              <User size={32} />
            </div>
            <div className="user-info">
              <h1>{user.first_name} {user.last_name}</h1>
              <p>Member since {new Date(user.date_joined).getFullYear()}</p>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>
            Log Out
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="profile-tabs">
          <button
            className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={18} />
            Profile
          </button>
          <button
            className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <ShoppingBag size={18} />
            Orders
          </button>
          <button
            className={`tab ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <Lock size={18} />
            Security
          </button>
        </div>

        {/* Error & Success Messages */}
        {error && (
          <div className="message-banner error">
            <div className="message-content">
              <span className="message-icon">⚠️</span>
              <span>{error}</span>
            </div>
          </div>
        )}

        {success && (
          <div className="message-banner success">
            <div className="message-content">
              <span className="message-icon">✅</span>
              <span>{success}</span>
            </div>
          </div>
        )}

        {/* Profile Tab Content */}
        {activeTab === 'profile' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Personal Information</h2>
              {!isEditing && (
                <button
                  className="edit-btn"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit size={16} />
                  Edit Profile
                </button>
              )}
            </div>

            <form onSubmit={handleProfileSave} className="profile-form">
              <div className="form-section">
                <h3>Basic Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      <User size={16} />
                      First Name
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      value={profileForm.first_name}
                      onChange={handleProfileChange}
                      className="form-input"
                      disabled={!isEditing || loading}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      <User size={16} />
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="last_name"
                      value={profileForm.last_name}
                      onChange={handleProfileChange}
                      className="form-input"
                      disabled={!isEditing || loading}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      <Mail size={16} />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={profileForm.email}
                      onChange={handleProfileChange}
                      className="form-input"
                      disabled={!isEditing || loading}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      <Phone size={16} />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={profileForm.phone}
                      onChange={handleProfileChange}
                      className="form-input"
                      disabled={!isEditing || loading}
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Shipping Address</h3>
                <div className="form-group">
                  <label className="form-label">
                    <MapPin size={16} />
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={addressForm.address}
                    onChange={handleAddressChange}
                    className="form-input"
                    placeholder="123 Main Street"
                    disabled={!isEditing || loading}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      name="city"
                      value={addressForm.city}
                      onChange={handleAddressChange}
                      className="form-input"
                      placeholder="Nairobi"
                      disabled={!isEditing || loading}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">County</label>
                    <input
                      type="text"
                      name="state"
                      value={addressForm.state}
                      onChange={handleAddressChange}
                      className="form-input"
                      placeholder="Nairobi County"
                      disabled={!isEditing || loading}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Postal Code</label>
                    <input
                      type="text"
                      name="zip_code"
                      value={addressForm.zip_code}
                      onChange={handleAddressChange}
                      className="form-input"
                      placeholder="00100"
                      disabled={!isEditing || loading}
                    />
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={cancelEdit}
                    disabled={loading}
                  >
                    <X size={16} />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="spinner"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={16} />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </div>
        )}

        {/* Orders Tab Content */}
        {activeTab === 'orders' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Order History</h2>
            </div>

            {ordersLoading ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Loading your orders...</p>
              </div>
            ) : orders.length > 0 ? (
              <div className="orders-list">
                {orders.map((order) => (
                  <div key={order.id} className="order-card">
                    <div className="order-header">
                      <div className="order-info">
                        <h3>Order #{order.order_number}</h3>
                        <p className="order-date">
                          {new Date(order.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="order-status">
                        <span className={`status-badge ${getOrderStatusColor(order.status)}`}>
                          {getOrderStatusIcon(order.status)}
                          {order.status || 'Pending'}
                        </span>
                      </div>
                    </div>

                    <div className="order-details">
                      <div className="order-items">
                        {order.items?.slice(0, 2).map((item, index) => (
                          <div key={index} className="order-item">
                            <span className="item-name">{item.product_name}</span>
                            <span className="item-quantity">Qty: {item.quantity}</span>
                          </div>
                        ))}
                        {order.items?.length > 2 && (
                          <div className="more-items">
                            +{order.items.length - 2} more items
                          </div>
                        )}
                      </div>
                      <div className="order-total">
                        KSh {order.total?.toLocaleString()}
                      </div>
                    </div>

                    <div className="order-actions">
                      <button className="view-order-btn">
                        View Order Details
                      </button>
                      {order.status === 'delivered' && (
                        <button className="reorder-btn">
                          Reorder
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <ShoppingBag size={48} />
                <h3>No orders yet</h3>
                <p>Your order history will appear here once you make a purchase.</p>
                <button 
                  className="btn-primary"
                  onClick={() => window.location.href = '/products'}
                >
                  Start Shopping
                </button>
              </div>
            )}
          </div>
        )}

        {/* Security Tab Content */}
        {activeTab === 'security' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Security Settings</h2>
              {!isChangingPassword && (
                <button
                  className="edit-btn"
                  onClick={() => setIsChangingPassword(true)}
                >
                  <Edit size={16} />
                  Change Password
                </button>
              )}
            </div>

            {!isChangingPassword ? (
              <div className="security-info">
                <div className="info-card">
                  <h3>Password</h3>
                  <p>Last changed: {user.last_password_change ? new Date(user.last_password_change).toLocaleDateString() : 'Never'}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePasswordSave} className="password-form">
                <div className="form-section">
                  <h3>Change Password</h3>
                  
                  <div className="form-group">
                    <label className="form-label">Current Password</label>
                    <input
                      type="password"
                      name="current_password"
                      value={passwordForm.current_password}
                      onChange={handlePasswordChange}
                      className="form-input"
                      placeholder="Enter current password"
                      disabled={loading}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      name="new_password"
                      value={passwordForm.new_password}
                      onChange={handlePasswordChange}
                      className="form-input"
                      placeholder="At least 6 characters"
                      disabled={loading}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password"
                      name="confirm_password"
                      value={passwordForm.confirm_password}
                      onChange={handlePasswordChange}
                      className="form-input"
                      placeholder="Confirm new password"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={cancelPasswordChange}
                    disabled={loading}
                  >
                    <X size={16} />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="spinner"></div>
                        Changing Password...
                      </>
                    ) : (
                      <>
                        <Save size={16} />
                        Change Password
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;