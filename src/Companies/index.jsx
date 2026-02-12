import React, { useEffect } from 'react'
import GroupOfCompanies from './GroupOfCompanies'
import Navbar from '../Common/Navbar'
import Footer from '../Common/Footer'
import HeroSection from './HeroSection'

const CompaniesIndex = () => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
    return (
        <div>
            <Navbar />
            <HeroSection />
            <GroupOfCompanies />
            <Footer />
        </div>
    )
}

export default CompaniesIndex