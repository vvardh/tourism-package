// src/pages/Home.js
// import React from "react";
// import CategoryCards from "../components/CategoryCards";
// import categoriesData from "../data/categoriesData";

// const CategoriesPage = () => {
//   return (
//     <div className="py-5 bg-dark text-white min-vh-100">
//       <h1 className="text-center mb-5">Explore India Travel</h1>
//       <CategoryCards categories={categoriesData} />
//     </div>
//   );
// };

// export default CategoriesPage ;



// CategoriesPage.js - Redesigned
import React, { useEffect, useRef } from "react";
import CategoryCards from "../components/CategoryCards";
import categoriesData from "../data/categoriesData";
import "../styles/CategoryPage.css";

const CategoriesPage = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallax = document.querySelector('.parallax-bg');
      if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="categories-page">
      {/* Background Elements */}
      <div className="parallax-bg"></div>
      <div className="gradient-overlay"></div>
      
      {/* Animated Background Shapes */}
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      {/* Main Content */}
      <div className="container-fluid px-4" ref={sectionRef}>
        {/* Animated Header */}
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 text-center">
            <div className="page-header">
              <h6 className="section-subtitle">DISCOVER THE BEAUTY</h6>
              <h1 className="page-title">Explore India's Hidden Gems</h1>
              <div className="title-underline">
                <div className="underline-bar"></div>
                <div className="underline-dot"></div>
                <div className="underline-bar"></div>
              </div>
              <p className="page-description">
                Journey through India's most breathtaking landscapes and cultural wonders. 
                Each destination tells a unique story waiting to be discovered.
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Category Cards */}
        <div className="categories-section">
          <CategoryCards categories={categoriesData} />
        </div>

        {/* Call to Action Section */}
        <div className="row justify-content-center mt-6">
          <div className="col-12 col-md-8 text-center">
            <div className="cta-section">
              <h3 className="cta-title">Ready for Your Next Adventure?</h3>
              <p className="cta-description">
                Let us help you plan the perfect journey through India's diverse landscapes
              </p>
              <button className="btn btn-primary cta-button">
                Start Planning Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;