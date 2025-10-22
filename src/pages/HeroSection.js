import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2035&q=80",
    title: "Explore The World With Us",
    subtitle: "Discover unforgettable journeys, curated experiences, and premium travel services.",
    buttonText: "Book Your Trip",
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    title: "Adventure Awaits",
    subtitle: "Embark on thrilling adventures across breathtaking destinations.",
    buttonText: "Start Your Adventure",
  },
  {
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
    title: "Relax and Unwind",
    subtitle: "Experience luxury and comfort in serene locations worldwide.",
    buttonText: "Plan Your Stay",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Change slide every 7 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Manual slide navigation
  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <section
      className="position-relative w-100"
      style={{ 
        height: "100vh", 
        overflow: "hidden",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"
      }}
    >
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          className="position-absolute top-0 start-0 w-100 h-100"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: index === current ? 1 : 0,
            scale: index === current ? 1 : 1.1
          }}
          transition={{ 
            duration: 1.5,
            ease: "easeInOut"
          }}
          style={{
            zIndex: index === current ? 1 : 0,
          }}
        >
          {/* Background Image with Overlay */}
          <div 
            className="w-100 h-100 position-relative"
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            {/* Gradient Overlay */}
            <div 
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background: "linear-gradient(45deg, rgba(26, 26, 46, 0.7) 0%, rgba(22, 33, 62, 0.6) 100%)",
                backdropFilter: "blur(2px)"
              }}
            ></div>

            {/* Glass Morphism Content Container */}
            <motion.div 
              className="position-absolute top-50 start-50 translate-middle text-center text-white px-3 w-100"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="glass-hero-card p-5 rounded-4 mx-auto" style={{ maxWidth: "800px", backdropFilter: "blur(20px)" }}>
                <motion.h1 
                  className="fw-bold mb-4 gradient-text display-2"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  {slide.title}
                </motion.h1>
                
                <motion.p 
                  className="mb-4 fs-3 text-light lh-base"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  {slide.subtitle}
                </motion.p>
                
                <motion.button 
                  className="btn btn-primary btn-lg rounded-pill px-5 py-3 fw-semibold border-0"
                  style={{
                    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
                    fontSize: "1.2rem"
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: "0 15px 30px rgba(255, 107, 107, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {slide.buttonText}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ))}

      {/* Slide Indicators */}
      <motion.div 
        className="position-absolute bottom-4 start-50 translate-middle-x d-flex gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        style={{ zIndex: 2 }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`indicator-btn ${index === current ? 'active' : ''}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="position-absolute bottom-1 start-50 translate-middle-x"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        style={{ zIndex: 2 }}
      >
        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="text-center">
            <span className="text-light fs-6">Scroll Down</span>
            <div className="mt-2">
              <motion.div
                style={{
                  width: "2px",
                  height: "30px",
                  background: "linear-gradient(45deg, #ff6b6b, #feca57)",
                  margin: "0 auto",
                  borderRadius: "10px"
                }}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>

      <style jsx>{`
        .glass-hero-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 
            0 15px 35px 0 rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }

        .gradient-text {
          background: linear-gradient(45deg, #ff6b6b, #feca57, #48dbfb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .indicator-btn {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.5);
          background: transparent;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .indicator-btn.active {
          background: linear-gradient(45deg, #ff6b6b, #feca57);
          border-color: rgba(255, 255, 255, 0.8);
          transform: scale(1.2);
        }

        .indicator-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }

        .scroll-indicator {
          cursor: pointer;
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .display-2 {
            font-size: 3rem !important;
          }
          
          .fs-3 {
            font-size: 1.5rem !important;
          }
        }

        @media (max-width: 992px) {
          .display-2 {
            font-size: 2.5rem !important;
          }
          
          .fs-3 {
            font-size: 1.3rem !important;
          }
          
          .glass-hero-card {
            padding: 3rem !important;
            margin: 0 2rem;
          }
        }

        @media (max-width: 768px) {
          .display-2 {
            font-size: 2.2rem !important;
          }
          
          .fs-3 {
            font-size: 1.2rem !important;
          }
          
          .glass-hero-card {
            padding: 2.5rem !important;
            margin: 0 1.5rem;
          }
          
          .btn-lg {
            padding: 0.8rem 2rem !important;
            font-size: 1.1rem !important;
          }
        }

        @media (max-width: 576px) {
          .display-2 {
            font-size: 1.8rem !important;
          }
          
          .fs-3 {
            font-size: 1rem !important;
          }
          
          .glass-hero-card {
            padding: 2rem 1.5rem !important;
            margin: 0 1rem;
          }
          
          .btn-lg {
            padding: 0.7rem 1.5rem !important;
            font-size: 1rem !important;
          }
          
          .indicator-btn {
            width: 10px;
            height: 10px;
          }
        }
      `}</style>
    </section>
  );
}