import React from "react";
import "../styles/CardFlip.css";
import { useNavigate } from "react-router-dom";
const CardFlip = ({ state }) => {
   const navigate = useNavigate();

  const handleExplore = () => {
    navigate(`/city/${encodeURIComponent(state.name)}`);
  };
  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        {/* FRONT */}
        <div
          className="flip-card-front"
          style={{
            backgroundImage: `url(${state.image})`,
          }}
        >
          <div className="card-overlay">
            <h3 className="card-title">{state.name}</h3>
          </div>
        </div>

        {/* BACK */}
        <div
          className="flip-card-back"
          style={{
            backgroundImage: `url(${state.image})`,
          }}
        >
          <div className="card-overlay-back">
            <h4>{state.name}</h4>
            <p>{state.description}</p>
            <button className="btn btn-info text-white rounded-pill"  onClick={handleExplore}>
              Explore Cities
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardFlip;
