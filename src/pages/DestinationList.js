


import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import DestinationCards from "../components/DestinationCards";
import destinationsData from "../data/destinationsData";
import categoriesData from "../data/categoriesData"; // ✅ import your categories data
import "../styles/DestinationList.css";


const DestinationList = () => {
  const { category } = useParams();
  const navigate = useNavigate();

  // ✅ find the matching category (case-insensitive)
  const matchedCategory = categoriesData.find(
    (cat) => cat.title.toLowerCase() === category.toLowerCase()
  );

  // ✅ fallback image if no match found
  const bgImage =
    matchedCategory?.image ||
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828";

  // ✅ filter destinations
  const filteredDestinations = destinationsData.filter(
    (dest) => dest.category.toLowerCase() === category.toLowerCase()
  );

  // ✅ simple parallax effect
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallax = document.querySelector(".parallax-bg");
      if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="destination-list-page" >
      {/* ✅ Dynamic Background Image */}
      
      <div
        className="parallax-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          zIndex: -1,
        }}
      ></div>

      {/* ✅ Page Content */}
      <div className="container py-5 text-light" style={{ marginTop: "40px" }}>
        {/* Back Button */}
        <div className="d-flex justify-content-start mb-5 ">
          <Button
            variant="outline-light"
            onClick={() => navigate(-1)}
            className="back-btn"
             style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)"}}
          >
            ← Back to Categories
          </Button>
        </div>

        {/* Header Section */}
        <div className="text-center mb-5" >
          <h1 className="fw-bold" style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>Discover {category}</h1>
          <p>
            Explore breathtaking {category.toLowerCase()} destinations that
            inspire your next adventure.
          </p>
        </div>

        {/* Cards Section */}
        {filteredDestinations.length > 0 ? (
          <DestinationCards destinations={filteredDestinations} />
        ) : (
          <div className="text-center mt-5">
            <h3>No destinations found for "{category}"</h3>
            <Button
              className="primary-btn mt-3"
              onClick={() => navigate("/categories")}
            >
              Explore All Categories
            </Button>
          </div>
        )}
      </div>
      
    </div>
 
  );
};

export default DestinationList;
