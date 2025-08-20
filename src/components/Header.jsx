import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';
import introImage from '../assets/logo of o2.png';

const Header = () => {
  // State to manage the visibility of the mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // This useEffect hook handles the no-scroll functionality
  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  }, [isMenuOpen]);

  return (
    <header className="header-container">
      <div className="header-content">
        {/* Logo and company name section */}
        <div className="logo-section">
          <img src={introImage} alt="O2 Plant Services Logo" className="logo" />
        </div>

        {/* Desktop Navigation Menu */}
        <nav className="nav-menu-desktop">
          {navLinks.map((link) => (
            <Link key={link.name} to={link.path} className="nav-button">
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Icon (Hamburger) */}
        <div className="menu-icon" onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Mobile Menu Panel */}
        <nav className={`nav-menu-mobile ${isMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-close" onClick={toggleMenu}>
            <FaTimes />
          </div>
          {navLinks.map((link) => (
            <Link key={link.name} to={link.path} className="nav-button-mobile" onClick={toggleMenu}>
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
