import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="w-full bg-blue-600 text-white px-6 md:px-20 py-6 flex justify-between items-center">
      {/* Logo */}
      <h1 className="text-2xl font-bold">ct digital</h1>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-8">
        <a href="#services" className="hover:text-gray-200">Services</a>
        <a href="#about" className="hover:text-gray-200">About Us</a>
        <a href="#contact" className="hover:text-gray-200">Contact Us</a>
        <a href="#careers" className="hover:text-gray-200">Careers</a>
      </div>

      {/* Mobile Hamburger Icon */}
      <div className="md:hidden cursor-pointer" onClick={toggleMenu}>
        {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-0 right-0 w-3/4 h-full bg-white text-black shadow-lg z-50 p-6 flex flex-col space-y-6 transition-all duration-300">
          {/* Close Button */}
          <button
            className="absolute top-4 right-4 text-2xl"
            onClick={toggleMenu}
          >
            <FaTimes />
          </button>

          {/* Links */}
          <a href="#services" className="hover:text-blue-600" onClick={toggleMenu}>Services</a>
          <a href="#about" className="hover:text-blue-600" onClick={toggleMenu}>About Us</a>
          <a href="#contact" className="hover:text-blue-600" onClick={toggleMenu}>Contact Us</a>
          <a href="#careers" className="hover:text-blue-600" onClick={toggleMenu}>Careers</a>
        </div>
      )}
    </nav>
  );
}
