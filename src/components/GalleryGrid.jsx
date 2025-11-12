import "../styles/GalleryGrid.css";
import galleryData from "../data/galleryData";

const GalleryGrid = () => {
  return (
    <section className="gallery-section">
      <h2 className="gallery-title">Our Gallery</h2>
      <p className="gallery-subtitle">
        Take a look at our cozy rooms, clean facilities, and vibrant Hotel life.
      </p>

      <div className="gallery-grid">
        {galleryData.map((item, index) => (
          <div key={index} className="gallery-item">
            <img
              src={item.image}
              alt={item.title || `Gallery image ${index + 1}`}
              loading="lazy"
            />
            {item.title && (
              <div className="gallery-overlay">
                <span>{item.title}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default GalleryGrid;
