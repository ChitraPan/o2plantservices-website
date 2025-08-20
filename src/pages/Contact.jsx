import React from "react";
import "./Contact.css";
import HeroSection from "../components/HeroSection";
import introImage from '../assets/forest_aerial_view_green_150277_2560x1440.jpg';

const ContactPage = () => {
  return (
    <div className="contact-container">
      {/* Hero Section */}
      <HeroSection
        imageSrc={introImage}
        title="Contact Us"
        heading="Get in touch with us"
        subtext="We are here to help you"
        buttonText="Contact Now"
      />

      {/* Contact Info and Form Section */}
      <section className="contact-main-section">
        <div className="contact-main-container">
          <div className="contact-info-container">
            <h1 className="contact-info-heading">Let's Get In Touch</h1>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-label">Location</span>
                <p className="contact-text">
                  Bangalore, Karnataka, India
                </p>
              </div>
              <div className="contact-item">
                <span className="contact-label">Email Address</span>
                <p className="contact-text">info@O2plantservices.com</p>
              </div>
              <div className="contact-item">
                <span className="contact-label">Call Us</span>
                <p className="contact-text">+91 9986552606</p>
              </div>
            </div>
          </div>
          <div className="form-card">
            <h2 className="form-heading">Contact us</h2>
            <form className="contact-form">
              <input type="text" placeholder="Name" className="form-input" />
              <input type="email" placeholder="Email" className="form-input" />
              <input
                type="text"
                placeholder="Phone Number"
                className="form-input"
              />
              <input type="text" placeholder="Pincode" className="form-input" />
              <textarea
                placeholder="Message"
                rows="5"
                className="form-textarea"
              ></textarea>
              <button type="submit" className="submit-button">
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-container">
          {/* Using a placeholder for the map */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.791552504443!2d77.06019627521092!3d28.57790727572718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1f7c7f0b5d5b%3A0x6d5c6b9b3e1d6d5c!2sDundahera%20Rd%2C%20near%20Ganpati%20Farm%2C%20Bijwasan%2C%20Delhi%2C%20110061!5e0!3m2!1sen!2sin!4v1699945398710!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
