import React, { useEffect } from 'react'
import Navbar from '../Common/Navbar'
import Footer from '../Common/Footer'
import HeroSection from './HeroSection'
import ServicesSection from './ServicesSection'
import ZRAAdvantages from './ZRAAdvantages'

const ServicesIndex = () => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
    return (
        <div>
            <Navbar />
            <HeroSection />
            <ServicesSection />
            <ZRAAdvantages />
            <Footer />
        </div>
    )
}

export default ServicesIndex