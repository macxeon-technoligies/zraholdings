import Navbar from '../Common/Navbar'
import Footer from '../Common/Footer'
import FeaturedProjects from './FeaturedProjects'
import MidPageBanner from './MidPageBanner'
import { useEffect } from 'react'
import HeroSection from './HeroSection'

const ProjectsIndex = () => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
    return (
        <div>
            <Navbar />
            <HeroSection />
            <FeaturedProjects />
            <MidPageBanner />
            <Footer />
        </div>
    )
}

export default ProjectsIndex