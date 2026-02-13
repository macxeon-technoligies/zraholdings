import { Routes, Route, Link } from "react-router-dom";
import Homeindex from "./Home/index.jsx";
import AboutIndex from "./About/index.jsx";
import CompaniesIndex from "./Companies/index.jsx";
import ProjectsIndex from "./Projects/index.jsx";
import ServicesIndex from "./Services/index.jsx";
import ContactUs from "./Contact-us/index.jsx";
import LegacyIndex from "./Legacy/index.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Homeindex />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/about" element={<AboutIndex />} />
        <Route path="/companies" element={<CompaniesIndex />} />
        <Route path="/projects" element={<ProjectsIndex />} />
        <Route path="/services" element={<ServicesIndex />} />
        <Route path="/legacy" element={<LegacyIndex />} /> 
      </Routes>
    </>
  );
}

export default App;
