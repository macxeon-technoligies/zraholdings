import React, { useEffect } from 'react'
import Navbar from '../Common/Navbar'
import Footer from '../Common/Footer'
import HeroSection from './HeroSection'
import AboutSection from './AboutSection'
import ServicesSection from './ServicesSection'
import OurLeadership from './leadership'
import VissionMission from './VissionMission'

const AboutIndex = () => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
    return (
        <div>
            <Navbar />
            <HeroSection />
            <AboutSection />
            <VissionMission />
            <ServicesSection />
            <OurLeadership />
            <Footer />
        </div>
    )
}

export default AboutIndex