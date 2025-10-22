import React, { useState, useEffect } from "react";
import CardFlip from "../components/CardFlip";
import statesSouth from "../data/statesSouth";
import "../styles/SouthPage.css";

const SouthPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCards, setVisibleCards] = useState([]);
  const [brightness, setBrightness] = useState(0.8);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
      statesSouth.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards((prev) => [...prev, index]);
        }, index * 100);
      });
    }, 800);

    return () => {
      clearTimeout(timer);
      setVisibleCards([]);
    };
  }, []);

  const handleBrightnessUp = () => {
    if (brightness < 1) setBrightness((prev) => prev + 0.1);
  };

  const handleBrightnessDown = () => {
    if (brightness > 0.3) setBrightness((prev) => prev - 0.1);
  };

  return (
    <div className="south-page">
      {/* ✅ Fixed background container */}
      <div className="background-container">
        <img
          src="https://images.unsplash.com/photo-1588418075872-bdcfade31968?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="South India Landscape"
          className="background-image"
          style={{ filter: `brightness(${brightness})` }}
        />
        <div className="overlay"></div>
      </div>

      {/* ✅ Brightness controls */}
      <div className="brightness-controls">
        <button className="brightness-btn" onClick={handleBrightnessUp}>
          <i className="fas fa-sun"></i>
        </button>
        <button className="brightness-btn" onClick={handleBrightnessDown}>
          <i className="fas fa-moon"></i>
        </button>
      </div>

      {/* ✅ Page Content */}
      <div className="container text-center">
        <div className="text-center mb-5 fade-in">
          <h2 className="page-title gradient-text">Explore South India</h2>
          <p className="page-subtitle">
            Discover the vibrant culture, architecture, and nature of South India.
          </p>
        </div>

        {isLoading ? (
          <div className="loading-container fade-in">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading destinations...</p>
          </div>
        ) : (
          <div className="states-grid">
            {statesSouth.map((state, index) => (
              <div
                key={index}
                className={`state-card-wrapper ${visibleCards.includes(index) ? "visible" : ""}`}
              >
                <CardFlip state={state} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SouthPage;
