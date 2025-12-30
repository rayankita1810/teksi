import React, { useState, useEffect } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import HeroSection from "./HomePageSections/HeroSection";
import ServiceSection from "./HomePageSections/ServiceSection/ServiceSection";
import FleetSection from "./HomePageSections/FleetSection";
import TestimonialSection from "./HomePageSections/TestimonialSection/TestimonialSection";
import ContactSection from "./HomePageSections/ContactSection";
import WhatsAppIcon from "../WhatsAppIcon";

const Home = () => {
  const [showWhatsAppIcon, setShowWhatsAppIcon] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      const scrollThreshold = 300; 

      if (scrollPosition > scrollThreshold) {
        setShowWhatsAppIcon(true);
      } else {
        setShowWhatsAppIcon(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <Navbar />
      <HeroSection />
      <ServiceSection />
      <FleetSection />
      <TestimonialSection />
      <ContactSection />
      <Footer />
      {showWhatsAppIcon && <WhatsAppIcon />}
    </>
  );
};

export default Home;
