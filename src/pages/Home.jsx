import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import HotelCard from "../components/HotelCard";
import GalleryGrid from "../components/GalleryGrid";
import Footer from "../components/Footer";
import roomsData from "../data/roomsData";
import "../styles/Home.css"; // Optional for additional page-specific styles

const Home = () => {
  // Pick a few featured rooms for the home page
  const featuredRooms = roomsData.slice(0, 3);

  return (
    <>
      <Navbar />
      <HeroSection />

      {/* Featured Rooms */}
      <section className="featured-rooms">
        <div className="container">
          <h2 className="section-title">Featured Rooms</h2>
          <p className="section-subtitle">
            Check out some of our most popular rooms
          </p>

          <div className="rooms-grid">
            {featuredRooms.map((room) => (
              <HotelCard
                key={room.id}
                image={room.image}
                title={room.title}
                description={room.description}
                price={room.price}
                link={`/booking/${room.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <GalleryGrid />

      {/* <Footer /> */}
    </>
  );
};

export default Home;
