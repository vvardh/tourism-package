





// // DestinationDetailsPage.js - Enhanced with Reviews Section
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Spinner } from "react-bootstrap";
import { motion } from "framer-motion";
import axios from "axios";
import destinationsData from "../data/destinationsData";
import "../styles/DestinationDetailPage.css";

const DestinationDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const destination = destinationsData.find((d) => d.id === id);

  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [errorWeather, setErrorWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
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

  // Use destination reviews if available, otherwise use sample reviews
  const enhancedReviews = destination?.reviews?.map((review, index) => ({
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

  // Fetch live weather data
  useEffect(() => {
    if (destination && destination.city) {
      const apiKey = "7a0bbeb811d04ebe96765320251410";
      const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(destination.city)}`;

      setLoadingWeather(true);
      setErrorWeather(null);

      axios
        .get(url)
        .then((res) => {
          console.log("✅ Weather API Response:", res.data);
          setWeather(res.data);
        })
        .catch((err) => {
          console.error("❌ Weather API Error:", err.response?.data || err.message);
          setErrorWeather(err.response?.data?.error?.message || "Failed to load weather data.");
        })
        .finally(() => setLoadingWeather(false));
    }
  }, [destination]);

  // Auto-slide effect for carousel
  useEffect(() => {
    const images = destination?.images?.map(img => img.url) || [];
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [destination, currentIndex]);

  // Carousel navigation
  const handleNext = () => {
    const images = destination?.images?.map(img => img.url) || [];
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    const images = destination?.images?.map(img => img.url) || [];
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleSelect = (selectedIndex) => setCurrentIndex(selectedIndex);

  // Scroll animations
  useEffect(() => {
    const scrollElements = document.querySelectorAll(".scroll-animation");
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.1 });

    scrollElements.forEach((el) => scrollObserver.observe(el));

    const cards = document.querySelectorAll(".slide-in-card");
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card) => cardObserver.observe(card));

    return () => {
      scrollElements.forEach((el) => scrollObserver.unobserve(el));
      cards.forEach((card) => cardObserver.unobserve(card));
    };
  }, []);

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!destination) {
    return (
      <div className="destination-detail-page">
        <div className="error-container text-center">
          <h2>Destination not found!</h2>
          <button className="btn premium-back-btn mt-4" onClick={() => navigate(-1)}>
            &larr; Back to Destinations
          </button>
        </div>
      </div>
    );
  }

  const images = destination.images?.map(img => img.url) || [];
  const carouselTexts = destination.images?.map(img => img.text) || [];

  return (
    <div className="destination-detail-page" style={{ marginTop: "40px" }} >
      {/* Premium Background */}
      <div className="background-container"  style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${destination.cardImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        padding: "120px 20px",
      }}>
        {/* <div className="background-gradient"></div> */}
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      {/* Loading Screen */}
      {isLoading && (
        <div className="loading-screen">
          <div className="spinner-container">
            <div className="loading-spinner"></div>
            <p>Loading {destination.city} Experience...</p>
          </div>
        </div>
      )}

      <div className="container-fluid px-4 py-5 position-relative z-1">
        {/* Back Button */}
        <div className="row">
          <div className="col-12">
            <motion.button
              className="premium-back-btn mb-5"
              onClick={() => navigate(-1)}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)"}}
            >
              <span className="btn-icon" >←</span>
              Back to Destinations
            </motion.button>
          </div>
        </div>

        {/* Hero Section */}
        



        {/* Hero Section */}
<div className="row justify-content-center mb-5">
  <div className="col-12 col-lg-10 text-center">
    <motion.div
      className="destination-hero position-relative overflow-hidden rounded-4"
      // style={{
      //   backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${destination.cardImage})`,
      //   backgroundSize: "cover",
      //   backgroundPosition: "center",
      //   backgroundRepeat: "no-repeat",
      //   color: "white",
      //   padding: "120px 20px",
      // }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="category-badge text-white fw-bold mb-3"  style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    
  }} >
        {destination.category}
      </div>
      <h1 className="destination-title fw-bold display-4" style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>
        {destination.city}
        <span className="title-accent text-warning" style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}> Adventures</span>
      </h1>
      <div className="title-decoration d-flex align-items-center justify-content-center my-3">
        <div className="decoration-line"></div>
        <div className="decoration-dot mx-2"></div>
        <div className="decoration-line"></div>
      </div>
      <p className="destination-subtitle fs-5">
        Discover the magic of {destination.city} through unforgettable experiences and breathtaking landscapes
      </p>
    </motion.div>
  </div>
</div>


        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            {/* Enhanced Carousel */}
            <motion.div
              className="mb-5"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="destination-carousel-container">
                <div className="destination-carousel-wrapper">
                  <button
                    className="destination-side-nav-btn destination-prev-btn"
                    onClick={handlePrev}
                  >
                    ‹
                  </button>

                  <div className="destination-carousel-inner-wrapper">
                    <div
                      className="destination-carousel-track"
                      style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                      {images.map((img, index) => (
                        <div className="destination-slide" key={index}>
                          <div className="destination-slide-image-container">
                            <img
                              src={img}
                              alt={`${destination.city} ${index + 1}`}
                              className="destination-slide-img"
                              onError={(e) => {
                                e.target.src = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80";
                              }}
                            />
                          </div>
                          {carouselTexts[index] && (
                            <div className="destination-slide-text-below">
                              <h2 className="destination-slide-title">{carouselTexts[index]}</h2>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    className="destination-side-nav-btn destination-next-btn"
                    onClick={handleNext}
                  >
                    ›
                  </button>
                </div>

                {/* Indicators */}
                {images.length > 1 && (
                  <div className="destination-carousel-indicators">
                    {images.map((_, i) => (
                      <div
                        key={i}
                        className={`destination-indicator ${i === currentIndex ? "destination-indicator-active" : ""}`}
                        onClick={() => handleSelect(i)}
                      ></div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            <div className="row g-4">
              {/* Left Column */}
              <div className="col-12 col-lg-8">
                {/* Description */}
                <motion.div
                  className="glass-card content-card slide-in-card"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <div className="card-header">
                    <h3 className="card-title">About {destination.city}</h3>
                    <div className="card-accent"></div>
                  </div>
                  <div className="card-body">
                    <p className="destination-description">{destination.description}</p>
                  </div>
                </motion.div>

                {/* Itinerary */}
                {destination.schedule && (
                  <motion.div
                    className="glass-card content-card slide-in-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <div className="card-header">
                      <h3 className="card-title">Journey Itinerary</h3>
                      <div className="card-accent"></div>
                    </div>
                    <div className="card-body">
                      <ul className="itinerary-list">
                        {destination.schedule.map((item, idx) => (
                          <li key={idx}>
                            <div className="itinerary-number">{idx + 1}</div>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {/* Highlights */}
                {destination.highlights && (
                  <motion.div
                    className="glass-card content-card slide-in-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <div className="card-header">
                      <h3 className="card-title">Experience Highlights</h3>
                      <div className="card-accent"></div>
                    </div>
                    <div className="card-body">
                      <ul className="highlight-list">
                        {destination.highlights.map((h, idx) => (
                          <li key={idx}>
                            <span className="highlight-icon">✨</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Right Column */}
              <div className="col-12 col-lg-4">
                {/* Weather Section */}
                <motion.div
                  className="glass-card content-card sticky-sidebar slide-in-card"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="card-header">
                    <h3 className="card-title">Live Weather</h3>
                    <div className="card-accent"></div>
                  </div>
                  <div className="card-body">
                    {loadingWeather && (
                      <div className="weather-loading text-center">
                        <Spinner animation="border" variant="light" />
                        <p>Loading weather data...</p>
                      </div>
                    )}

                    {errorWeather && (
                      <div className="weather-error">
                        <p>{errorWeather}</p>
                      </div>
                    )}

                    {weather?.current && (
                      <div className="weather-info">
                        <div className="weather-main">
                          <div className="weather-temp">{weather.current.temp_c}°C</div>
                          <div className="weather-condition">{weather.current.condition.text}</div>
                        </div>
                        <div className="weather-details">
                          <div className="weather-item">
                            <span className="weather-icon">💧</span>
                            <span>Humidity: {weather.current.humidity}%</span>
                          </div>
                          <div className="weather-item">
                            <span className="weather-icon">🌬️</span>
                            <span>Wind: {weather.current.wind_kph} kph</span>
                          </div>
                          <div className="weather-item">
                            <span className="weather-icon">👁️</span>
                            <span>Visibility: {weather.current.vis_km} km</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Price Card */}
                <motion.div
                  className="glass-card content-card price-card slide-in-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <div className="card-header">
                    <h3 className="card-title">Package Price</h3>
                    <div className="card-accent"></div>
                  </div>
                  <div className="card-body">
                    <div className="price-item">
                      <span className="price-label">Adult</span>
                      <span className="price-value">₹{destination.price.adult.toLocaleString()}</span>
                    </div>
                    <div className="price-item">
                      <span className="price-label">Child</span>
                      <span className="price-value">₹{destination.price.child.toLocaleString()}</span>
                    </div>
                    <div className="price-note">* Inclusive of all taxes and charges</div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* 🗣️ Enhanced Reviews Section */}
            <motion.div
              className="glass-card content-card mt-5"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="card-header">
                <div className="d-flex justify-content-between align-items-center flex-wrap">
                  <div>
                    <h3 className="card-title mb-2">Traveler Reviews</h3>
                    <p className="text-light mb-0">What our guests say about their experience</p>
                  </div>
                  <div className="average-rating-box text-center">
                    <div className="average-rating-score">{averageRating}</div>
                    <div className="average-rating-stars">
                      {renderAverageStars(parseFloat(averageRating))}
                    </div>
                    <div className="average-rating-text">
                      Based on {enhancedReviews.length} reviews
                    </div>
                  </div>
                </div>
                <div className="card-accent mt-3"></div>
              </div>
              <div className="card-body">
                <div className="destination-reviews-grid">
                  {enhancedReviews.map((review, idx) => (
                    <div key={review.id} className="destination-review-card glass-card-inner rounded-4 p-4">
                      <div className="destination-review-header mb-3">
                        <div className="destination-reviewer-info d-flex align-items-center">
                          <img 
                            src={review.avatar} 
                            alt={review.user}
                            className="destination-review-avatar me-3"
                          />
                          <div className="destination-reviewer-details">
                            <h5 className="destination-reviewer-name text-light mb-1">{review.user}</h5>
                            <div className="destination-review-stars">
                              {renderStars(review.rating)}
                              <span className="destination-review-date text-muted ms-2">{review.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="destination-review-comment text-light mb-0 fs-5 lh-base">
                        "{review.comment}"
                      </p>
                    </div>
                  ))}
                </div>
                
                {/* Load More Reviews Button */}
                <div className="text-center mt-4">
                  <button className="btn btn-load-reviews">
                    <i className="fas fa-comments me-2"></i>
                    Load More Reviews
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Enquire Button */}
            <motion.div
              className="text-center mt-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <Button
                className="premium-enquire-btn"
                size="lg"
                onClick={handleClick}
              >
                <span className="btn-sparkle">✨</span>
                Enquire Now
                <span className="btn-sparkle">✨</span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetailsPage;

