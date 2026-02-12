import HeroSection from "./HeroSection"
import AboutSection from "./AboutSection"
import ServicesSection from "./ServicesSection"
import StatisticsBar from "./StatisticsBar"
import FeaturedProjects from "./FeaturedProjects"
import GroupOfCompanies from "./GroupOfCompanies"
import MidPageBanner from "./MidPageBanner"
import CorporateProgress from "./CorporateProgress"
import Footer from "../Common/Footer"
import Navbar from "../Common/Navbar"
import { useEffect } from "react"

const Homeindex = () => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
    return (
        <div>
            <Navbar />
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <StatisticsBar />
            <FeaturedProjects />
            <GroupOfCompanies />
            <MidPageBanner />

            <Footer />
        </div>
    )
}

export default Homeindex