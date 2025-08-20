import React, { useState, useEffect } from 'react';
import { FaLeaf, FaSeedling, FaTree, FaBox, FaHeart, FaSearchLocation } from 'react-icons/fa';
import { MdOutlineAgriculture } from 'react-icons/md';
import './Home.css';
// Note: In a real-world app, you would import local images like this:
import introImage from '../assets/beautiful-indoor-plant-in-pot-on-white-background-1024x819.jpg';
import introImage1 from '../assets/452706.webp'; 
import introImage2 from '../assets/green-leaf-plant-18.jpg'; 
import introImage3 from '../assets/the-scented-herb-garden-1402634-01-718860c532154d7e9f6ae157c001310e.jpg';

const HomePage = () => {
  // Hard-coded services data
  const services = [
    { id: '1', name: 'Plant Rental', description: 'Enhance your office with beautiful, low-maintenance plants.' },
    { id: '2', name: 'Landscaping & Maintenance', description: 'Full-service garden design and regular upkeep.' },
    { id: '3', name: 'Horticulture Training', description: 'Workshops to help your team grow their own green thumb.' },
    { id: '4', name: 'Corporate Gifting', description: 'Eco-friendly plant gifts for your clients and employees.' }
  ];

  // Array of background images for the slideshow.
  // Using placeholder URLs for demonstration. Replace with your actual image paths.
  const heroImages = [
    introImage1,
    introImage2,
    introImage3,
  ];

  // State to track the current image index
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // useEffect hook to manage the slideshow timer
  useEffect(() => {
    // Set up an interval to change the image every 3 seconds (3000ms)
    const intervalId = setInterval(() => {
      // Increment the index, and loop back to 0 if we reach the end of the array
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % heroImages.length);
    }, 3000);

    // Clean up the interval when the component unmounts to prevent memory leaks
    return () => clearInterval(intervalId);
  }, [heroImages.length]);

  return (
    <>
      {/* Hero Section */}
      <div 
        className="hero-section" 
        style={{ backgroundImage: `url(${heroImages[currentImageIndex]})` }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-heading">Rent or Buy Plants for your Workspace</h1>
          <p className="hero-text">Enhance your environment with lush greenery, tailored to your needs for offices, events, and special occasions.</p>
          {/* <button className="hero-button">
            Learn More
          </button> */}
        </div>
      </div>
      
      {/* Intro Section */}
      <div className="intro-section">
        <div className="intro-content">
          <div className="intro-text-block">
            <h2 className="intro-heading">For People Who Love Plants</h2>
            <p className="intro-paragraph">
              O2 Plant Services is dedicated to bringing nature into your life. We offer a wide range of services from plant rentals for corporate events to full-scale landscaping and maintenance. Our mission is to create greener, healthier, and more beautiful spaces for you to live and work. We believe that a touch of nature can transform any environment.
            </p>
          </div>
          <div className="intro-image-block">
            {/* The imported image is now used here */}
            <img 
              src={introImage}
              alt="Beautiful indoor plant in a pot on a white background" 
              className="intro-image" 
            />
          </div>
        </div>
      </div>

      {/* New Section: Delivery & Services */}
      <div className="delivery-features-section">
        <div className="delivery-features-container">
          <div className="feature-card">
            <FaBox className="feature-icon" />
            <p className="feature-text">Delivered With care</p>
          </div>
          <div className="feature-card">
            <FaHeart className="feature-icon" />
            <p className="feature-text">Excellent Service</p>
          </div>
          <div className="feature-card">
            <FaSearchLocation className="feature-icon" />
            <p className="feature-text">Available Pan India</p>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="services-section">
        <div className="services-content">
          <h2 className="services-heading">Our Services</h2>
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-icon-container">
                  {service.name.includes('Rental') && <FaLeaf className="service-icon" />}
                  {service.name.includes('Gifting') && <FaSeedling className="service-icon" />}
                  {service.name.includes('Training') && <MdOutlineAgriculture className="service-icon" />}
                  {service.name.includes('Maintenance') && <FaTree className="service-icon" />}
                </div>
                <h3 className="service-name">{service.name}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
          {/* <button className="services-button" onClick={() => window.location.href = '/Services'}>
            View All Services
          </button> */}
        </div>
      </div>

      {/* Clients Section */}
      {/* <div className="clients-section">
        <div className="clients-content">
          <h2 className="clients-heading">Our Clients</h2>
          <div className="clients-grid">
            <img src="https://placehold.co/200x80/2C3E50/ffffff?text=CNH+Industrial" alt="CNH Industrial Logo" className="client-logo" />
            <img src="https://placehold.co/200x80/003580/ffffff?text=Booking.com" alt="Booking.com Logo" className="client-logo" />
            <img src="https://placehold.co/200x80/444444/ffffff?text=Client+3" alt="Client 3 Logo" className="client-logo" />
          </div>
        </div>
      </div> */}
    </>
  );
};

export default HomePage;
