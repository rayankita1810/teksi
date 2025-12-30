import React from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AboutSection from "./AboutPageSections/AboutSection";
import OurTeamSection from "./AboutPageSections/OurTeamSection";
import WhyTeksiSection from "./AboutPageSections/WhyTeksiSection";
import WhatsAppIcon from "../WhatsAppIcon";

const About = () => {
  return (
    <>
      <Navbar />
      <AboutSection />
      <OurTeamSection />
      <WhyTeksiSection />
      <Footer />
      <WhatsAppIcon/>
    </>
  );
};

export default About;
