// // src/pages/DestinationList.js
// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Button } from "react-bootstrap";
// import DestinationCards from "../components/DestinationCards";
// import destinationsData from "../data/destinationsData";

// const DestinationList = () => {
//   const { category } = useParams();
//   const navigate = useNavigate();

//   // Filter destinations based on category (case-insensitive)
//   const filteredDestinations = destinationsData.filter(
//     (dest) => dest.category.toLowerCase() === category.toLowerCase()
//   );

//   return (
//     <div
//       className="py-5 text-white min-vh-100"
//       style={{
//         backgroundImage:
//           'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80")',
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundAttachment: "fixed",
//       }}
//     >
//       <div className="container">
//         {/* ✅ Back Button */}
//         <div className="d-flex justify-content-start mb-4">
//           <Button variant="outline-light" onClick={() => navigate(-1)}>
//             &larr; Back to Categories
//           </Button>
//         </div>

//         <h2 className="text-center mb-4 fw-bold text-uppercase">
//           {category} Destinations
//         </h2>

//         {filteredDestinations.length > 0 ? (
//           <DestinationCards destinations={filteredDestinations} />
//         ) : (
//           <p className="text-center">
//             No destinations found for this category.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DestinationList;



// // src/pages/DestinationList.js
// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Button, Container, Row, Col } from "react-bootstrap";
// import DestinationCards from "../components/DestinationCards";
// import destinationsData from "../data/destinationsData";
// import "../styles/DestinationList.css"; // We'll create this CSS file

// const DestinationList = () => {
//   const { category } = useParams();
//   const navigate = useNavigate();

//   // Filter destinations based on category (case-insensitive)
//   const filteredDestinations = destinationsData.filter(
//     (dest) => dest.category.toLowerCase() === category.toLowerCase()
//   );

//   return (
//     <div className="glass-effect-page">
//       {/* Background with overlay */}
//       <div 
//         className="background-layer"
//         style={{
//           backgroundImage: 'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80")',
//         }}
//       ></div>
      
//       {/* Glass overlay */}
//       <div className="glass-overlay"></div>

//       <Container className="content-wrapper py-5">
//         {/* Back Button with glass effect */}
//         <div className="d-flex justify-content-start mb-4">
//           <Button 
//             variant="glass" 
//             className="glass-btn back-btn"
//             onClick={() => navigate(-1)}
//           >
//             <span className="btn-icon">←</span>
//             Back to Categories
//           </Button>
//         </div>

//         {/* Main Content Card with Glass Effect */}
//         <div className="glass-card main-content-card">
//           <Row className="justify-content-center">
//             <Col lg={10}>
//               {/* Page Title */}
//               <div className="text-center mb-5">
//                 <h1 className="page-title glass-text">
//                   {category} Destinations
//                 </h1>
//                 <div className="title-underline"></div>
//                 <p className="page-subtitle glass-text">
//                   Discover amazing {category.toLowerCase()} destinations around the world
//                 </p>
//               </div>

//               {/* Destinations Content */}
//               {filteredDestinations.length > 0 ? (
//                 <div className="glass-content">
//                   <DestinationCards destinations={filteredDestinations} />
//                 </div>
//               ) : (
//                 <div className="no-destinations glass-card">
//                   <div className="text-center py-5">
//                     <div className="no-result-icon">🌍</div>
//                     <h4 className="glass-text mb-3">No Destinations Found</h4>
//                     <p className="glass-text mb-4">
//                       We couldn't find any destinations for this category.
//                     </p>
//                     <Button 
//                       variant="glass" 
//                       className="glass-btn"
//                       onClick={() => navigate(-1)}
//                     >
//                       Explore Other Categories
//                     </Button>
//                   </div>
//                 </div>
//               )}
//             </Col>
//           </Row>
//         </div>

//         {/* Decorative glass elements */}
//         <div className="glass-orb orb-1"></div>
//         <div className="glass-orb orb-2"></div>
//         <div className="glass-orb orb-3"></div>
//       </Container>
//     </div>
//   );
// };

// export default DestinationList;



// src/pages/DestinationList.js
// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Button } from "react-bootstrap";
// import DestinationCards from "../components/DestinationCards";
// import destinationsData from "../data/destinationsData";

// const DestinationList = () => {
//   const { category } = useParams();
//   const navigate = useNavigate();

//   // Filter destinations based on category (case-insensitive)
//   const filteredDestinations = destinationsData.filter(
//     (dest) => dest.category.toLowerCase() === category.toLowerCase()
//   );

//   return (
//     <div
//       className="min-vh-100"
//       style={{
//         backgroundImage:
//           'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80")',
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundAttachment: "fixed",
//         position: "relative",
//       }}
//     >
//       {/* Glass overlay */}
//       <div
//         style={{
//           position: "absolute",
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           background: "rgba(15, 23, 42, 0.7)",
//           backdropFilter: "blur(10px)",
//           WebkitBackdropFilter: "blur(10px)",
//         }}
//       />
      
//       <div className="container position-relative py-5 min-vh-100">
//         {/* Glass Back Button */}
//         <div className="d-flex justify-content-start mb-4">
//           <Button 
//             variant="glass"
//             onClick={() => navigate(-1)}
//             className="glass-button"
//             style={{
//               background: "rgba(255, 255, 255, 0.1)",
//               border: "1px solid rgba(255, 255, 255, 0.2)",
//               borderRadius: "12px",
//               backdropFilter: "blur(10px)",
//               color: "white",
//               padding: "10px 20px",
//               fontWeight: "500",
//               transition: "all 0.3s ease"
//             }}
//             onMouseEnter={(e) => {
//               e.target.style.background = "rgba(255, 255, 255, 0.2)";
//               e.target.style.transform = "translateY(-2px)";
//             }}
//             onMouseLeave={(e) => {
//               e.target.style.background = "rgba(255, 255, 255, 0.1)";
//               e.target.style.transform = "translateY(0)";
//             }}
//           >
//             &larr; Back to Categories
//           </Button>
//         </div>

//         {/* Glass Header Container */}
//         <div
//           className="glass-container text-center mb-5 p-4 mx-auto"
//           style={{
//             background: "rgba(255, 255, 255, 0.1)",
//             borderRadius: "20px",
//             border: "1px solid rgba(255, 255, 255, 0.2)",
//             backdropFilter: "blur(15px)",
//             WebkitBackdropFilter: "blur(15px)",
//             boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
//             maxWidth: "600px"
//           }}
//         >
//           <h2 
//             className="mb-3 fw-bold text-uppercase gradient-text"
//             style={{
//               background: "linear-gradient(135deg, #fff 0%, #a5b4fc 100%)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               backgroundClip: "text",
//               fontSize: "2.5rem",
//               textShadow: "0 4px 8px rgba(0,0,0,0.1)"
//             }}
//           >
//             {category} Destinations
//           </h2>
//           <p 
//             className="mb-0 opacity-75"
//             style={{
//               color: "#e2e8f0",
//               fontSize: "1.1rem"
//             }}
//           >
//             Discover amazing {category.toLowerCase()} places around the world
//           </p>
//         </div>

//         {/* Content Area with Glass Effect */}
//         <div
//           className="glass-content p-4"
//           style={{
//             background: "rgba(255, 255, 255, 0.08)",
//             borderRadius: "24px",
//             border: "1px solid rgba(255, 255, 255, 0.15)",
//             backdropFilter: "blur(20px)",
//             WebkitBackdropFilter: "blur(20px)",
//             boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)"
//           }}
//         >
//           {filteredDestinations.length > 0 ? (
//             <DestinationCards destinations={filteredDestinations} />
//           ) : (
//             <div 
//               className="text-center p-5"
//               style={{
//                 background: "rgba(255, 255, 255, 0.05)",
//                 borderRadius: "16px",
//                 border: "1px solid rgba(255, 255, 255, 0.1)"
//               }}
//             >
//               <h4 
//                 className="text-white mb-3"
//                 style={{ opacity: 0.9 }}
//               >
//                 No destinations found
//               </h4>
//               <p 
//                 className="mb-0"
//                 style={{ 
//                   color: "#cbd5e1",
//                   opacity: 0.7 
//                 }}
//               >
//                 We couldn't find any destinations for "{category}".
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Floating decorative elements */}
//         <div
//           style={{
//             position: "absolute",
//             top: "10%",
//             left: "5%",
//             width: "100px",
//             height: "100px",
//             borderRadius: "50%",
//             background: "linear-gradient(135deg, rgba(59, 130, 246, 0.3) 0%, rgba(147, 51, 234, 0.3) 100%)",
//             filter: "blur(40px)",
//             zIndex: 0
//           }}
//         />
//         <div
//           style={{
//             position: "absolute",
//             bottom: "10%",
//             right: "5%",
//             width: "150px",
//             height: "150px",
//             borderRadius: "50%",
//             background: "linear-gradient(135deg, rgba(236, 72, 153, 0.3) 0%, rgba(239, 68, 68, 0.3) 100%)",
//             filter: "blur(50px)",
//             zIndex: 0
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export default DestinationList;


// DestinationList.js - Redesigned
import React, { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import DestinationCards from "../components/DestinationCards";
import destinationsData from "../data/destinationsData";
import "../styles/DestinationList.css";

const DestinationList = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  // Filter destinations based on category (case-insensitive)
  const filteredDestinations = destinationsData.filter(
    (dest) => dest.category.toLowerCase() === category.toLowerCase()
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallax = document.querySelector('.parallax-bg');
      if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="destination-list-page">
      {/* Enhanced Background */}
      <div className="parallax-bg"></div>
      <div className="gradient-overlay"></div>
      
      {/* Animated Background Elements */}
      <div className="floating-elements">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

      <div className="container position-relative py-5" ref={sectionRef}>
        {/* Enhanced Back Button */}
        <div className="d-flex justify-content-start mb-5">
          <Button 
            variant="glass"
            onClick={() => navigate(-1)}
            className="premium-back-btn"
          >
            <span className="btn-icon">←</span>
            Back to Categories
          </Button>
        </div>

        {/* Premium Header Section */}
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <div className="premium-header text-center">
              <div className="category-badge">
                {category}
              </div>
              <h1 className="page-title">
                Discover {category} 
                <span className="title-accent"> Destinations</span>
              </h1>
              <div className="title-decoration">
                <div className="decoration-line"></div>
                <div className="decoration-dot"></div>
                <div className="decoration-line"></div>
              </div>
              <p className="page-subtitle">
                Explore breathtaking {category.toLowerCase()} locations that will inspire your next adventure. 
                Each destination offers unique experiences and unforgettable memories.
              </p>
              <div className="destination-count">
                <span className="count-number">{filteredDestinations.length}</span>
                <span className="count-text">Amazing Places</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Content Area */}
        <div className="premium-content-section">
          {filteredDestinations.length > 0 ? (
            <div className="animated-cards-container">
              <DestinationCards destinations={filteredDestinations} />
            </div>
          ) : (
            <div className="no-destinations-section">
              <div className="empty-state">
                <div className="empty-icon">🏔️</div>
                <h3>No Destinations Found</h3>
                <p>We couldn't find any destinations for "{category}".</p>
                <Button 
                  className="premium-btn"
                  onClick={() => navigate('/categories')}
                >
                  Explore All Categories
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="row justify-content-center mt-6">
          <div className="col-12 col-md-8 text-center">
            <div className="premium-cta">
              <h3>Ready to Explore These Amazing Places?</h3>
              <p>Start planning your perfect {category.toLowerCase()} adventure today</p>
              <Button className="premium-btn primary">
                Start Your Journey
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationList;