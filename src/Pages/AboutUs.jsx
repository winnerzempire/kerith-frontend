import React from 'react';
import { Helmet } from 'react-helmet-async';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-us-page">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>About Us | Kerith Office Technology Limited</title>
        <meta
          name="description"
          content="Kerith Office Technology Limited is Kenya’s trusted source for printers, copiers, toners, and office equipment. Discover our story, values, and why we’re the preferred partner for businesses across Kenya."
        />
        <meta
          name="keywords"
          content="Kerith Office Technology, printers Kenya, toners Nairobi, office equipment, copier sales Kenya, printer maintenance"
        />
        <meta property="og:title" content="About Kerith Office Technology" />
        <meta
          property="og:description"
          content="Leading provider of printers, copiers, and office supplies in Kenya. Learn more about our story and values."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kerith.co.ke/about" />
        <meta property="og:image" content="/images/about-banner.jpg" />
        <link rel="canonical" href="https://kerith.co.ke/about" />
      </Helmet>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="aboutcontainer">
          <h1>About Us</h1>
          <p className="intro">
            We are <strong>Kerith Office Technology Limited</strong>, a leading provider of office equipment and supplies in Kenya.  
            From printers and copiers to toners and spare parts — we’ve got you covered.
          </p>
        </div>
      </section>

      {/* Our Story / Mission */}
      <section className="about-story container">
        <h2>Our Story</h2>
        <p>
          Every printer and printing solution we offer is carefully selected to meet the needs of 
          modern businesses and individuals. From small offices to large enterprises, 
          our products are designed to ensure efficiency, reliability, and high-quality output.
        </p>
        <p>
          Our journey is guided by innovation, integrity, and a passion for delivering printing 
          solutions that make work simpler and more productive. Every service, from installation to maintenance, 
          is crafted to provide a seamless experience for our customers.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="about-why container">
        <h2>Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>Wide Selection</h3>
            <p>We stock top brands like Kyocera, Konica Minolta, Ricoh, HP, and more.</p>
          </div>
          <div className="feature">
            <h3>Expert Support</h3>
            <p>Our technician team is ready to assist you with installation, servicing, and spares.</p>
          </div>
          <div className="feature">
            <h3>Fast Delivery</h3>
            <p>We deliver across Kenya — with same-day delivery available in Nairobi.</p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="about-values container">
        <h2>Our Values</h2>
        <ul className="values-list">
          <li><strong>Integrity:</strong> We conduct business transparently and honestly.</li>
          <li><strong>Quality:</strong> We select only reliable products and genuine parts.</li>
          <li><strong>Customer Focus:</strong> Your satisfaction is our top priority.</li>
          <li><strong>Innovation:</strong> We stay ahead with the latest printing technologies.</li>
        </ul>
      </section>

      {/* Meet the Team */}
      <section className="about-team container">
        <h2>Meet the Team</h2>
        <p>
          Our team of experienced professionals brings decades of combined experience 
          in the print and office technology industry.
        </p>
        {/* Optionally add team images or client logos here */}
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to upgrade your office printing?</h2>
          <a href="/products" className="btn-aboutus" aria-label="Shop office printers and supplies">
            Shop Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
