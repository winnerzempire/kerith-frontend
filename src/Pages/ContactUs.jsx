import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import "./ContactUs.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/inquiries/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess("✅ Thank you! Your message has been sent successfully.");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        const errorData = await response.json();
        setError(
          errorData.detail ||
            "❌ Something went wrong. Please check your details and try again."
        );
      }
    } catch (err) {
      console.error(err);
      setError("❌ Unable to reach the server. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contactus-wrapper">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Contact Us | Kerith Office Technology Limited</title>
        <meta
          name="description"
          content="Get in touch with Kerith Office Technology Limited. We're here to help with all your office equipment, printer, and toner needs across Kenya."
        />
        <meta
          name="keywords"
          content="Contact Kerith Office Technology, printers Kenya, toner supplier, office equipment Nairobi"
        />
        <meta property="og:title" content="Contact Kerith Office Technology Limited" />
        <meta
          property="og:description"
          content="Reach out to us for printer sales, servicing, or office equipment support. Located in Nairobi, serving all of Kenya."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kerith.co.ke/contact" />
        <link rel="canonical" href="https://kerith.co.ke/contact" />
      </Helmet>

      <div className="contactus-container">
        {/* LEFT SIDE — Contact Info */}
        <div className="contactus-info">
          <h1>Contact Us</h1>
          <p>
            We’d love to hear from you. Reach out to us through any of these
            channels.
          </p>

          <div className="info-block">
            <h4>📞 Call Us</h4>
            <p>
              <a href="tel:+254727735633" aria-label="Call Kerith Office Technology">
                +254 727 735633
              </a>
            </p>
          </div>

          <div className="info-block">
            <h4>✉️ Email Us</h4>
            <p>
              <a
                href="mailto:kerithofficetechltd@gmail.com"
                aria-label="Email Kerith Office Technology"
              >
                kerithofficetechltd@gmail.com
              </a>
            </p>
          </div>

          <div className="info-block">
            <h4>📍 Visit Us</h4>
            <address>
              2nd Floor, Room 205, Ramogi House, Luthuli Avenue, Nairobi, Kenya
            </address>
          </div>
        </div>

        {/* RIGHT SIDE — Contact Form */}
        <div className="contactus-form">
          {success && <div className="success-msg">{success}</div>}
          {error && <div className="error-msg">{error}</div>}

          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit} aria-label="Contact Form">
            <div className="form-group">
              <label htmlFor="name">Full Name*</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={submitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address*</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={submitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number*</label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                disabled={submitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message*</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                required
                disabled={submitting}
              ></textarea>
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      {/* MAP SECTION */}
      <div className="contactus-map">
        <iframe
          title="Kerith Office Technology Location"
          src="https://www.google.com/maps/embed?pb=YOUR_MAP_EMBED_CODE"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactUs;
