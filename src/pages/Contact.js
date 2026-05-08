

import React, { useState } from "react";

import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "../styles/Contact.css";

export default function Contact() {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");
const [error, setError] = useState("");
const [showModal, setShowModal] = useState(false);

const handleSubmit = (e) => {
  e.preventDefault();

  if (!name || !email || !message) {
    setError("⚠ Please enter all details");
    return;  
  }

  setError("");  
  setShowModal(true);
};


  return (
    <section
      id="contact"
      className="py-5 position-relative"
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        overflow: "hidden",
        minHeight: "100vh"
  
      }}
    >
      {/* Background Image with Overlay */}
      <div className="background-container"></div>

      <div className="container position-relative z-1">

        {/* Heading */}
        <motion.h2
          className="text-center fw-bold mb-5 display-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
            style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}
        >
          Get In Touch
        </motion.h2>

        <div className="row g-4">

          {/* Left: Contact Form */}
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="card shadow-sm border-0 rounded-4 glass-card p-4 p-md-5">
              <h3 className="fw-bold gradient-text mb-4">Contact Us</h3>

             <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label text-light">Name</label>
                  {/* <input
                    type="text"
                    className="form-control form-control-lg glass-input rounded-3"
                    placeholder="Enter your name"
                  /> */}

                  <input
  type="text"
  className="form-control form-control-lg glass-input rounded-3"
  placeholder="Enter your name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

                </div>

                <div className="mb-3">
                  <label className="form-label text-light">Email</label>
                  {/* <input
                    type="email"
                    className="form-control form-control-lg glass-input rounded-3"
                    placeholder="your@email.com"
                  /> */}

                  <input
  type="email"
  className="form-control form-control-lg glass-input rounded-3"
  placeholder="your@email.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

                </div>

                <div className="mb-3">
                  <label className="form-label text-light">Message</label>
                  {/* <textarea
                    rows="4"
                    className="form-control form-control-lg glass-input rounded-3"
                    placeholder="Enter question or feedback"
                  ></textarea> */}

                  <textarea
  rows="4"
  className="form-control form-control-lg glass-input rounded-3"
  placeholder="Enter question or feedback"
  value={message}
  onChange={(e) => setMessage(e.target.value)}
></textarea>

                </div>

                {/* <button className="btn btn-primary w-100 py-3 rounded-pill fw-semibold fs-5 border-0"
                  style={{
                    background: "linear-gradient(45deg, #ff6b6b, #feca57)"
                  }}
                >
                  Submit
                </button> */}
                {error && (
  <p className=" fw-semibold mb-2" style={{
                    background: "linear-gradient(45deg, #ff6b6b, #feca57)",
                    WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
                  }}>{error}</p>
)}


                <button 
  type="submit"
  className="btn btn-primary w-100 py-3 rounded-pill fw-semibold fs-5 border-0"
  style={{
    background: "linear-gradient(45deg, #ff6b6b, #feca57)"
  }}
>
  Submit
</button>

              </form>
            </div>


{showModal && (
  <div 
    className="modal fade show "
    style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content rounded-4 p-3 text-center glass-card text-white">

        <h4 className="fw-bold mb-3">Thank You!</h4>
        <p className="mb-4">
          We have received your message. <br />
          Our team will contact you soon.
        </p>

        <button 
          className="btn btn-primary rounded-pill px-4 py-2 fw-semibold"
          style={{
            background: "linear-gradient(45deg, #ff6b6b, #feca57)",
            border: "none"
          }}
          onClick={() => setShowModal(false)}
        >
          OK
        </button>

      </div>
    </div>
  </div>
)}



          </motion.div>

          {/* Right: Contact Details + Map */}
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="card shadow-sm border-0 rounded-4 glass-card p-4 p-md-5">

              <h3 className="fw-bold gradient-text mb-3">Reach Out to Us</h3>
              <p className="text-light mb-4">
                We would love to hear from you. Whether you have questions,
                feedback, or need help planning your next adventure, our team is ready to help.
              </p>

              {/* Office */}
              <div className="d-flex align-items-start mb-4">
                <FaMapMarkerAlt className="fs-3  me-3" style={{
    color: "#ff6b6b"   // ← This applies color only to the icon
  }} />
                <div>
                  <h6 className="fw-bold text-light mb-1">Our Office</h6>
                  <p className="text-light">
                    123 Paradise Street, Mumbai, India
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="d-flex align-items-start mb-4">
                <FaEnvelope className="fs-3 me-3"  style={{
    color: "#ff6b6b"   // ← This applies color only to the icon
  }} />
                <div>
                  <h6 className="fw-bold text-light mb-1">Email Us</h6>
                  <p className="text-light">support@travelagency.com</p>
                </div>
              </div>

              {/* Phone */}
              <div className="d-flex align-items-start mb-4">
                <FaPhoneAlt className="fs-3  me-3" style={{
    color: "#ff6b6b"   // ← This applies color only to the icon
  }}/>
                <div>
                  <h6 className="fw-bold text-light mb-1">Call Us</h6>
                  <p className="text-light">+91 12345 6789</p>
                </div>
              </div>

              {/* Map */}
             
                <iframe
                title="Travel Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0860463895833!2d144.96315771531674!3d-37.81362797975106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577c1cbdc12a30!2sMelbourne!5e0!3m2!1sen!2sin!4v1709298342752!5m2!1sen!2sin"
                width="50%"
                height="75"
                style={{ border: 0, filter: "sepia(0.3) hue-rotate(180deg)" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
              {/* </div> */}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
