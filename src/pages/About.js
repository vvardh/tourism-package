
import React from "react";
import { motion } from "framer-motion";
import { FaGlobeAsia, FaHandshake, FaUsers, FaCompass } from "react-icons/fa";
import "../styles/About.css";

export default function About() {
  return (
    <section
      id="about"
      className="py-5 position-relative"
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        overflow: "hidden",
        minHeight: "100vh",


      }}
    >
      {/* Background Image with Overlay */}
      <div className="background-container"></div>

      <div className="container position-relative z-1">
        {/* Main Row */}
        <div
          className="row align-items-stretch py-5"
          style={{ minHeight: "700px" }}
        >
          {/* ✅ LEFT: IMAGE + CENTERED TEXT BELOW */}
          <motion.div
            className="col-lg-6 d-flex align-items-stretch mb-5 mb-lg-0"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.div
              className="glass-card rounded-4 w-100 h-100 p-0 overflow-hidden"
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              {/* Image */}
              <div style={{ height: "555px", overflow: "hidden" }}>
                <img
                  src="https://images.pexels.com/photos/2629320/pexels-photo-2629320.jpeg"
                  alt="About HorizonView"
                  className="img-fluid w-100 h-100"
                  style={{ objectFit: "cover" }}
                />
              </div>

              {/* ✅ Centered Text */}
              <motion.div
                className="p-4 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h5 className="fw-bold fs-3"   style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>
                  Your Journey, Our Passion
                </h5>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* ✅ RIGHT: TEXT BLOCK */}
          <motion.div
            className="col-lg-6 d-flex align-items-stretch"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.div
              className="glass-card p-5 rounded-4 w-100 d-flex flex-column h-100"
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              style={{ maxHeight: "700px" }}
            >
              <motion.h2
                className="fw-bold gradient-text mb-4 display-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                 style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}
              >
                About HorizonView
              </motion.h2>

              <motion.p
                className="text-light mb-4 fs-5 lh-base"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                viewport={{ once: true }}
              >
                We are a passionate travel company dedicated to crafting unforgettable journeys.
                From relaxing getaways to thrilling adventures, we turn your travel dreams
                into reality with personalized service and expert guidance.
              </motion.p>

              <motion.p
                className="text-light mb-4 fs-5 lh-base"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                viewport={{ once: true }}
              >
                With years of experience and trusted global partnerships, we ensure seamless
                travel experiences — offering unbeatable deals, comfortable stays,
                and hassle-free arrangements.
              </motion.p>

              <motion.button
                className="btn btn-primary px-5 py-3 rounded-pill fw-semibold fs-5 border-0 mt-auto"
                style={{
                  background: "linear-gradient(45deg, #ff6b6b, #feca57)",
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px rgba(255, 107, 107, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                Explore More
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* ✅ Mission & Vision (unchanged) */}
        <motion.div
          className="row mt-5 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="fw-bold gradient-text mb-5 display-4"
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
            Our Mission & Vision
          </motion.h2>

          {[
            {
              icon: FaGlobeAsia,
              title: "Global Reach",
              text: "Connecting travelers with beautiful destinations worldwide.",
            },
            {
              icon: FaHandshake,
              title: "Trusted Partnerships",
              text: "Collaborating with airlines, hotels, and tour operators for the best experiences.",
            },
            {
              icon: FaUsers,
              title: "Customer First",
              text: "Every journey we plan is focused on comfort, joy, and satisfaction.",
            },
            {
              icon: FaCompass,
              title: "Guided by Passion",
              text: "We love what we do — creating memorable adventures every time.",
            },
          ].map((item, index) => (
            <div key={index} className="col-xl-3 col-lg-6 col-md-6 mb-4">
              <motion.div
                className="glass-card p-4 rounded-4 h-100 d-flex flex-column"
                  style={{ minHeight: "350px" }}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300 },
                }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.6,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="icon-wrapper mb-3 mx-auto"
                  style={{
                    width: "80px",
                    height: "80px",
                    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <item.icon className="fs-2 text-white" />
                </motion.div>

                <h5 className="fw-semibold text-white mb-3 fs-4">
                  {item.title}
                </h5>
                <p className="text-light flex-grow-1" style={{ lineHeight: "1.6" }}>
                  {item.text}
                </p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
