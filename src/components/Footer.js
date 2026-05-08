


// import React from "react";
// import { motion } from "framer-motion";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaTwitter,
//   FaLinkedinIn,
//   FaPhoneAlt,
//   FaEnvelope
// } from "react-icons/fa";
// import "../styles/Footer.css";

// export default function Footer() {
//   return (
//     <motion.footer
//       className="footer-glass position-relative"
//       initial={{ opacity: 0, y: 50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1 }}
//     >
     

//       <div className="container position-relative z-1">
//         <div className="row text-center text-md-start align-items-center">
          
//           {/* Brand & Social */}
//           <div className="col-md-4 mb-4 mb-md-0 d-flex flex-column justify-content-start">
//             <h4 className="fw-bold text-white">VacationClock</h4>
//             <p className="text-light">
//               Explore the world with our curated travel experiences.
//             </p>

//             <div className="d-flex justify-content-center justify-content-md-start gap-3 fs-5 mt-3">
//               <a href="#" className="text-white social-icon">
//                 <FaFacebookF />
//               </a>
//               <a href="#" className="text-white social-icon">
//                 <FaInstagram />
//               </a>
//               <a href="#" className="text-white social-icon">
//                 <FaTwitter />
//               </a>
//               <a href="#" className="text-white social-icon">
//                 <FaLinkedinIn />
//               </a>
//             </div>
//           </div>

//           {/* Contact Info */}
//           <div className="col-md-4 mb-4 mb-md-0">
//             <h5 className="fw-semibold text-white">Contact Us</h5>

//             <p className="text-light mb-2">
//               <FaPhoneAlt className="me-2" /> +91 12345 67890
//             </p>
//             <p className="text-light">
//               <FaEnvelope className="me-2" /> support@vacationclock.com
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div className="col-md-4">
//             <h5 className="fw-semibold text-white">Quick Links</h5>

//             <div className="d-flex flex-column gap-2 mt-2">
//               <a href="#home" className="text-white quick-link text-decoration-none">
//                 Home
//               </a>
//               <a href="#about" className="text-white quick-link text-decoration-none">
//                 About
//               </a>
//               <a href="#services" className="text-white quick-link text-decoration-none">
//                 Services
//               </a>
//               <a href="#contact" className="text-white quick-link text-decoration-none">
//                 Contact
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* Divider */}
//         <hr className="my-4 footer-divider" />

//         <div className="text-center small text-light" style={{paddingBottom:"10px"}}>
//           © 2025 VacationClock. All rights reserved.
//         </div>
//       </div>
//     </motion.footer>
//   );
// }


import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <>
      {/* Background container for the glass effect to work */}
      <div className="footer-background-container">

      

        <motion.footer
          className="footer-glass"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="container position-relative z-1">
            <div className="row text-center text-md-start align-items-center">
              
              {/* Brand & Social */}
              {/* <div className="col-md-4 mb-4 mb-md-0 d-flex flex-column justify-content-start"> */}
              <div className="col-md-4 d-flex flex-column justify-content-start">

                <h4 className="fw-bold" style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>VacationClock</h4>
                <p className="text-light">
                  Explore the world with our curated travel experiences.
                </p>

                <div className="d-flex justify-content-center justify-content-md-start gap-3 fs-5 mt-3">
                  <a href="#" className="text-white social-icon">
                    <FaFacebookF />
                  </a>
                  <a href="#" className="text-white social-icon">
                    <FaInstagram />
                  </a>
                  <a href="#" className="text-white social-icon">
                    <FaTwitter />
                  </a>
                  <a href="#" className="text-white social-icon">
                    <FaLinkedinIn />
                  </a>
                </div>
              </div>

              {/* Contact Info */}
              <div className="col-md-4 mb-4 mb-md-0">
              <h5 className="fw-semibold" style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>Contact Us</h5>

                <p className="text-light mb-2">
                  <FaPhoneAlt className="me-2" /> +91 12345 67890
                </p>
                <p className="text-light">
                  <FaEnvelope className="me-2" /> support@vacationclock.com
                </p>
              </div>

              {/* Quick Links */}
              <div className="col-md-4">
                <h5 className="fw-semibold" style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>Quick Links</h5>

                <div className="d-flex flex-column gap-2 mt-2">
                  <a href="#home" className="text-white quick-link text-decoration-none">
                    Home
                  </a>
                  <a href="#about" className="text-white quick-link text-decoration-none">
                    About
                  </a>
                  <a href="#services" className="text-white quick-link text-decoration-none">
                    Services
                  </a>
                  <a href="#contact" className="text-white quick-link text-decoration-none">
                    Contact
                  </a>
                </div>
              </div>
            </div>

            {/* Divider */}
            <hr className="my-4 footer-divider" />

            <div className="text-center small text-light" style={{paddingBottom:"10px"}}>
              © 2025 VacationClock. All rights reserved.
            </div>
          </div>
        </motion.footer>
      </div>
    </>
  );
}