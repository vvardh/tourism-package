

import React, { useEffect } from "react";
import CategoryCards from "../components/CategoryCards";
import categoriesData from "../data/categoriesData";
import "../styles/CategoryPage.css";



const CategoriesPage = () => {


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
    <div className="categories-page">
      {/* Simplified Background */}
      {/* <div className="parallax-bg"></div> */}
      
      {/* Minimal Floating Shapes */}
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      {/* Main Content with Clear Background */}
      <div className="main-content">
        <div className="container-fluid px-4" >
          {/* Header Section */}
          <div className="row justify-content-center" >
            <div className="col-12 col-lg-8 text-center" style={{ marginTop: "60px" }}>
              <div className="page-header" >
                <h6 className="section-subtitle" style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>DISCOVER THE BEAUTY</h6>
                <h1 className="page-title" style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>Explore India's Hidden Gems</h1>
                <div className="title-underline" >
                  <div className="underline-bar" ></div>
                  <div className="underline-dot"  ></div>
                  <div className="underline-bar"  ></div>
                </div>
                <p className="page-description">
                  Journey through India's most breathtaking landscapes and cultural wonders. 
                  Each destination tells a unique story waiting to be discovered.
                </p>
              </div>
            </div>
          </div>

          {/* Category Cards Section */}
          <div className="categories-section">
            <CategoryCards categories={categoriesData} />
          </div>

          {/* Clear CTA Section */}
          <div className="row justify-content-center ">
            <div className="col-12 col-md-8 text-center">
              <div className="cta-section glass-card">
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
   
    </div>
  );
};

export default CategoriesPage;



