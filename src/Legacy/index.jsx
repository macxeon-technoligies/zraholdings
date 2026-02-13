import React, { useEffect } from 'react'
import Navbar from "../Common/Navbar";
import Footer from "../Common/Footer";
import HeroSection from "./HeroSection";
import AboutSection from './AboutSection';
import ProjectsSection from './ProjectsSection';

const LegacyIndex = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <AboutSection/>
      <ProjectsSection/>
      <Footer/>
    </div>
  );
};

export default LegacyIndex;
