import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState(""); // ✅ success state

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Show success message
    setSuccessMessage(`✅ Thanks ${formData.firstName}, your message has been received!`);

    // Clear form after submit
    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      message: "",
    });
  }

  return (
    <div className="page-container">
      <h1>Contact Me</h1>

      {/* Contact Info */}
      <div className="contact-panel">
        <h2>Get in Touch</h2>
        <p><strong>Email:</strong> ecevik@my.centennialcollege.ca</p>
        <p><strong>Phone:</strong> +1 (555) 123-4567</p>
        <p><strong>Location:</strong> Toronto, ON, Canada</p>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          First Name:
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Last Name:
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Contact Number:
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </label>
        <label>
          Email Address:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Message:
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
          />
        </label>
        <button type="submit">Send Message</button>
      </form>

      {/* ✅ Success Message */}
      {successMessage && <div className="success-box">{successMessage}</div>}
    </div>
  );
}
