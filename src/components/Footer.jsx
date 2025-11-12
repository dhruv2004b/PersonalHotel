import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";
import logo from "../assets/logo.png"; // Adjust path if needed

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo and Description */}
        <div className="footer-brand">
          <img src={logo} alt="Hotel Logo" />
          <h2>Personal Hotel</h2>
          <p>
            Your home away from home — clean, comfortable, and affordable rooms
            for students and travelers alike.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/rooms">Rooms</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/booking">Booking</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>📍 123 Main Street, Cityville</p>
          <p>📞 +1 (234) 567-8901</p>
          <p>✉️ info@personalhotel.com</p>
          <p>🌐 📷 🐦</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; {currentYear} Personal Hotel. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
