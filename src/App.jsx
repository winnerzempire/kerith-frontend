import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

// Layout Components
import Header from './Components/Layout/Header';
import Footer from './Components/Layout/Footer';

// Page Components
import Home from './Pages/Home';
import ProductDetail from './Pages/ProductDetail';
import ProductsPage from './Pages/ProductPage';
import CartPage from './Pages/CartPage';
import OrderConfirmation from './Pages/OrderCofirmation';
import LoginPage from './Pages/Auth/LoginPage';
import RegisterPage from './Pages/Auth/RegisterPage';
import ProfilePage from './Pages/ProfilePage';
import RequestQuotation from "./Pages/Quotation";
import RequestService from "./Pages/RequestService";
import ContactUs from "./Pages/ContactUs";
import CheckoutPage from './Pages/CheckoutPage';
import NewArrivals from './Pages/NewArrivals';
import WhatsAppButton from './Components/WhatsAppButton';
import AboutUs from './Pages/AboutUs';
import ProductList from './Pages/ProductList';

// Temporary placeholder components
const Wishlist = () => (
  <div className="main-content" style={{backgroundColor: '#D8D5BE', minHeight: '60vh'}}>
    <div className="container">
      <div style={{ 
        textAlign: 'center', 
        padding: '4rem 0',
        color: '#000000'
      }}>
        <h1 style={{fontSize: '2.5rem', marginBottom: '1rem', color: '#000000'}}>
          Wishlist
        </h1>
        <p style={{fontSize: '1.25rem', marginBottom: '2rem', color: '#000000'}}>
          Your wishlist is empty
        </p>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          {/* ADD THIS CATEGORY ROUTE */}
          <Route path="/category/:categorySlug" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          {/* <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} /> */}
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/quotation" element={<RequestQuotation />} />
          <Route path="/request-service" element={<RequestService />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/new-arrivals" element={<NewArrivals />} />
          <Route path="/about-us" element={<AboutUs />} />
        </Routes>
         <WhatsAppButton />
        <Footer />
        <ToastContainer />
      </div>
    </Router>
  );
}

export default App;