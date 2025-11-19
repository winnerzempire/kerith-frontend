import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css'; // Import component-specific CSS
import logo from "../../assets/KERITH TECHNOLOGY -01.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <img src={logo} alt="" width='240'/>
            </div>
            <p style={{color: ' #000000', marginBottom: '1rem', fontSize: '1rem'}}>
              Your trusted partner for printers and printer spareparts in Kenya. 
              Quality products at affordable prices.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-link">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-section">
            <h3>Categories</h3>
            <ul className="footer-links">
              <li><Link to="/category/smartphones">Printers/Copier</Link></li>
              <li><Link to="/category/laptops">Toners</Link></li>
              <li><Link to="/category/tablets">Spare parts</Link></li>
              <li><Link to="/category/accessories">Accessories</Link></li>
              <li><Link to="/category/home-appliances">Servce/Maintanance</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={18} className="contact-icon" />
                <span className="contact-text">Nairobi, Kenya</span>
              </div>
              <div className="contact-item">
                <Phone size={18} className="contact-icon" />
                <span className="contact-text">+254 727 735 633</span>
              </div>
              <div className="contact-item">
                <Mail size={18} className="contact-icon" />
                <span className="contact-text">kerithofficetechltd@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p style={{color: '#999999', fontSize: '0.875rem'}}>
            © 2024 kerith Store. All rights reserved.
          </p>
          <div style={{display: 'flex', gap: '1.5rem'}}>
            <Link to="/privacy" style={{color: '#999999', fontSize: '0.875rem'}}>
              Privacy Policy
            </Link>
            <Link to="/terms" style={{color: '#999999', fontSize: '0.875rem'}}>
              Terms of Service
            </Link>
            <Link to="/returns" style={{color: '#999999', fontSize: '0.875rem'}}>
              Returns Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;