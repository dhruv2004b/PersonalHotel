import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import roomsData from "../data/roomsData";
import "../styles/Booking.css";

const Booking = () => {
  const { id } = useParams();

  // Find room based on URL param if available
  const [room, setRoom] = useState(null);

  useEffect(() => {
    if (id) {
      const foundRoom = roomsData.find((r) => r.id === parseInt(id));
      setRoom(foundRoom || null);
    }
  }, [id]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle room dropdown selection
  const handleRoomSelect = (e) => {
    const selectedId = parseInt(e.target.value);
    const selectedRoom = roomsData.find((r) => r.id === selectedId);
    setRoom(selectedRoom);
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!room) return alert("Please select a room first!");

    alert(
      `Booking confirmed for ${formData.name} in ${room.title} from ${formData.checkIn} to ${formData.checkOut}`
    );

    // Reset form
    setFormData({
      name: "",
      email: "",
      checkIn: "",
      checkOut: "",
      guests: 1,
    });
  };

  return (
    <>
      <Navbar />

      {/* If no room is selected */}
      {!room ? (
        <div className="booking-select-room container">
          <h2>Select a Room to Book</h2>
          <select onChange={handleRoomSelect} defaultValue="">
            <option value="" disabled>
              -- Choose a Room --
            </option>
            {roomsData.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title} — ₹{r.price}/night
              </option>
            ))}
          </select>
        </div>
      ) : (
        <>
          {/* Booking Hero */}
          <section
            className="booking-hero"
            style={{ backgroundImage: `url(${room.image})` }}
          >
            <div className="booking-hero-content">
              <h1>Book {room.title}</h1>
              <p>Price: ₹{room.price} per night</p>
            </div>
          </section>

          {/* Booking Form */}
          <section className="booking-section container">
            <h2>Booking Form</h2>
            <form className="booking-form" onSubmit={handleSubmit}>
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
                Check-in Date
                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Check-out Date
                <input
                  type="date"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Guests
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  min="1"
                  max="10"
                  onChange={handleChange}
                  required
                />
              </label>

              <button type="submit">Confirm Booking</button>
            </form>
          </section>
        </>
      )}

      {/* <Footer /> */}
    </>
  );
};

export default Booking;
