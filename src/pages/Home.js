

import React from "react";
import HeroSection from "./HeroSection";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";

import "bootstrap/dist/css/bootstrap.min.css";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div id="home">
        <HeroSection />
      </div>

      {/* About Section */}
      <div id="about">
        <About />
      </div>

      {/* Services Section */}
      <div id="services">
        <Services />
      </div>

      {/* Contact Section */}
      <div id="contact">
        <Contact />
      </div>
    </>
  );
}
