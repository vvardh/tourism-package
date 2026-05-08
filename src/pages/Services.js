import React from "react";
import { motion } from "framer-motion";
import {
  FaPlaneDeparture,
  FaHotel,
  FaMapMarkedAlt,
  FaCamera,
  FaHandsHelping,
  FaLifeRing,
} from "react-icons/fa";
import "../styles/services.css";

export default function Services() {
  const services = [
    {
      title: "Domestic & International Packages",
      icon: "🌍",
      text: "Offering a variety of domestic and international packages — adventure, leisure, honeymoon, religious, and corporate trips.",
    },
    {
      title: "Customized Travel Plans",
      icon: "🛠️",
      text: "Modifying existing packages based on client requirements such as hotel upgrades, added tours, or flexible travel dates.",
    },
    {
      title: "Best Deals & Partnerships",
      icon: "🤝",
      text: "Partnering with top travel agencies, airlines, hotels, and tour operators to offer unbeatable deals and experiences.",
    },
    {
      title: "Complete Booking Management",
      icon: "🧳",
      text: "Managing bookings for flights, accommodations, local transport, and sightseeing activities — all under one roof.",
    },
    {
      title: "Real-time Travel Assistance",
      icon: "📱",
      text: "Providing travel tips, itinerary confirmations, reminders, and 24/7 customer support during your trip.",
    },
    {
      title: "Post-trip Feedback",
      icon: "📝",
      text: "Gathering client feedback after trips to enhance future services and improve package offerings.",
    },
  ];

  const complimentaryServices = [
    {
      icon: "📸",
      title: "Professional Cameraman",
      text: "Capture your journey with a personal travel photographer.",
    },
    {
      icon: "👵",
      title: "Caretaker for Elderly Travelers",
      text: "Available (chargeable) for elderly guests for comfort & safety.",
    },
    {
      icon: "☎️",
      title: "24/7 Customer Support",
      text: "Round-the-clock support for worry-free travel.",
    },
    {
      icon: "🚨",
      title: "Emergency Help",
      text: "Immediate assistance for travel-related emergencies during trips.",
    },
  ];

  return (
    <section
      id="services"
      className="py-5 position-relative"
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        overflow: "hidden",
        minHeight: "100vh",

      }}
    >
      {/* Background Image with Overlay */}
      <div className="background-container">

      </div>

      <div className="container position-relative z-1">
        {/* Main Heading */}
        <motion.h2
          className="text-center fw-bold mb-5 display-4 "
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
           style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}
        >
          Our Premium Services
        </motion.h2>

        {/* 🌍 Main Services */}
        <div className="row justify-content-center mb-5">
          {services.map((service, i) => (
            <motion.div
              key={i}
              className="col-lg-4 col-md-6 mb-4 "
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="glass-card p-4 rounded-4 h-100 text-center service-main-card"
                style={{ minHeight: "380px" }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300 }
                }}

              >
                <div className="service-icon-wrapper mb-3">
                  <span className="service-icon">{service.icon}</span>
                </div>
                <h5 className="text-white fw-semibold mb-3 fs-4">{service.title}</h5>
                <p className="text-light lh-base">{service.text}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* 🎁 Complimentary Services */}
        <motion.div
          className="mt-5 pt-5"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h3
            className="fw-bold mb-5 text-center display-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
    style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}
          >
            Complimentary Services
          </motion.h3>

          <div className="row justify-content-center">
            {complimentaryServices.map((service, i) => (
              <motion.div
                key={i}
                className="col-xl-3 col-lg-4 col-md-6 mb-4 "
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="glass-card p-4 rounded-4 h-100 text-center service-complimentary-card"
                    style={{ minHeight: "350px" }}
                  whileHover={{ 
                    y: -8,
                    scale: 1.05,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                 
                >
                  <div className="complimentary-icon-wrapper mb-3" >
                    <span className="complimentary-icon">{service.icon}</span>
                  </div>
                  <h6 className="text-white fw-bold mb-3 fs-5">{service.title}</h6>
                  <p className="text-light lh-base">{service.text}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}