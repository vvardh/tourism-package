import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
 import "../styles/CityCard.css";

const CityCard = ({ city, stateName }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/city/${encodeURIComponent(stateName)}/${encodeURIComponent(city.name)}`);
  };
  return (
    <div className="travel-card position-relative overflow-hidden shadow-lg">
      <img
      src={city.cardImage} alt={city.name}
        className="travel-image"
      />

      <div className="travel-overlay position-absolute bottom-0 start-0 end-0 text-white p-4">
        <h5 className="fw-bold" style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{city.name}</h5>

        <button className="btn reserve-btn w-100 py-2 rounded-pill fw-semibold" style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }} onClick={handleViewDetails}>
          View Details
        </button>
      </div>
    </div>
  );
};

export default CityCard;
