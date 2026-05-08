


import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../styles/navbar.css";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll effect for navbar shadow
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMobileMenuOpen &&
        !event.target.closest(".navbar-collapse") &&
        !event.target.closest(".navbar-toggler")
      ) {
        setIsMobileMenuOpen(false);
        const collapse = document.getElementById("navbarNav");
        if (collapse && collapse.classList.contains("show")) {
          const bsCollapse = new window.bootstrap.Collapse(collapse);
          bsCollapse.hide();
        }
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMobileMenuOpen]);

  // Framer Motion variants
  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: (i) => ({ y: 0, opacity: 1, transition: { delay: i * 0.1, duration: 0.5 } }),
  };

  // Scroll to section (works across pages)
  const goToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const section = document.getElementById(sectionId);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav
      className={`navbar navbar-expand-lg navbar-dark fixed-top ${isScrolled ? "scrolled" : ""}`}
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container">
        <motion.a
          className="navbar-brand fw-bold fs-3"
          href="#"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
         style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}
        >
          
  


          
           VacationClock
        </motion.a>

        <button
          className="navbar-toggler"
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
          <ul className="navbar-nav ms-auto align-items-lg-center ">
            <motion.li className="nav-item" custom={0} variants={itemVariants}>
              <button className="nav-link btn btn-link" onClick={() => goToSection("home")}>Home</button>
            </motion.li>
            <motion.li className="nav-item" custom={1} variants={itemVariants}>
              <button className="nav-link btn btn-link" onClick={() => goToSection("about")}>About</button>
            </motion.li>
            <motion.li className="nav-item" custom={2} variants={itemVariants}>
              <button className="nav-link btn btn-link" onClick={() => goToSection("services")}>Services</button>
            </motion.li>
            <motion.li className="nav-item" custom={3} variants={itemVariants}>
              <button className="nav-link btn btn-link" onClick={() => goToSection("contact")}>Contact</button>
            </motion.li>

            <motion.li className="nav-item" custom={4} variants={itemVariants}>
              <Link className="nav-link" to="/categoriespage" onClick={() => setIsMobileMenuOpen(false)}>Categories</Link>
            </motion.li>

            <motion.li className="nav-item dropdown" custom={5} variants={itemVariants}>
              <div className="nav-item dropdown">
                <motion.a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="packagesDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  whileHover={{ scale: 1.05 }}
                >
                  Packages
                </motion.a>
                <motion.ul
                  className="dropdown-menu solid-dropdown"
                  aria-labelledby="packagesDropdown"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <li><Link className="dropdown-item" to="/northpage">North Packages</Link></li>
                  <li><Link className="dropdown-item" to="/southpage">South Packages</Link></li>
                </motion.ul>
              </div>
            </motion.li>
          </ul>
        </div>
      </div>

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
