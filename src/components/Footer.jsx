import React from "react";
// Import the Link component
import introImage from "../assets/Green Yellow Flat Modern Food Organic Logo.png";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const contactInfo = {
    phone: "+91 9986552606",
    email: "info@O2plantservices.com",
    address: "Bangalore, Karnataka, India",
    website: "O2plantservices.com",
  };

  const impLinks = [
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" },
    { name: "Services", url: "/services" },
    { name: "Gallery", url: "/gallery" }, // Added Gallery option
    { name: "Blog", url: "/blog" },
    { name: "Consult Us", url: "/contact" },
  ];

  return (
    <footer className="footer-container">
      <div className="footer-box">
        <div className="top-follow-section">
          <h4 className="follow-heading">Follow Us!</h4>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin-button"
          >
            <FaLinkedin className="linkedin-icon" />
            Follow on LinkedIn
          </a>
        </div>
        <div className="footer-content">
          <div className="logo-social-section">
            <img
              src={introImage}
              alt="O2 plant services Logo"
              className="company-logo"
            />
            <div className="social-links">
              <a href="#" className="social-icon-link">
                <FaFacebook />
              </a>
              <a href="#" className="social-icon-link">
                <FaInstagram />
              </a>
              <a href="#" className="social-icon-link">
                <FaLinkedin />
              </a>
            </div>
          </div>
          <div className="imp-links-section">
            <h4 className="footer-heading">Imp Links</h4>
            <ul className="link-list">
              {impLinks.map((link) => (
                <li key={link.name}>
                  {/* The key change: Use the Link component */}
                  <Link to={link.url} className="link-item">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="address-list-section">
            <h4 className="footer-heading">Address List</h4>
            <ul className="address-list">
              <li className="address-item">
                <FaMapMarkerAlt className="address-icon" />
                <p>
                  {contactInfo.address.split("\n").map((line, index) => (
                    <span key={index}>
                      {line}
                      <br />
                    </span>
                  ))}
                </p>
              </li>
              <li className="address-item">
                <FaPhoneAlt className="address-icon" />
                <p>{contactInfo.phone}</p>
              </li>
              <li className="address-item">
                <FaEnvelope className="address-icon" />
                <p>{contactInfo.email}</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="copyright-container">
          <p className="copyright-text">
            Copyright © {new Date().getFullYear()} O2 Plant Services | Designed
            and Developed by Chitra Pandey.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
