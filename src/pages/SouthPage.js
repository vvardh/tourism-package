import React, { useState, useEffect } from "react";
import CardFlip from "../components/CardFlip";
import statesSouth from "../data/statesSouth";
import "../styles/SouthPage.css";


const SouthPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCards, setVisibleCards] = useState([]);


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

  

  return (
    <div className="south-page">
     

      {/* ✅ Page Content */}
      <div className="container text-center">
        <div className="text-center mb-5 fade-in">
          <h2 className="page-title"  style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>Explore South India</h2>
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
