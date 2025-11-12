import { Link } from "react-router-dom";
import "../styles/HeroSection.css";
import heroImage from "../assets/hero.jpg"; // Replace with your own image

const HeroSection = () => {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Personal Hotel</h1>
          <p className="hero-subtitle">
            Experience comfort, convenience, and community — your home away from home.
          </p>
          <div className="hero-buttons">
            <Link to="/rooms" className="btn btn-primary">
              View Rooms
            </Link>
            <Link to="/booking" className="btn btn-secondary">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
