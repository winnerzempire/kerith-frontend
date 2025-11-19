import React, { useState } from "react";
import "./Quotation.css";

const RequestQuotation = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    product_details: "", // match Django model
    quantity: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess("");
    setError("");

    try {
      // Convert quantity to integer before sending
      const payload = {
        ...formData,
        quantity: parseInt(formData.quantity, 10),
      };

      const response = await fetch(
        "http://127.0.0.1:8000/api/inquiries/quotation-request/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        setSuccess("✅ Your quotation request has been submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          product_details: "",
          quantity: "",
          message: "",
        });
      } else {
        let errorData = {};
        try {
          errorData = await response.json(); // parse JSON safely
        } catch {
          errorData = { error: "Server returned an invalid response." };
        }
        setError(errorData.detail || errorData.error || "❌ Something went wrong.");
      }
    } catch (err) {
      console.error(err);
      setError("❌ Unable to reach the server. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="quotation-container">
      <div className="quotation-header">
        <h2>Request for Quotation</h2>
        <p>Kindly fill in the form below and we’ll get back to you with a quote.</p>
      </div>

      {success && <div className="success-msg">{success}</div>}
      {error && <div className="error-msg">{error}</div>}

      <form className="quotation-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label>Company Name (optional)</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label>Product Details</label>
          <input
            type="text"
            name="product_details"
            value={formData.product_details}
            onChange={handleChange}
            required
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label>Additional Message</label>
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            disabled={submitting}
          ></textarea>
        </div>

        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
};

export default RequestQuotation;
