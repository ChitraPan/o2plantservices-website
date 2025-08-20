import React from 'react';
import HeroSection from '../components/HeroSection';
import './Services.css';
import introImage from '../assets/Office_Plants_-_Blog-1_1800x.webp';
import { FaLeaf, FaSeedling, FaPalette, FaTree, FaGraduationCap, FaGift } from 'react-icons/fa';

const ServicesPage = () => {
  // Hard-coded data for the Services with icons
  const services = [
    {
      id: 1,
      title: 'Plants On Hire',
      description: 'Our Plants on Hire service offers a seamless way to incorporate greenery into your space without the commitment of ownership. Ideal for corporate offices, events, and trade shows.',
      icon: <FaLeaf />,
    },
    {
      id: 2,
      title: 'Corporate Gifting',
      description: 'Our eco-friendly plant gifts are the perfect way to show appreciation to clients, employees, and partners. Choose from a wide selection of beautiful, lasting plants.',
      icon: <FaGift />,
    },
    {
      id: 3,
      title: 'Miniature Gardening',
      description: 'Miniature gardening is a unique and creative way to bring a tiny, living landscape into your home or office. We offer custom designs and workshops to help you create your own.',
      icon: <FaPalette />,
    },
    {
      id: 4,
      title: 'Landscaping & Maintenance',
      description: 'Our landscaping experts design and maintain beautiful outdoor spaces. From concept to completion, we ensure your landscape is a thriving, picturesque environment.',
      icon: <FaTree />,
    },
    // {
    //   id: 5,
    //   title: 'Horticulture Training',
    //   description: 'We offer specialized training programs and workshops for individuals and corporate teams. Learn the art and science of plant care and grow your own green thumb.',
    //   icon: <FaGraduationCap />,
    // },
    {
      id: 5,
      title: 'Horticulture Services',
      description: 'We provide comprehensive horticultural solutions, including garden design, plant selection, and full-scale maintenance to keep your green spaces vibrant and healthy.',
      icon: <FaSeedling />,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        imageSrc={introImage}
        title="Our Services"
        heading="Discover our plant solutions"
        subtext="From plant rentals to full-scale landscaping, we have you covered."
        buttonText="View All"
      />

      {/* Services Grid Section */}
      <section className="services-grid-section">
        <div className="services-grid-content">
          <h2 className="services-heading">Our Services</h2>
          <div className="services-description-box">
            <p className="services-subtext">
              O2 Plant Services offers a wide range of plant-related solutions, from on-site plant rentals for corporate spaces and events to gardening and maintenance services. We have an extensive collection of indoor plants to suit all your needs and offer a selection of decorative planters for home decor.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon-container">
                  {service.icon}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
