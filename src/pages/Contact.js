import React from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "../styles/Contact.css";

export default function Contact() {
  const contactInfo = [
    {
      icon: FaPhoneAlt,
      title: "Call Us",
      detail: "+91 12345 6789",
      color: "#ff6b6b"
    },
    {
      icon: FaEnvelope,
      title: "Email Us",
      detail: "support@travelagency.com",
      color: "#feca57"
    },
    {
      icon: FaMapMarkerAlt,
      title: "Visit Us",
      detail: "123 Paradise Street, Mumbai, India",
      color: "#48dbfb"
    }
  ];

  return (
    <section
      id="contact"
      className="py-5 position-relative"
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        overflow: "hidden",
        minHeight: "100vh",
      }}
    >
      {/* Background Image with Overlay */}
      <div className="background-container">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2035&q=80"
          alt="Contact Background"
          className="background-image"
        />
        <div className="background-overlay"></div>
      </div>

      <div className="container position-relative z-1">
        {/* ✨ Heading */}
        <motion.h2
          className="text-center fw-bold mb-5 display-4 gradient-text"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        <div className="row align-items-center">
          {/* 🗺️ Map Section */}
          <motion.div
            className="col-lg-6 mb-5 mb-lg-0"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="glass-card rounded-4 overflow-hidden"
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              <iframe
                title="Travel Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0860463895833!2d144.96315771531674!3d-37.81362797975106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577c1cbdc12a30!2sMelbourne!5e0!3m2!1sen!2sin!4v1709298342752!5m2!1sen!2sin"
                width="100%"
                height="420"
                style={{ border: 0, filter: "sepia(0.3) hue-rotate(180deg)" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </motion.div>
          </motion.div>

          {/* 📬 Contact Form */}
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="glass-card p-4 p-md-5 rounded-4"
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              <motion.h4
                className="fw-bold gradient-text mb-4 fs-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                Send Us a Message
              </motion.h4>
              <form>
                <div className="form-floating mb-4">
                  <input
                    type="text"
                    className="form-control glass-input rounded-3"
                    id="name"
                    placeholder="Your Name"
                    required
                  />
                  <label htmlFor="name" className="text-light">Full Name</label>
                </div>

                <div className="form-floating mb-4">
                  <input
                    type="email"
                    className="form-control glass-input rounded-3"
                    id="email"
                    placeholder="name@example.com"
                    required
                  />
                  <label htmlFor="email" className="text-light">Email Address</label>
                </div>

                <div className="form-floating mb-4">
                  <input
                    type="text"
                    className="form-control glass-input rounded-3"
                    id="subject"
                    placeholder="Subject"
                  />
                  <label htmlFor="subject" className="text-light">Subject</label>
                </div>

                <div className="form-floating mb-4">
                  <textarea
                    className="form-control glass-input rounded-3"
                    placeholder="Leave a message here"
                    id="message"
                    style={{ height: "120px" }}
                  ></textarea>
                  <label htmlFor="message" className="text-light">Your Message</label>
                </div>

                <motion.button
                  type="submit"
                  className="btn btn-primary w-100 py-3 rounded-pill fw-semibold fs-5 border-0"
                  style={{
                    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 10px 25px rgba(255, 107, 107, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        </div>

        {/* 📞 Contact Info Cards */}
        <motion.div
          className="row mt-5 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {contactInfo.map((info, i) => (
            <motion.div
              key={i}
              className="col-lg-4 col-md-6 mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="glass-card p-4 rounded-4 h-100 contact-info-card"
                whileHover={{ 
                  y: -10,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                <motion.div
                  className="contact-icon-wrapper mb-3 mx-auto"
                  style={{
                    width: "70px",
                    height: "70px",
                    background: `linear-gradient(45deg, ${info.color}, ${info.color}dd)`,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <info.icon className="fs-3 text-white" />
                </motion.div>
                <h6 className="fw-bold text-white mb-2 fs-5">{info.title}</h6>
                <p className="text-light mb-0">{info.detail}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}