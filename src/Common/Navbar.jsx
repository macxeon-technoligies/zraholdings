import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setOpen(!open);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 
      ${isScrolled ? "bg-white shadow-md" : "bg-transparent"}
    `}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo Switcher */}
        <div>
          <Link to="/">
          <img
            src={isScrolled ? "/logo_colour.webp" : "/logo.webp"}
            className="w-[70px] transition-all duration-300"
          />
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul
          className={`hidden md:flex space-x-10 font-medium transition-colors duration-300 
            ${isScrolled ? "text-gray-900" : "text-white"}
          `}
        >
          <li><Link className="hover:text-blue-600" to="/">Home</Link></li>
          <li><Link className="hover:text-blue-600" to="/about">About</Link></li>
          <li><Link className="hover:text-blue-600" to="/companies">Companies</Link></li>
          <li><Link className="hover:text-blue-600" to="/projects">Projects</Link></li>
          <li><Link className="hover:text-blue-600" to="/services">Services</Link></li>
          <li><Link className="hover:text-blue-600" to="/legacy">Legacy</Link></li>
          <li><Link className="hover:text-blue-600" to="/contact">Contact</Link></li>
        </ul>

        {/* Mobile Hamburger */}
        <button className="md:hidden" onClick={toggleMenu}>
          {open ? (
            <X size={28} className={`${isScrolled ? "text-gray-900" : "text-white"}`} />
          ) : (
            <Menu size={28} className={`${isScrolled ? "text-gray-900" : "text-white"}`} />
          )}
        </button>
      </div>

      {/* FULL SCREEN MOBILE MENU */}
      <div
        className={`fixed inset-0 bg-white flex flex-col items-center justify-center 
          transform transition-transform duration-300 ease-in-out
          ${open ? "translate-y-0" : "-translate-y-full"} 
          md:hidden z-50`}
      >
        <ul className="space-y-8 text-3xl font-semibold text-gray-800 text-center">
          <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
          <li><Link to="/about" onClick={toggleMenu}>About</Link></li>
          <li><Link to="/companies" onClick={toggleMenu}>Companies</Link></li>
          <li><Link to="/projects" onClick={toggleMenu}>Projects</Link></li>
          <li><Link to="/services" onClick={toggleMenu}>Services</Link></li>
          <li><Link to="/legacy" onClick={toggleMenu}>Legacy</Link></li>
          <li><Link to="/contact" onClick={toggleMenu}>Contact</Link></li>
        </ul>

        <button className="absolute top-6 right-6" onClick={toggleMenu}>
          <X size={35} />
        </button>
      </div>
    </nav>
  );
}
