import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">StartUp<span>Pro</span></div>
        
        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <Link to="hero" smooth={true} duration={500}>Home</Link>
          <Link to="features" smooth={true} duration={500}>Features</Link>
          <Link to="testimonials" smooth={true} duration={500}>Testimonials</Link>
          <Link to="cta" smooth={true} duration={500}>Get Started</Link>
        </div>
        
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;