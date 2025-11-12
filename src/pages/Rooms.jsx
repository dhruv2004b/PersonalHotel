import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HotelCard from "../components/HotelCard";
import roomsData from "../data/roomsData";
import "../styles/Rooms.css"; // Optional CSS for page-specific styles

const Rooms = () => {
  return (
    <>
      <Navbar />

      {/* Rooms Hero Section */}
      <section className="rooms-hero">
        <div className="rooms-hero-content">
          <h1>Our Rooms</h1>
          <p>
            Choose the perfect room for your stay. Comfortable, affordable, and
            designed to make you feel at home.
          </p>
        </div>
      </section>

      {/* Rooms Grid Section */}
      <section className="rooms-section container">
        <h2 className="section-title">All Rooms</h2>
        <p className="section-subtitle">
          Browse through our rooms and select the one that suits you best.
        </p>

        <div className="rooms-grid">
          {roomsData.map((room) => (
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
      </section>

      {/* <Footer /> */}
    </>
  );
};

export default Rooms;
