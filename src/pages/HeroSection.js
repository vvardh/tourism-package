import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/HeroSection.css";

export default function App() {
  return (
    <section className="hero-section">
      {/* Background Video */}
      <video className="hero-video" autoPlay muted loop playsInline>
        <source
          src="https://www.pexels.com/download/video/3903754/"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Content */}
      <div className="hero-content text-center text-light">
        <h1 className="fw-bold"  style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>Incredible India Awaits</h1>
        <p className="mt-3" style={{color: "rgba(255, 255, 255, 0.9)"}}>
          Discover the soul of a land where culture, nature, and history come
          alive. From the Himalayas to Kerala’s backwaters, every journey tells
          a story.
        </p>
        <button className="btn hero-btn mt-4" style={{ background: `linear-gradient(45deg, #ff6b6b, #feca57)`,
    border: 'none',
    color: 'white',
    boxShadow: '0 4px 15px rgba(56, 178, 172, 0.3)',
    transition: 'all 0.3s ease'}}>Explore Destinations</button>
      </div>
    </section>
  );
}
