// import React from "react";
// import { useParams, useNavigate, useLocation } from "react-router-dom";
// import CityCard from "../components/CityCard";
// import NorthCitiesData from "../data/NorthCitiesData";
// import SouthCitiesData from "../data/SouthCitiesData";

// const CityPage = () => {
//   const { stateName } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const decodedStateName = decodeURIComponent(stateName).toLowerCase().trim();

//   // Merge North and South
//   const allStates = { ...NorthCitiesData, ...SouthCitiesData };

//   // Normalize keys: lowercase and trim
//   const stateKey = Object.keys(allStates).find(
//     (key) => key.toLowerCase().trim() === decodedStateName
//   );

//   const cities = stateKey ? allStates[stateKey] : [];

//   // Get region from query param if provided
//   const searchParams = new URLSearchParams(location.search);
//   const region = searchParams.get("region"); // 'north' or 'south'

//   const handleBackToStates = () => {
//     if (region === "north") {
//       navigate("/destinations/north");
//     } else if (region === "south") {
//       navigate("/destinations/south");
//     } else {
//       navigate(-1); // fallback
//     }
//   };

//   if (cities.length === 0) {
//     return (
//       <div className="container text-center py-5">
//         <h2 className="text-light mb-3">
//           No cities found for "{decodedStateName}"
//         </h2>
//         <p className="text-light">Please go back and select another state.</p>
//         <button
//           className="btn btn-outline-light mt-3"
//           onClick={handleBackToStates}
//         >
//           &larr; Back to States
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div
//       className="min-vh-100 text-center py-5"
//       style={{
//         backgroundImage:
//           "url('https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundAttachment: "fixed",
//       }}
//     >
//       <div className="container position-relative">
//         <button
//           className="btn btn-outline-light mb-4"
//           onClick={handleBackToStates}
//         >
//           &larr; Back to States
//         </button>

//         <h2 className="text-light mb-5 fw-bold">Cities in {stateKey}</h2>

//         <div className="d-flex flex-wrap justify-content-center">
//           {cities.map((city, index) => (
//             <div key={index} className="m-2" style={{ minWidth: "250px" }}>
//               <CityCard city={city} stateName={stateKey} />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CityPage;



import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import CityCard from "../components/CityCard";
import NorthCitiesData from "../data/NorthCitiesData";
import SouthCitiesData from "../data/SouthCitiesData";
import "../styles/CityPage.css";

const CityPage = () => {
  const { stateName } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentBrightness, setCurrentBrightness] = useState(0.85);
  const [visibleCards, setVisibleCards] = useState([]);

  const decodedStateName = decodeURIComponent(stateName).toLowerCase().trim();

  // Merge North and South
  const allStates = { ...NorthCitiesData, ...SouthCitiesData };

  // Normalize keys: lowercase and trim
  const stateKey = Object.keys(allStates).find(
    (key) => key.toLowerCase().trim() === decodedStateName
  );

  const cities = stateKey ? allStates[stateKey] : [];

  // Get region from query param if provided
  const searchParams = new URLSearchParams(location.search);
  const region = searchParams.get("region"); // 'north' or 'south'

  // Stagger card animations
  useEffect(() => {
    if (cities.length > 0) {
      cities.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => [...prev, index]);
        }, index * 100);
      });
    }
  }, [cities]);

  const handleBackToStates = () => {
    if (region === "north") {
      navigate("/destinations/north");
    } else if (region === "south") {
      navigate("/destinations/south");
    } else {
      navigate(-1); // fallback
    }
  };

  // Background brightness controls
  const handleBrightnessUp = () => {
    if (currentBrightness < 1) {
      setCurrentBrightness(prev => prev + 0.1);
    }
  };

  const handleBrightnessDown = () => {
    if (currentBrightness > 0.3) {
      setCurrentBrightness(prev => prev - 0.1);
    }
  };

  if (cities.length === 0) {
    return (
      <div className="city-page-container">
        <div className="background-container">
          <img 
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
            alt="Scenic Background" 
            className="background-image" 
            style={{ filter: `brightness(${currentBrightness})` }}
          />
          <div className="overlay"></div>
        </div>

        <div className="background-controls">
          <button className="bg-btn" onClick={handleBrightnessUp} title="Increase Brightness">
            <i className="fas fa-sun"></i>
          </button>
          <button className="bg-btn" onClick={handleBrightnessDown} title="Decrease Brightness">
            <i className="fas fa-moon"></i>
          </button>
        </div>

        <div className="container text-center position-relative z-1 py-5">
          <motion.div
            className="error-container glass-card p-5 rounded-4 mx-auto"
            style={{ maxWidth: "500px" }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="gradient-text mb-3">
              No cities found for "{decodedStateName}"
            </h2>
            <p className="text-light mb-4">Please go back and select another state.</p>
            <motion.button
              className="btn btn-primary px-4 py-2 rounded-pill fw-semibold border-0"
              style={{
                background: "linear-gradient(45deg, #ff6b6b, #feca57)",
              }}
              onClick={handleBackToStates}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(255, 107, 107, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              &larr; Back to States
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="city-page-container">
      {/* Background with glass effect styling */}
      <div className="background-container">
        <img 
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Cities Background" 
          className="background-image" 
          style={{ filter: `brightness(${currentBrightness})` }}
        />
        <div className="overlay"></div>
      </div>

      {/* Background Controls */}
      <div className="background-controls">
        <button className="bg-btn" onClick={handleBrightnessUp} title="Increase Brightness">
          <i className="fas fa-sun"></i>
        </button>
        <button className="bg-btn" onClick={handleBrightnessDown} title="Decrease Brightness">
          <i className="fas fa-moon"></i>
        </button>
      </div>

      <div className="container position-relative z-1 py-5">
        {/* Back Button */}
        <motion.button
          className="btn back-button glass-card px-4 py-2 rounded-pill mb-4 border-0"
          onClick={handleBackToStates}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          whileHover={{ 
            scale: 1.05,
            x: 5
          }}
        >
          <i className="fas fa-arrow-left me-2"></i>
          &larr; Back to States
        </motion.button>

        {/* Page Title */}
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="page-title gradient-text">
            Cities in {stateKey}
          </h2>
          <p className="page-subtitle">
            Discover the beautiful destinations and experiences in {stateKey}
          </p>
        </motion.div>

        {/* Cities Grid */}
        <div className="cities-grid">
          {cities.map((city, index) => (
            <motion.div
              key={index}
              className={`city-card-wrapper ${visibleCards.includes(index) ? 'visible' : ''}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: index * 0.1,
                duration: 0.6,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -8,
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <CityCard city={city} stateName={stateKey} />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-5 pt-5"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="cta-section glass-card p-4 rounded-4 mx-auto" style={{ maxWidth: "500px" }}>
            <h4 className="gradient-text mb-3">Need Help Planning?</h4>
            <p className="text-light mb-4">
              Let us help you create the perfect itinerary for your journey through {stateKey}
            </p>
            <motion.button
              className="btn btn-primary px-4 py-2 rounded-pill fw-semibold border-0"
              style={{
                background: "linear-gradient(45deg, #ff6b6b, #feca57)",
              }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(255, 107, 107, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Our Experts
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CityPage;