// src/views/components/Navbar.js
import React from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import logo from '../../assets/visijayaLogo.png';

const Navbar = () => {
    const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  };
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-base-100 shadow-md sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div onClick={scrollToTop} className="flex items-center space-x-2 hover:cursor-pointer">
            <img 
              src={logo} 
              alt="PT VISIJAYA Insan Cemerlang" 
              className="h-8 w-auto"
            />
          <div className="text-primary font-bold text-xl">VISIJAYA</div>
          <span className="text-sm text-base-content/70">Insan Cemerlang</span>
        </div>

        <div className="flex items-center space-x-4">
          <ul className="hidden md:flex space-x-6">
            <li><Link to="about" smooth={true} duration={500} className="hover:text-primary transition cursor-pointer">About</Link></li>
            <li><Link to="services" smooth={true} duration={500} className="hover:text-primary transition cursor-pointer">Services</Link></li>
            <li><Link to="team" smooth={true} duration={500} className="hover:text-primary transition cursor-pointer">Team</Link></li>
            <li><Link to="projects" smooth={true} duration={500} className="hover:text-primary transition cursor-pointer">Projects</Link></li>
            <li><Link to="contact" smooth={true} duration={500} className="hover:text-primary transition cursor-pointer">Contact</Link></li>
          </ul>
          <ThemeToggle />
          <Link to="contact" smooth={true} duration={500}>
            <button className="btn btn-primary btn-sm hidden md:inline-flex">Contact</button>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;