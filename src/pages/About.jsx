import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/About.css"; // Optional CSS for styling

const About = () => {
  return (
    <>
      <Navbar />

      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About Personal Hotel</h1>
          <p>
            Welcome to Personal Hotel — your cozy, convenient home away from home.
            Whether you're traveling for work, study, or leisure, we provide
            comfortable rooms, modern facilities, and a friendly environment.
          </p>
        </div>
      </section>

      <section className="about-section container">
        <div className="about-text">
          <h2>Our Mission</h2>
          <p>
            At Personal Hotel, our mission is to offer safe, affordable, and
            welcoming accommodations for travelers from all over the world.
            We aim to create a community where guests feel at home and can
            make lasting memories.
          </p>

          <h2>Our Facilities</h2>
          <ul>
            <li>Comfortable private and shared rooms</li>
            <li>Free Wi-Fi throughout the hostel</li>
            <li>Common lounge and study areas</li>
            <li>Clean and modern bathrooms</li>
            <li>Rooftop terrace and outdoor spaces</li>
            <li>24/7 friendly reception and security</li>
          </ul>

          <h2>Why Choose Us?</h2>
          <p>
            We combine comfort, affordability, and community. From solo travelers
            to families, everyone can enjoy a stay that's cozy, safe, and
            memorable. Join us and experience Hotel life like never before.
          </p>
        </div>

        <div className="about-image">
          <img src="/images/about.jpg" alt="About Hotel" />
        </div>
      </section>

      {/* <Footer /> */}
    </>
  );
};

export default About;
