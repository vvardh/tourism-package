// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Carousel, Card, Button, Spinner } from "react-bootstrap";
// import axios from "axios";
// import destinationsData from "../data/destinationsData";

// const DestinationDetailsPage = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   // ✅ Find destination by ID
//   const destination = destinationsData.find((d) => d.id === id);

//   const [weather, setWeather] = useState(null);
//   const [loadingWeather, setLoadingWeather] = useState(false);
//   const [errorWeather, setErrorWeather] = useState(null);

//   // ✅ Fetch live weather data using WeatherAPI
//   useEffect(() => {
//     if (destination && destination.city) {
//       const apiKey = "7a0bbeb811d04ebe96765320251410"; // Replace with your valid key
//       const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(
//         destination.city
//       )}`;

//       setLoadingWeather(true);
//       setErrorWeather(null);

//       axios
//         .get(url)
//         .then((res) => {
//           console.log("✅ Weather API Response:", res.data);
//           setWeather(res.data);
//         })
//         .catch((err) => {
//           console.error(
//             "❌ Weather API Error:",
//             err.response?.data || err.message
//           );
//           setErrorWeather(
//             err.response?.data?.error?.message || "Failed to load weather data."
//           );
//         })
//         .finally(() => setLoadingWeather(false));
//     }
//   }, [destination]);

//   // 🚫 Destination not found
//   if (!destination) {
//     return (
//       <div className="container text-center py-5 text-light">
//         <h2>Destination not found!</h2>
//         <button
//           className="btn btn-outline-light mt-3"
//           onClick={() => navigate(-1)}
//         >
//           &larr; Back
//         </button>
//       </div>
//     );
//   }

//   // 🎨 Glassmorphism style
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
//         backgroundImage:
//           "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundAttachment: "fixed",
//         minHeight: "100vh",
//       }}
//     >
//       <div className="container py-5">
//         {/* 🔙 Back Button */}
//         <Button
//           variant="outline-light"
//           className="mb-4"
//           onClick={() => navigate(-1)}
//         >
//           &larr; Back to Destinations
//         </Button>

//         {/* 🖼 Carousel (no numbers shown) */}
//         <Carousel className="mb-4" interval={3000} indicators={false}>
//           {destination.images.map((img, index) => (
//             <Carousel.Item key={index}>
//               <img
//                 className="d-block w-100 rounded"
//                 src={img.url}
//                 alt={img.text}
//                 style={{ maxHeight: "400px", objectFit: "cover" }}
//               />
//               {img.text && (
//                 <Carousel.Caption>
//                   <h5 className="bg-dark bg-opacity-50 p-2 rounded">
//                     {img.text}
//                   </h5>
//                 </Carousel.Caption>
//               )}
//             </Carousel.Item>
//           ))}
//         </Carousel>

//         {/* 🏝 Description */}
//         <Card className="mb-4" style={glassCardStyle}>
//           <Card.Body>
//             <Card.Title>{destination.city}</Card.Title>
//             <Card.Subtitle className="mb-2 text-warning">
//               Category: {destination.category}
//             </Card.Subtitle>
//             <Card.Text>{destination.description}</Card.Text>
//           </Card.Body>
//         </Card>

//         {/* 🌤 Weather Section */}
//         <Card className="mb-4" style={glassCardStyle}>
//           <Card.Body>
//             <Card.Title>Live Weather in {destination.city}</Card.Title>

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

//         {/* 📅 Itinerary */}
//         {destination.schedule && (
//           <Card className="mb-4" style={glassCardStyle}>
//             <Card.Body>
//               <Card.Title>Itinerary</Card.Title>
//               <ul>
//                 {destination.schedule.map((item, idx) => (
//                   <li key={idx}>{item}</li>
//                 ))}
//               </ul>
//             </Card.Body>
//           </Card>
//         )}

//         {/* 🌟 Highlights */}
//         {destination.highlights && (
//           <Card className="mb-4" style={glassCardStyle}>
//             <Card.Body>
//               <Card.Title>Highlights</Card.Title>
//               <ul>
//                 {destination.highlights.map((h, idx) => (
//                   <li key={idx}>{h}</li>
//                 ))}
//               </ul>
//             </Card.Body>
//           </Card>
//         )}

//         {/* 💰 Price */}
//         <Card className="mb-4" style={glassCardStyle}>
//           <Card.Body>
//             <Card.Title>Package Price</Card.Title>
//             <Card.Text>
//               💵 Adult: ₹{destination.price.adult.toLocaleString()} <br />
//               🧒 Child: ₹{destination.price.child.toLocaleString()}
//             </Card.Text>
//           </Card.Body>
//         </Card>

//         {/* 📞 Enquire Button */}
//         <div className="text-center mt-4">
//           <Button
//             variant="warning"
//             size="lg"
//             className="fw-bold"
//             onClick={() =>
//               alert(
//                 `Thank you for your interest in ${destination.city}! Our team will contact you soon.`
//               )
//             }
//           >
//             Enquire Now
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DestinationDetailsPage;



// // DestinationDetailsPage.js - Redesigned
// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Carousel, Card, Button, Spinner } from "react-bootstrap";
// import axios from "axios";
// import destinationsData from "../data/destinationsData";
// import "../styles/DestinationDetailPage.css";

// const DestinationDetailsPage = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   // ✅ Find destination by ID
//   const destination = destinationsData.find((d) => d.id === id);

//   const [weather, setWeather] = useState(null);
//   const [loadingWeather, setLoadingWeather] = useState(false);
//   const [errorWeather, setErrorWeather] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);

//   // ✅ Fetch live weather data using WeatherAPI
//   useEffect(() => {
//     if (destination && destination.city) {
//       const apiKey = "7a0bbeb811d04ebe96765320251410";
//       const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(
//         destination.city
//       )}`;

//       setLoadingWeather(true);
//       setErrorWeather(null);

//       axios
//         .get(url)
//         .then((res) => {
//           console.log("✅ Weather API Response:", res.data);
//           setWeather(res.data);
//         })
//         .catch((err) => {
//           console.error(
//             "❌ Weather API Error:",
//             err.response?.data || err.message
//           );
//           setErrorWeather(
//             err.response?.data?.error?.message || "Failed to load weather data."
//           );
//         })
//         .finally(() => setLoadingWeather(false));
//     }
//   }, [destination]);

//   useEffect(() => {
//     // Simulate loading for better UX
//     const timer = setTimeout(() => setIsLoading(false), 800);
//     return () => clearTimeout(timer);
//   }, []);

//   // 🚫 Destination not found
//   if (!destination) {
//     return (
//       <div className="destination-detail-page">
//         <div className="error-container text-center">
//           <h2>Destination not found!</h2>
//           <button
//             className="btn premium-back-btn mt-4"
//             onClick={() => navigate(-1)}
//           >
//             &larr; Back to Destinations
//           </button>
//         </div>
//       </div>
//     );
//   }

// useEffect(() => {
//   const observerOptions = {
//     threshold: 0.1,
//     rootMargin: "0px 0px -50px 0px",
//   };

//   const elements = document.querySelectorAll(".scroll-animation");

//   const observer = new IntersectionObserver((entries) => {
//     entries.forEach((entry) => {
//       if (entry.isIntersecting) {
//         entry.target.classList.add("visible");
//       }
//     });
//   }, observerOptions);

//   elements.forEach((el) => observer.observe(el));

//   return () => {
//     elements.forEach((el) => observer.unobserve(el));
//   };
// }, []);

//   useEffect(() => {
//     const cards = document.querySelectorAll(".slide-in-card");

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("visible");
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     cards.forEach((card) => observer.observe(card));

//     return () => {
//       cards.forEach((card) => observer.unobserve(card));
//     };
//   }, []);

//    useEffect(() => {
//     const observerOptions = {
//       threshold: 0.1,
//       rootMargin: "0px 0px -50px 0px",
//     };

//     const elements = document.querySelectorAll(".scroll-animation");

//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("visible");
//         }
//       });
//     }, observerOptions);

//     elements.forEach((el) => observer.observe(el));

//     return () => {
//       elements.forEach((el) => observer.unobserve(el));
//     };
//   }, []);


//   return (
//     <div className="destination-detail-page">
//       {/* Premium Background with Gradient Overlay */}
//       <div className="background-container">
//         <div className="background-gradient"></div>
//         <div className="floating-shapes">
//           <div className="shape shape-1"></div>
//           <div className="shape shape-2"></div>
//           <div className="shape shape-3"></div>
//         </div>
//       </div>

//       {/* Loading Screen */}
//       {isLoading && (
//         <div className="loading-screen">
//           <div className="spinner-container">
//             <div className="loading-spinner"></div>
//             <p>Loading {destination.city} Experience...</p>
//           </div>
//         </div>
//       )}

//       <div className="container-fluid px-4 py-5 position-relative z-1">
//         {/* 🔙 Premium Back Button */}
//         <div className="row">
//           <div className="col-12">
//             <Button
//               className="premium-back-btn mb-5"
//               onClick={() => navigate(-1)}
//             >
//               <span className="btn-icon">←</span>
//               Back to Destinations
//             </Button>
//           </div>
//         </div>

//         {/* Hero Section */}
//         <div className="row justify-content-center mb-5">
//           <div className="col-12 col-lg-10 text-center">
//             <div className="destination-hero">
//               <div className="category-badge">
//                 {destination.category}
//               </div>
//               <h1 className="destination-title">
//                 {destination.city}
//                 <span className="title-accent"> Adventures</span>
//               </h1>
//               <div className="title-decoration">
//                 <div className="decoration-line"></div>
//                 <div className="decoration-dot"></div>
//                 <div className="decoration-line"></div>
//               </div>
//               <p className="destination-subtitle">
//                 Discover the magic of {destination.city} through unforgettable experiences and breathtaking landscapes
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="row justify-content-center">
//           <div className="col-12 col-xl-10">
//             {/* 🖼 Premium Carousel */}
//             <div className="glass-card carousel-section mb-5">
//               <Carousel className="premium-carousel" interval={4000} indicators={false}>
//                 {destination.images.map((img, index) => (
//                   <Carousel.Item key={index}>
//                     <img
//                       className="carousel-image"
//                       src={img.url}
//                       alt={img.text}
//                     />
//                     {img.text && (
//                       <Carousel.Caption className="glass-caption">
//                         <h5>{img.text}</h5>
//                       </Carousel.Caption>
//                     )}
//                   </Carousel.Item>
//                 ))}
//               </Carousel>
//             </div>

//             <div className="row g-4">
//               {/* Left Column */}
//               <div className="col-12 col-lg-8">
//                 {/* 🏝 Description */}
//                 <div className="glass-card content-card slide-in-card">
//                   <div className="card-header">
//                     <h3 className="card-title">About {destination.city}</h3>
//                     <div className="card-accent"></div>
//                   </div>
//                   <div className="card-body">
//                     <p className="destination-description">{destination.description}</p>
//                   </div>
//                 </div>

//                 {/* 📅 Itinerary */}
//                 {destination.schedule && (
//                   <div className="glass-card content-card slide-in-card">
//                     <div className="card-header">
//                       <h3 className="card-title">Journey Itinerary</h3>
//                       <div className="card-accent"></div>
//                     </div>
//                     <div className="card-body">
//                       <ul className="itinerary-list">
//                         {destination.schedule.map((item, idx) => (
//                           <li key={idx}>
//                             <div className="itinerary-number">{idx + 1}</div>
//                             <span>{item}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 )}

//                 {/* 🌟 Highlights */}
//                 {destination.highlights && (
//                   <div className="glass-card content-card slide-in-card">
//                     <div className="card-header">
//                       <h3 className="card-title">Experience Highlights</h3>
//                       <div className="card-accent"></div>
//                     </div>
//                     <div className="card-body">
//                       <ul className="highlight-list">
//                         {destination.highlights.map((h, idx) => (
//                           <li key={idx}>
//                             <span className="highlight-icon">✨</span>
//                             {h}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Right Column */}
//               <div className="col-12 col-lg-4">
//                 {/* 🌤 Weather Section */}
//                 <div className="glass-card content-card sticky-sidebar slide-in-card">
//                   <div className="card-header">
//                     <h3 className="card-title">Live Weather</h3>
//                     <div className="card-accent"></div>
//                   </div>
//                   <div className="card-body">
//                     {loadingWeather && (
//                       <div className="weather-loading text-center">
//                         <Spinner animation="border" variant="light" />
//                         <p>Loading weather data...</p>
//                       </div>
//                     )}

//                     {errorWeather && (
//                       <div className="weather-error">
//                         <p>{errorWeather}</p>
//                       </div>
//                     )}

//                     {weather?.current && (
//                       <div className="weather-info">
//                         <div className="weather-main">
//                           <div className="weather-temp">
//                             {weather.current.temp_c}°C
//                           </div>
//                           <div className="weather-condition">
//                             {weather.current.condition.text}
//                           </div>
//                         </div>
//                         <div className="weather-details">
//                           <div className="weather-item">
//                             <span className="weather-icon">💧</span>
//                             <span>Humidity: {weather.current.humidity}%</span>
//                           </div>
//                           <div className="weather-item">
//                             <span className="weather-icon">🌬️</span>
//                             <span>Wind: {weather.current.wind_kph} kph</span>
//                           </div>
//                           <div className="weather-item">
//                             <span className="weather-icon">👁️</span>
//                             <span>Visibility: {weather.current.vis_km} km</span>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 {/* 💰 Price Card */}
//                 <div className="glass-card content-card price-card slide-in-card">
//                   <div className="card-header">
//                     <h3 className="card-title">Package Price</h3>
//                     <div className="card-accent"></div>
//                   </div>
//                   <div className="card-body">
//                     <div className="price-item">
//                       <span className="price-label">Adult</span>
//                       <span className="price-value">₹{destination.price.adult.toLocaleString()}</span>
//                     </div>
//                     <div className="price-item">
//                       <span className="price-label">Child</span>
//                       <span className="price-value">₹{destination.price.child.toLocaleString()}</span>
//                     </div>
//                     <div className="price-note">
//                       * Inclusive of all taxes and charges
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* 📞 Premium Enquire Button */}
//             <div className="text-center mt-6">
//               <Button
//                 className="premium-enquire-btn"
//                 size="lg"
//                 onClick={() =>
//                   alert(
//                     `Thank you for your interest in ${destination.city}! Our team will contact you soon.`
//                   )
//                 }
//               >
//                 <span className="btn-sparkle">✨</span>
//                 Enquire Now
//                 <span className="btn-sparkle">✨</span>
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DestinationDetailsPage;


// DestinationDetailsPage.js - Clean & Optimized
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Carousel, Button, Spinner } from "react-bootstrap";
import axios from "axios";
import destinationsData from "../data/destinationsData";
import "../styles/DestinationDetailPage.css";

const DestinationDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ Find destination by ID
  const destination = destinationsData.find((d) => d.id === id);

  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [errorWeather, setErrorWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Fetch live weather data
  useEffect(() => {
    if (destination && destination.city) {
      const apiKey = "7a0bbeb811d04ebe96765320251410";
      const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(
        destination.city
      )}`;

      setLoadingWeather(true);
      setErrorWeather(null);

      axios
        .get(url)
        .then((res) => {
          console.log("✅ Weather API Response:", res.data);
          setWeather(res.data);
        })
        .catch((err) => {
          console.error(
            "❌ Weather API Error:",
            err.response?.data || err.message
          );
          setErrorWeather(
            err.response?.data?.error?.message || "Failed to load weather data."
          );
        })
        .finally(() => setLoadingWeather(false));
    }
  }, [destination]);

  // ✅ Simulate loading screen
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // ✅ Combined Scroll + Slide Animations
  useEffect(() => {
    // ---- Scroll Animation ----
    const scrollOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const scrollElements = document.querySelectorAll(".scroll-animation");
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, scrollOptions);

    scrollElements.forEach((el) => scrollObserver.observe(el));

    // ---- Slide-In Card Animation ----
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

    // Cleanup observers on unmount
    return () => {
      scrollElements.forEach((el) => scrollObserver.unobserve(el));
      cards.forEach((card) => cardObserver.unobserve(card));
    };
  }, []);

  // 🚫 Destination not found
  if (!destination) {
    return (
      <div className="destination-detail-page">
        <div className="error-container text-center">
          <h2>Destination not found!</h2>
          <button
            className="btn premium-back-btn mt-4"
            onClick={() => navigate(-1)}
          >
            &larr; Back to Destinations
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="destination-detail-page">
      {/* Premium Background with Gradient Overlay */}
      <div className="background-container">
        <div className="background-gradient"></div>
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
        {/* 🔙 Back Button */}
        <div className="row">
          <div className="col-12">
            <Button
              className="premium-back-btn mb-5"
              onClick={() => navigate(-1)}
            >
              <span className="btn-icon">←</span>
              Back to Destinations
            </Button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="row justify-content-center mb-5">
          <div className="col-12 col-lg-10 text-center">
            <div className="destination-hero">
              <div className="category-badge">{destination.category}</div>
              <h1 className="destination-title">
                {destination.city}
                <span className="title-accent"> Adventures</span>
              </h1>
              <div className="title-decoration">
                <div className="decoration-line"></div>
                <div className="decoration-dot"></div>
                <div className="decoration-line"></div>
              </div>
              <p className="destination-subtitle">
                Discover the magic of {destination.city} through unforgettable
                experiences and breathtaking landscapes
              </p>
            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            {/* 🖼 Carousel */}
            <div className="glass-card carousel-section mb-5">
              <Carousel
                className="premium-carousel"
                interval={4000}
                indicators={false}
              >
                {destination.images.map((img, index) => (
                  <Carousel.Item key={index}>
                    <img
                      className="carousel-image"
                      src={img.url}
                      alt={img.text}
                    />
                    {img.text && (
                      <Carousel.Caption className="glass-caption">
                        <h5>{img.text}</h5>
                      </Carousel.Caption>
                    )}
                  </Carousel.Item>
                ))}
              </Carousel>
            </div>

            <div className="row g-4">
              {/* Left Column */}
              <div className="col-12 col-lg-8">
                {/* 🏝 Description */}
                <div className="glass-card content-card slide-in-card">
                  <div className="card-header">
                    <h3 className="card-title">About {destination.city}</h3>
                    <div className="card-accent"></div>
                  </div>
                  <div className="card-body">
                    <p className="destination-description">
                      {destination.description}
                    </p>
                  </div>
                </div>

                {/* 📅 Itinerary */}
                {destination.schedule && (
                  <div className="glass-card content-card slide-in-card">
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
                  </div>
                )}

                {/* 🌟 Highlights */}
                {destination.highlights && (
                  <div className="glass-card content-card slide-in-card">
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
                  </div>
                )}
              </div>

              {/* Right Column */}
              <div className="col-12 col-lg-4">
                {/* 🌤 Weather Section */}
                <div className="glass-card content-card sticky-sidebar slide-in-card">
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
                          <div className="weather-temp">
                            {weather.current.temp_c}°C
                          </div>
                          <div className="weather-condition">
                            {weather.current.condition.text}
                          </div>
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
                </div>

                {/* 💰 Price Card */}
                <div className="glass-card content-card price-card slide-in-card">
                  <div className="card-header">
                    <h3 className="card-title">Package Price</h3>
                    <div className="card-accent"></div>
                  </div>
                  <div className="card-body">
                    <div className="price-item">
                      <span className="price-label">Adult</span>
                      <span className="price-value">
                        ₹{destination.price.adult.toLocaleString()}
                      </span>
                    </div>
                    <div className="price-item">
                      <span className="price-label">Child</span>
                      <span className="price-value">
                        ₹{destination.price.child.toLocaleString()}
                      </span>
                    </div>
                    <div className="price-note">
                      * Inclusive of all taxes and charges
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 📞 Enquire Button */}
            <div className="text-center mt-6">
              <Button
                className="premium-enquire-btn"
                size="lg"
                onClick={() =>
                  alert(
                    `Thank you for your interest in ${destination.city}! Our team will contact you soon.`
                  )
                }
              >
                <span className="btn-sparkle">✨</span>
                Enquire Now
                <span className="btn-sparkle">✨</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetailsPage;
