import { Link } from "react-router-dom";
import "../styles/HotelCard.css";

const HotelCard = ({ image, title, description, price, link }) => {
  return (
    <div className="hostel-card">
      <div className="hostel-card-image">
        <img src={image} alt={title} loading="lazy" />
      </div>

      <div className="hostel-card-body">
        <h3 className="hostel-card-title">{title}</h3>
        <p className="hostel-card-description">{description}</p>

        <div className="hostel-card-footer">
          <span className="hostel-card-price">₹{price} / night </span>
          <Link to={link || "/booking"} className="hostel-card-btn">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
