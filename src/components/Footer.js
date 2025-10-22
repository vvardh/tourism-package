
import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHeart
} from "react-icons/fa";
import "../styles/Footer.css";

export default function Footer() {
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6
      }
    })
  };

  const socialIcons = [
    { icon: FaFacebookF, color: "#1877F2", href: "#" },
    { icon: FaInstagram, color: "#E4405F", href: "#" },
    { icon: FaTwitter, color: "#1DA1F2", href: "#" },
    { icon: FaLinkedinIn, color: "#0A66C2", href: "#" }
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Destinations", href: "#destinations" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <motion.footer
      className="footer-glass position-relative"
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {/* Background Overlay */}
      <div className="footer-background"></div>
      
      <div className="container position-relative z-1">
        <div className="row text-center text-md-start align-items-start">
          {/* Brand & Description */}
          <motion.div 
            className="col-lg-4 col-md-6 mb-5 mb-md-0"
            custom={0}
            variants={itemVariants}
          >
            <motion.h4 
              className="fw-bold gradient-text mb-3 display-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <i className="fas fa-mountain me-2"></i>
              VacationClock
            </motion.h4>
            <p className="text-light mb-4 fs-5 lh-base">
              Discover breathtaking landscapes and create unforgettable memories with our premium travel experiences.
            </p>
            
            {/* Social Media Icons */}
            <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="social-icon"
                  style={{ '--icon-color': social.color }}
                  whileHover={{ 
                    scale: 1.2,
                    y: -5
                  }}
                  whileTap={{ scale: 0.9 }}
                  custom={index + 1}
                  variants={itemVariants}
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className="col-lg-4 col-md-6 mb-5 mb-md-0"
            custom={1}
            variants={itemVariants}
          >
            <motion.h5 
              className="fw-semibold text-white mb-4 fs-4"
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Get In Touch
            </motion.h5>
            
            <motion.div 
              className="contact-item d-flex align-items-center mb-3"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 500 }}
            >
              <div className="contact-icon">
                <FaPhoneAlt />
              </div>
              <span className="text-light ms-3">+91 1234 56789</span>
            </motion.div>
            
            <motion.div 
              className="contact-item d-flex align-items-center mb-3"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 500 }}
            >
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <span className="text-light ms-3">support@vacationclock.com</span>
            </motion.div>
            
            <motion.div 
              className="contact-item d-flex align-items-start mb-3"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 500 }}
            >
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <span className="text-light ms-3">
                123 Paradise Street<br />
                Mumbai, India 400001
              </span>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            className="col-lg-4 col-md-12"
            custom={2}
            variants={itemVariants}
          >
            <motion.h5 
              className="fw-semibold text-white mb-4 fs-4"
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Quick Links
            </motion.h5>
            
            <div className="d-flex flex-column gap-3">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  className="quick-link text-light text-decoration-none"
                  whileHover={{ 
                    x: 10,
                    color: "#feca57"
                  }}
                  transition={{ type: "spring", stiffness: 400 }}
                  custom={index + 3}
                  variants={itemVariants}
                >
                  <i className="fas fa-chevron-right me-2 small"></i>
                  {link.name}
                </motion.a>
              ))}
            </div>

            {/* Newsletter Subscription */}
            <motion.div 
              className="newsletter mt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-light mb-2">Subscribe to our newsletter</p>
              <div className="input-group">
                <input 
                  type="email" 
                  className="form-control glass-input" 
                  placeholder="Your email" 
                />
                <motion.button 
                  className="btn btn-subscribe"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <i className="fas fa-paper-plane"></i>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.hr 
          className="my-5 footer-divider"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          viewport={{ once: true }}
        />

        {/* Copyright */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-light mb-0 fs-6">
            © 2025 VacationClock. Made with <FaHeart className="text-danger mx-1" /> for travelers worldwide.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}