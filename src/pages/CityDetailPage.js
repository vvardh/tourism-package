// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Carousel, Card, Button, Spinner } from "react-bootstrap";
// import axios from "axios";
// import NorthCitiesData from "../data/NorthCitiesData";
// import SouthCitiesData from "../data/SouthCitiesData";

// const CityDetailPage = () => {
//   const { stateName, cityName } = useParams();
//   const navigate = useNavigate();

//   const decodedStateName = decodeURIComponent(stateName);
//   const decodedCityName = decodeURIComponent(cityName);

//   // ✅ Get city data from North or South dataset
//   const cities =
//     NorthCitiesData[decodedStateName] ||
//     SouthCitiesData[decodedStateName] ||
//     [];

//   const city = cities.find((c) => c.name === decodedCityName);

//   const [weather, setWeather] = useState(null);
//   const [loadingWeather, setLoadingWeather] = useState(false);
//   const [errorWeather, setErrorWeather] = useState(null);

//   // ✅ Fetch live weather using WeatherAPI
//   useEffect(() => {
//     if (city && city.name) {
//       const apiKey = "7a0bbeb811d04ebe96765320251410"; // Replace with valid API key
//       const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(
//         city.name
//       )}`;

//       setLoadingWeather(true);
//       setErrorWeather(null);

//       axios
//         .get(url)
//         .then((res) => {
//           console.log("✅ WeatherAPI response:", res.data);
//           setWeather(res.data);
//         })
//         .catch((err) => {
//           console.error("❌ WeatherAPI error:", err.response?.data || err.message);
//           setErrorWeather(
//             err.response?.data?.error?.message || "Failed to load weather data."
//           );
//         })
//         .finally(() => {
//           setLoadingWeather(false);
//         });
//     }
//   }, [city]);

//   // If no city found
//   if (!city) {
//     return (
//       <div className="container text-center py-5 text-light">
//         <h2>City not found!</h2>
//         <button
//           className="btn btn-outline-light mt-3"
//           onClick={() => navigate(-1)}
//         >
//           &larr; Back
//         </button>
//       </div>
//     );
//   }

//   const images = city.images || [city.image];

//   // 🌈 Glassmorphism Style
//   const glassCardStyle = {
//     backdropFilter: "blur(16px) saturate(180%)",
//     backgroundColor: "rgba(255, 255, 255, 0.1)",
//     border: "1px solid rgba(255, 255, 255, 0.25)",
//     boxShadow: "0 8px 32px rgba(0, 0, 0, 0.37)",
//     borderRadius: "16px",
//     color: "#fff",
//   };

//   return (
//     <div
//       className="py-5 text-light"
//       style={{
//         backgroundImage: `url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80")`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundAttachment: "fixed", // Parallax effect
//         minHeight: "100vh",
//       }}
//     >
//       <div className="container py-5">
//         {/* Back Button */}
//         <Button
//           variant="outline-light"
//           className="mb-4"
//           onClick={() => navigate(-1)}
//         >
//           &larr; Back to Cities
//         </Button>

//         {/* ✅ Carousel */}
//         <Carousel className="mb-4" interval={3000}>
//           {images.map((img, index) => (
//             <Carousel.Item key={index}>
//               <img
//                 className="d-block w-100 rounded"
//                 src={img}
//                 alt={`${city.name} ${index + 1}`}
//                 style={{ maxHeight: "400px", objectFit: "cover" }}
//               />
//               {city.carouselTexts && city.carouselTexts[index] && (
//                 <Carousel.Caption>
//                   <h5 className="bg-dark bg-opacity-50 p-2 rounded">
//                     {city.carouselTexts[index]}
//                   </h5>
//                 </Carousel.Caption>
//               )}
//             </Carousel.Item>
//           ))}
//         </Carousel>

//         {/* Description */}
//         <Card className="mb-4" style={glassCardStyle}>
//           <Card.Body>
//             <Card.Title>Description</Card.Title>
//             <Card.Text>{city.description}</Card.Text>
//           </Card.Body>
//         </Card>

//         {/* ✅ Weather Section */}
//         <Card className="mb-4" style={glassCardStyle}>
//           <Card.Body>
//             <Card.Title>Live Weather in {city.name}</Card.Title>

//             {loadingWeather && (
//               <div className="text-center my-3">
//                 <Spinner animation="border" variant="light" /> <br />
//                 <small>Loading weather...</small>
//               </div>
//             )}

//             {errorWeather && (
//               <Card.Text className="text-danger">{errorWeather}</Card.Text>
//             )}

//             {weather?.current && (
//               <Card.Text>
//                 🌡 Temperature: {weather.current.temp_c}°C <br />
//                 🌤 Condition: {weather.current.condition.text} <br />
//                 💧 Humidity: {weather.current.humidity}% <br />
//                 🌬 Wind: {weather.current.wind_kph} kph
//               </Card.Text>
//             )}
//           </Card.Body>
//         </Card>

//         {/* Price */}
//         <Card className="mb-4" style={glassCardStyle}>
//           <Card.Body>
//             <Card.Title>Price</Card.Title>
//             <Card.Text>
//               Adults: ₹{city.price?.adults || 1000} <br />
//               Children: ₹{city.price?.children || 500}
//             </Card.Text>
//           </Card.Body>
//         </Card>

//         {/* Highlights */}
//         {city.highlights && city.highlights.length > 0 && (
//           <Card className="mb-4" style={glassCardStyle}>
//             <Card.Body>
//               <Card.Title>Highlights</Card.Title>
//               <ul>
//                 {city.highlights.map((h, idx) => (
//                   <li key={idx}>{h}</li>
//                 ))}
//               </ul>
//             </Card.Body>
//           </Card>
//         )}

//         {/* Itinerary */}
//         {city.itinerary && city.itinerary.length > 0 && (
//           <Card className="mb-4" style={glassCardStyle}>
//             <Card.Body>
//               <Card.Title>Itinerary</Card.Title>
//               <ul>
//                 {city.itinerary.map((item, idx) => (
//                   <li key={idx}>{item}</li>
//                 ))}
//               </ul>
//             </Card.Body>
//           </Card>
//         )}

//         {/* Reviews */}
//         {city.reviews && city.reviews.length > 0 && (
//           <Card className="mb-4" style={glassCardStyle}>
//             <Card.Body>
//               <Card.Title>Reviews</Card.Title>
//               {city.reviews.map((r, idx) => (
//                 <div key={idx} className="mb-2">
//                   <strong>{r.user}</strong>: {r.comment}
//                 </div>
//               ))}
//             </Card.Body>
//           </Card>
//         )}

//         {/* ✅ Enquire Now Button at the End */}
//         <div className="text-center mt-4">
//           <Button
//             variant="warning"
//             size="lg"
//             className="fw-bold"
//             onClick={() => alert(`Thank you for your interest in ${city.name}! We’ll contact you soon.`)}
//           >
//             Enquire Now
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CityDetailPage;




import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Carousel, Card, Button, Spinner } from "react-bootstrap";
import { motion } from "framer-motion";
import axios from "axios";
import NorthCitiesData from "../data/NorthCitiesData";
import SouthCitiesData from "../data/SouthCitiesData";
import "../styles/CityDetailPage.css";

const CityDetailPage = () => {
  const { stateName, cityName } = useParams();
  const navigate = useNavigate();

  const decodedStateName = decodeURIComponent(stateName);
  const decodedCityName = decodeURIComponent(cityName);

  // ✅ Get city data from North or South dataset
  const cities =
    NorthCitiesData[decodedStateName] ||
    SouthCitiesData[decodedStateName] ||
    [];

  const city = cities.find((c) => c.name === decodedCityName);

  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [errorWeather, setErrorWeather] = useState(null);
  const [currentBrightness, setCurrentBrightness] = useState(0.85);

  // ✅ Fetch live weather using WeatherAPI
  useEffect(() => {
    if (city && city.name) {
      const apiKey = "7a0bbeb811d04ebe96765320251410"; // Replace with valid API key
      const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(
        city.name
      )}`;

      setLoadingWeather(true);
      setErrorWeather(null);

      axios
        .get(url)
        .then((res) => {
          console.log("✅ WeatherAPI response:", res.data);
          setWeather(res.data);
        })
        .catch((err) => {
          console.error("❌ WeatherAPI error:", err.response?.data || err.message);
          setErrorWeather(
            err.response?.data?.error?.message || "Failed to load weather data."
          );
        })
        .finally(() => {
          setLoadingWeather(false);
        });
    }
  }, [city]);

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

  // If no city found
  if (!city) {
    return (
      <div className="city-detail-container">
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
            <h2 className="gradient-text mb-3">City not found!</h2>
            <p className="text-light mb-4">The city you're looking for doesn't exist.</p>
            <motion.button
              className="btn btn-primary px-4 py-2 rounded-pill fw-semibold border-0"
              style={{
                background: "linear-gradient(45deg, #ff6b6b, #feca57)",
              }}
              onClick={() => navigate(-1)}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(255, 107, 107, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              &larr; Back to Cities
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  const images = city.images || [city.image];

  return (
    <div className="city-detail-container">
      {/* Background with glass effect styling */}
      <div className="background-container">
        <img 
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="City Detail Background" 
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
          onClick={() => navigate(-1)}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          whileHover={{ 
            scale: 1.05,
            x: 5
          }}
        >
          <i className="fas fa-arrow-left me-2"></i>
          &larr; Back to Cities
        </motion.button>

        {/* Page Header */}
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title gradient-text mb-3">
            {city.name}
          </h1>
          <p className="page-subtitle">
            Discover the beauty and experiences of {city.name}, {decodedStateName}
          </p>
        </motion.div>

        {/* ✅ Carousel */}
        <motion.div
          className="mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Carousel interval={3000} className="glass-carousel rounded-4 overflow-hidden">
            {images.map((img, index) => (
              <Carousel.Item key={index}>
                <img
                  className="d-block w-100 carousel-image"
                  src={img}
                  alt={`${city.name} ${index + 1}`}
                />
                {city.carouselTexts && city.carouselTexts[index] && (
                  <Carousel.Caption className="glass-caption">
                    <h5 className="p-3 rounded-3">
                      {city.carouselTexts[index]}
                    </h5>
                  </Carousel.Caption>
                )}
              </Carousel.Item>
            ))}
          </Carousel>
        </motion.div>

        <div className="row g-4">
          {/* Description */}
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="glass-card h-100">
              <Card.Body className="p-4">
                <Card.Title className="gradient-text fs-3 mb-3">About {city.name}</Card.Title>
                <Card.Text className="text-light fs-5 lh-base">{city.description}</Card.Text>
              </Card.Body>
            </Card>
          </motion.div>

          {/* ✅ Weather Section */}
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="glass-card h-100">
              <Card.Body className="p-4">
                <Card.Title className="gradient-text fs-3 mb-3">Live Weather</Card.Title>

                {loadingWeather && (
                  <div className="text-center my-4">
                    <Spinner animation="border" variant="light" size="lg" /> 
                    <p className="text-light mt-2 mb-0">Loading weather data...</p>
                  </div>
                )}

                {errorWeather && (
                  <Card.Text className="text-warning fs-5">{errorWeather}</Card.Text>
                )}

                {weather?.current && (
                  <div className="weather-info text-light">
                    <div className="weather-item mb-2">
                      <i className="fas fa-temperature-high me-3 text-warning"></i>
                      <span className="fs-5">Temperature: {weather.current.temp_c}°C</span>
                    </div>
                    <div className="weather-item mb-2">
                      <i className="fas fa-cloud me-3 text-info"></i>
                      <span className="fs-5">Condition: {weather.current.condition.text}</span>
                    </div>
                    <div className="weather-item mb-2">
                      <i className="fas fa-tint me-3 text-primary"></i>
                      <span className="fs-5">Humidity: {weather.current.humidity}%</span>
                    </div>
                    <div className="weather-item">
                      <i className="fas fa-wind me-3 text-success"></i>
                      <span className="fs-5">Wind: {weather.current.wind_kph} kph</span>
                    </div>
                  </div>
                )}
              </Card.Body>
            </Card>
          </motion.div>

          {/* Price */}
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card className="glass-card h-100">
              <Card.Body className="p-4">
                <Card.Title className="gradient-text fs-3 mb-3">Package Pricing</Card.Title>
                <div className="price-info text-light">
                  <div className="price-item mb-3">
                    <i className="fas fa-user me-3 text-success"></i>
                    <span className="fs-5">Adults: ₹{city.price?.adults || 1000}</span>
                  </div>
                  <div className="price-item">
                    <i className="fas fa-child me-3 text-primary"></i>
                    <span className="fs-5">Children: ₹{city.price?.children || 500}</span>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </motion.div>

          {/* Highlights */}
          {city.highlights && city.highlights.length > 0 && (
            <motion.div 
              className="col-lg-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card className="glass-card h-100">
                <Card.Body className="p-4">
                  <Card.Title className="gradient-text fs-3 mb-3">Highlights</Card.Title>
                  <ul className="highlight-list text-light">
                    {city.highlights.map((h, idx) => (
                      <li key={idx} className="mb-2 fs-5">
                        <i className="fas fa-star me-2 text-warning"></i>
                        {h}
                      </li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>
            </motion.div>
          )}

          {/* Itinerary */}
          {city.itinerary && city.itinerary.length > 0 && (
            <motion.div 
              className="col-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Card className="glass-card">
                <Card.Body className="p-4">
                  <Card.Title className="gradient-text fs-3 mb-3">Itinerary</Card.Title>
                  <ul className="itinerary-list text-light">
                    {city.itinerary.map((item, idx) => (
                      <li key={idx} className="mb-3 fs-5">
                        <div className="d-flex align-items-start">
                          <span className="itinerary-number me-3">{idx + 1}</span>
                          <span>{item}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>
            </motion.div>
          )}

          {/* Reviews */}
          {city.reviews && city.reviews.length > 0 && (
            <motion.div 
              className="col-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Card className="glass-card">
                <Card.Body className="p-4">
                  <Card.Title className="gradient-text fs-3 mb-3">Traveler Reviews</Card.Title>
                  <div className="reviews-container">
                    {city.reviews.map((r, idx) => (
                      <div key={idx} className="review-item mb-4 p-3 glass-card-inner rounded-3">
                        <div className="d-flex align-items-center mb-2">
                          <i className="fas fa-user-circle me-3 text-warning fs-4"></i>
                          <strong className="text-light fs-5">{r.user}</strong>
                        </div>
                        <p className="text-light mb-0 fs-5 lh-base">{r.comment}</p>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          )}
        </div>

        {/* ✅ Enquire Now Button */}
        <motion.div 
          className="text-center mt-5 pt-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.button
            className="btn btn-enquire px-5 py-3 rounded-pill fw-bold fs-4 border-0"
            onClick={() => alert(`Thank you for your interest in ${city.name}! We'll contact you soon.`)}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 15px 35px rgba(255, 107, 107, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <i className="fas fa-paper-plane me-3"></i>
            Enquire Now
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default CityDetailPage;