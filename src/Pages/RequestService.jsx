import React, { useState } from "react";
import "./RequestService.css";

const RequestService = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceType: "",
    description: "",
    preferredDate: "",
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
      const response = await fetch(
        "http://127.0.0.1:8000/api/inquiries/service-request/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setSuccess("✅ Your service request has been submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          serviceType: "",
          description: "",
          preferredDate: "",
          message: "",
        });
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
    <div className="service-container">
      <div className="service-header">
        <h2>Request for Service</h2>
        <p>Please fill in your details below and describe the service you need. We’ll get back to you shortly.</p>
      </div>

      {success && <div className="success-msg">{success}</div>}
      {error && <div className="error-msg">{error}</div>}

      <form className="service-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name*</label>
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
          <label>Email Address*</label>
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
          <label>Phone Number*</label>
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
          <label>Service Type*</label>
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            required
            disabled={submitting}
          >
            <option value="">Select Service</option>
            <option value="installation">Installation</option>
            <option value="maintenance">Maintenance</option>
            <option value="repair">Repair</option>
            <option value="consultation">Consultation</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Service Description*</label>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the service you need..."
            required
            disabled={submitting}
          ></textarea>
        </div>

        <div className="form-group">
          <label>Preferred Service Date</label>
          <input
            type="date"
            name="preferredDate"
            value={formData.preferredDate}
            onChange={handleChange}
            disabled={submitting}
          />
        </div>

        <div className="form-group">
          <label>Additional Message</label>
          <textarea
            name="message"
            rows="3"
            value={formData.message}
            onChange={handleChange}
            placeholder="Any other details?"
            disabled={submitting}
          ></textarea>
        </div>

        <button type="submit" className="service-btn" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
};

export default RequestService;
