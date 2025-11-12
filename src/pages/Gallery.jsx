import Navbar from "../components/Navbar";
import GalleryGrid from "../components/GalleryGrid";
import Footer from "../components/Footer";
import "../styles/Gallery.css"; // Optional CSS for gallery-specific styling

const Gallery = () => {
  return (
    <>
      <Navbar />

      {/* Gallery Hero Section */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <h1>Our Gallery</h1>
          <p>
            Explore our Hotel through pictures — from cozy rooms to vibrant common areas.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <GalleryGrid />

      {/* <Footer /> */}
    </>
  );
};

export default Gallery;
