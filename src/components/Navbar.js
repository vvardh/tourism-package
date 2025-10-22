


// src/components/Navbar.js
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../styles/navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest('.navbar-collapse') && !event.target.closest('.navbar-toggler')) {
        setIsMobileMenuOpen(false);
        // Close Bootstrap collapse
        const collapse = document.getElementById('navbarNav');
        if (collapse && collapse.classList.contains('show')) {
          const bsCollapse = new window.bootstrap.Collapse(collapse);
          bsCollapse.hide();
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileMenuOpen]);

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      transition: { delay: i * 0.1, duration: 0.5 }
    })
  };

  return (
    <motion.nav 
      className={`navbar navbar-expand-lg navbar-dark fixed-top ${isScrolled ? 'scrolled' : ''}`}
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container">
        <motion.a 
          className="navbar-brand fw-bold fs-3 gradient-text"
          href="#"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <i className="fas fa-mountain me-2"></i>
          VacationClock
        </motion.a>

        <button
          className="navbar-toggler glass-toggle"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <motion.span 
            className="navbar-toggler-icon"
            animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {[
              { name: "Home", href: "#", active: true },
           { name: "categories", href: "/categoriespage" },
              { name: "Packages", dropdown: true },
              { name: "About", href: "#about" },
              { name: "Contact", href: "#contact" }
            
            ].map((item, index) => (
              <motion.li 
                key={item.name}
                className="nav-item"
                custom={index}
                variants={itemVariants}
              >
                {item.dropdown ? (
                  <div className="nav-item dropdown">
                    <motion.a
                      className="nav-link dropdown-toggle"
                      href="#"
                      id="packagesDropdown"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      whileHover={{ scale: 1.05 }}
                    >
                      Packages
                    </motion.a>
                    <motion.ul
                      className="dropdown-menu glass-dropdown"
                      aria-labelledby="packagesDropdown"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <li>
                        <Link 
                          className="dropdown-item" 
                          to="/northpage"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <i className="fas fa-mountain me-2"></i>
                          North Packages
                        </Link>
                      </li>
                      <li>
                        <Link 
                          className="dropdown-item" 
                          to="/southpage"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <i className="fas fa-umbrella-beach me-2"></i>
                          South Packages
                        </Link>
                      </li>
                    </motion.ul>
                  </div>
                ) : (
                  <motion.a 
                    className={`nav-link ${item.active ? 'active' : ''}`}
                    href={item.href}
                    whileHover={{ 
                      scale: 1.05,
                      y: -2 
                    }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {item.name}
                  </motion.a>
                )}
              </motion.li>
            ))}
            
            <motion.li 
              className="nav-item"
              custom={5}
              variants={itemVariants}
            >
              <motion.a 
                className="btn btn-gradient ms-lg-3 fw-semibold px-4 py-2 rounded-pill"
                href="#"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 25px rgba(255, 107, 107, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <i className="fas fa-plane me-2"></i>
                Plan a Trip
              </motion.a>
            </motion.li>
          </ul>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
