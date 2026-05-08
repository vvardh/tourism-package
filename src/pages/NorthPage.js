import React, { useState, useEffect } from "react";
import CardFlip from "../components/CardFlip";
import statesNorth from "../data/statesNorth";
import "../styles/NorthPage.css";


const NorthPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCards, setVisibleCards] = useState([]);
  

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



  return (
    <div className="north-page-container" >
    

      <div className="container position-relative z-1">
        <div className="text-center mb-5 fade-in">
          <h2 className="page-title"  style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>Explore North India</h2>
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
