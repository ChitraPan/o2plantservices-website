import React from "react";
import "./HeroSection.css";

const HeroSection = ({ imageSrc, title, heading, subtext, buttonText }) => {
  return (
    <div
      className="hero-section"
      style={{ backgroundImage: `url(${imageSrc})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h2 className="hero-title">{title}</h2>
          <h1 className="hero-heading">{heading}</h1>
          <p className="hero-subtext">{subtext}</p>
          <button className="hero-button" style={{ display: "none" }}>
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
