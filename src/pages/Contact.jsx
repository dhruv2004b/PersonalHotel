import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you, ${formData.name}! Your message has been sent. We will contact you at ${formData.email}.`
    );
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Navbar />

      {/* Contact Hero */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>
            Have questions or need help with your booking? Reach out to us!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            <strong>Address:</strong> 123 Hotel Street, City, Country
          </p>
          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>
          <p>
            <strong>Email:</strong> info@personalhotel.com
          </p>
          <p>
            <strong>Opening Hours:</strong> 24/7
          </p>
        </div>

        <div className="contact-form-wrapper">
          <h2>Send Us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </label>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      {/* <Footer /> */}
    </>
  );
};

export default Contact;
