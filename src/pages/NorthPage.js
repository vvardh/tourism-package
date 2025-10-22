import React, { useState, useEffect } from "react";
import CardFlip from "../components/CardFlip";
import statesNorth from "../data/statesNorth";
import "../styles/NorthPage.css";

const NorthPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCards, setVisibleCards] = useState([]);
  const [currentBrightness, setCurrentBrightness] = useState(0.85);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
      statesNorth.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => [...prev, index]);
        }, index * 100);
      });
    }, 800);

    return () => {
      clearTimeout(timer);
      setVisibleCards([]);
    };
  }, []);

  const handleBrightnessUp = () => {
    if (currentBrightness < 1) setCurrentBrightness(prev => prev + 0.1);
  };
  const handleBrightnessDown = () => {
    if (currentBrightness > 0.3) setCurrentBrightness(prev => prev - 0.1);
  };

  return (
    <div className="north-page-container">
      <div className="background-container">
        <img
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5"
          alt="North India"
          className="background-image"
          style={{ filter: `brightness(${currentBrightness})` }}
        />
        <div className="overlay"></div>
      </div>

      <div className="background-controls">
        <button className="bg-btn" onClick={handleBrightnessUp}>
          <i className="fas fa-sun"></i>
        </button>
        <button className="bg-btn" onClick={handleBrightnessDown}>
          <i className="fas fa-moon"></i>
        </button>
      </div>

      <div className="container position-relative z-1">
        <div className="text-center mb-5 fade-in">
          <h2 className="page-title gradient-text">Explore North India</h2>
          <p className="page-subtitle">
            Discover the majestic beauty and rich culture of Northern India
          </p>
        </div>

        {isLoading && (
          <div className="loading-container fade-in">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading beautiful destinations...</p>
          </div>
        )}

        <div className="states-grid">
          {statesNorth.map((state, index) => (
            <div
              key={index}
              className={`state-card-wrapper ${
                visibleCards.includes(index) ? "visible" : ""
              }`}
            >
              <CardFlip state={state} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NorthPage;
