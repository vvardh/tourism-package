import React from "react";

import HeroSection from "./HeroSection";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";


import "bootstrap/dist/css/bootstrap.min.css";



export default function Home() {
  return (
    <>

      <HeroSection />
      <About />
      
      <Services />
      <Contact />
  
     
   
  
    </>
  );
}
