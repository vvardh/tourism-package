

//CityDetailPage.js
import React, { useEffect, useState } from "react"; 
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button, Spinner } from "react-bootstrap";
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
  
  const cities =
    NorthCitiesData[decodedStateName] ||
    SouthCitiesData[decodedStateName] ||
    [];
  const city = cities.find((c) => c.name === decodedCityName);
  
  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [errorWeather, setErrorWeather] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sample reviews data with avatars, names, comments, and ratings
  const sampleReviews = [
    {
      id: 1,
      user: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      comment: "Absolutely breathtaking experience! The guides were knowledgeable and the scenery was out of this world. Can't wait to visit again!",
      date: "2 weeks ago"
    },
    {
      id: 2,
      user: "Mike Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 4,
      comment: "Great value for money. The accommodation was comfortable and the activities were well-organized. Some spots were crowded though.",
      date: "1 month ago"
    },
    {
      id: 3,
      user: "Emma Davis",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      comment: "Perfect family vacation! Our kids loved every moment. The food was amazing and the staff went above and beyond to make us feel welcome.",
      date: "3 weeks ago"
    },
    {
      id: 4,
      user: "Alex Rodriguez",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 4,
      comment: "Adventure of a lifetime! The hiking trails were challenging but rewarding. Beautiful landscapes and professional organization.",
      date: "2 months ago"
    },
    {
      id: 5,
      user: "Priya Sharma",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 5,
      comment: "Cultural immersion at its best! Learned so much about local traditions. The sunset views were absolutely magical.",
      date: "1 week ago"
    },
    {
      id: 6,
      user: "James Wilson",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
      rating: 4,
      comment: "Well-organized tour with excellent guides. The accommodations were comfortable and the food was delicious. Would recommend!",
      date: "3 months ago"
    }
  ];

  // Use city reviews if available, otherwise use sample reviews
  const enhancedReviews = city?.reviews?.map((review, index) => ({
    ...review,
    avatar: review.avatar || sampleReviews[index % sampleReviews.length].avatar,
    rating: review.rating || sampleReviews[index % sampleReviews.length].rating,
    date: review.date || sampleReviews[index % sampleReviews.length].date,
    user: review.user || sampleReviews[index % sampleReviews.length].user,
    comment: review.comment || sampleReviews[index % sampleReviews.length].comment
  })) || sampleReviews;

  // Calculate average rating
  const averageRating = enhancedReviews.length > 0 
    ? (enhancedReviews.reduce((sum, review) => sum + review.rating, 0) / enhancedReviews.length).toFixed(1)
    : "0.0";

  // Function to render star ratings
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i
        key={index}
        className={`fas fa-star ${index < rating ? "text-warning" : "text-secondary"}`}
      ></i>
    ));
  };

  // Function to render average rating stars
  const renderAverageStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return Array.from({ length: 5 }, (_, index) => {
      if (index < fullStars) {
        return <i key={index} className="fas fa-star text-warning"></i>;
      } else if (index === fullStars && hasHalfStar) {
        return <i key={index} className="fas fa-star-half-alt text-warning"></i>;
      } else {
        return <i key={index} className="far fa-star text-secondary"></i>;
      }
    });
  };

  const handleClick = () => {
    navigate("/contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ Fetch live weather using WeatherAPI
  useEffect(() => {
    if (city && city.name) {
      const apiKey = "7a0bbeb811d04ebe96765320251410";
      const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city.name)}`;
      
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
          setErrorWeather(err.response?.data?.error?.message || "Failed to load weather data.");
        })
        .finally(() => {
          setLoadingWeather(false);
        });
    }
  }, [city]);

  // Auto-slide effect
  useEffect(() => {
    const images = city?.images || (city?.image ? [city.image] : []);
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [city, currentIndex]);

  // Carousel navigation
  const handleNext = () => {
    const images = city?.images || (city?.image ? [city.image] : []);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    const images = city?.images || (city?.image ? [city.image] : []);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleSelect = (selectedIndex) => setCurrentIndex(selectedIndex);

  // If no city found
  if (!city) {
    return (
      <div className="city-detail-container" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }} >
        <div className="container text-center position-relative z-1 py-5"  style={{ marginTop: "40px" }}>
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
  const carouselTexts = city.carouselTexts || [];

  return (
    <div className="city-detail-container" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${city.cardImage || city.images?.[0]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        color: "white",
        padding: "20px",
        position: "relative"
      }}>
      
      <div className="container position-relative z-1 py-5"  style={{ marginTop: "40px" }}>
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
          style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)"}}
        >
          {/* <i className="fas fa-arrow-left me-2"></i> */}
          &larr; Back to Cities
        </motion.button>

        {/* Page Header */}
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title mb-3" style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>
            {city.name}
          </h1>
          <p className="page-subtitle">
            Discover the beauty and experiences of {city.name}, {decodedStateName}
          </p>
        </motion.div>

        {/* ✅ REDESIGNED CAROUSEL - Glassmorphism Style */}
        <motion.div
          className="mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="city-carousel-container">
            <div className="city-carousel-wrapper">
              <button
                className="city-side-nav-btn city-prev-btn"
                onClick={handlePrev}
              >
                ‹
              </button>

              <div className="city-carousel-inner-wrapper">
                <div
                  className="city-carousel-track"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  {images.map((img, index) => (
                    <div className="city-slide" key={index}>
                      <div className="city-slide-image-container">
                        <img
                          src={img}
                          alt={`${city.name} ${index + 1}`}
                          className="city-slide-img"
                          onError={(e) => {
                            e.target.src = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80";
                          }}
                        />
                      </div>
                      {/* Text below the image */}
                      {carouselTexts[index] && (
                        <div className="city-slide-text-below">
                          <h2 className="city-slide-title" >{carouselTexts[index]}</h2>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="city-side-nav-btn city-next-btn"
                onClick={handleNext}
              >
                ›
              </button>
            </div>

            {/* Indicators */}
            {images.length > 1 && (
              <div className="city-carousel-indicators">
                {images.map((_, i) => (
                  <div
                    key={i}
                    className={`city-indicator ${i === currentIndex ? "city-indicator-active" : ""}`}
                    onClick={() => handleSelect(i)}
                  ></div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Rest of your existing content */}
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

          {/* Weather Section */}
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

          {/* 🗣️ ENHANCED REVIEWS SECTION with Average Rating */}
          {enhancedReviews.length > 0 && (
            <motion.div
              className="col-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Card className="glass-card">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
                    <div>
                      <Card.Title className="gradient-text fs-3 mb-2">Traveler Reviews</Card.Title>
                      <p className="text-light mb-0">What our guests say about their experience</p>
                    </div>
                    <div className="city-average-rating-box text-center">
                      <div className="city-average-rating-score">{averageRating}</div>
                      <div className="city-average-rating-stars">
                        {renderAverageStars(parseFloat(averageRating))}
                      </div>
                      <div className="city-average-rating-text">
                        Based on {enhancedReviews.length} reviews
                      </div>
                    </div>
                  </div>
                  <div className="city-reviews-grid">
                    {enhancedReviews.map((review) => (
                      <div key={review.id} className="city-review-card glass-card-inner rounded-4 p-4">
                        <div className="city-review-header mb-3">
                          <div className="city-reviewer-info d-flex align-items-center">
                            <img 
                              src={review.avatar} 
                              alt={review.user}
                              className="city-review-avatar me-3"
                            />
                            <div className="city-reviewer-details">
                              <h5 className="city-reviewer-name text-light mb-1">{review.user}</h5>
                              <div className="city-review-stars">
                                {renderStars(review.rating)}
                                <span className="city-review-date text-muted ms-2">{review.date}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="city-review-comment text-light mb-0 fs-5 lh-base">
                          "{review.comment}"
                        </p>
                      </div>
                    ))}
                  </div>
                  
                  {/* Load More Reviews Button */}
                  <div className="text-center mt-4">
                    <button className="btn city-btn-load-reviews">
                      <i className="fas fa-comments me-2"></i>
                      Load More Reviews
                    </button>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          )}
        </div>

        {/* Enquire Now Button */}
        <motion.div
          className="text-center mt-5 pt-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.button
            className="btn btn-enquire px-5 py-3 rounded-pill fw-bold fs-4 border-0"
            onClick={handleClick}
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
