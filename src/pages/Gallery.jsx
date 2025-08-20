import React from "react";
import "./Gallery.css";
import HeroSection from "../components/HeroSection";
import introImage from '../assets/blurry-background-with-fresh-green-plant-office-area_176841-40438.avif';
import introImage1 from '../assets/IMG-20250815-WA0056.jpg';
import introImage2 from '../assets/IMG-20250815-WA0063.jpg';
import introImage3 from '../assets/IMG-20250815-WA0061.jpg';
import introImag4 from '../assets/IMG-20250815-WA0068.jpg';
import introImage5 from '../assets/IMG-20250815-WA0071.jpg';
import introImage6 from '../assets/IMG-20250815-WA0069.jpg';
import introImage7 from '../assets/IMG-20250815-WA0060.jpg';
import introImage8 from '../assets/IMG-20250815-WA0064.jpg';
import introImage9 from '../assets/IMG-20250815-WA0057.jpg';

const GalleryPage = () => {
  const images = [
    {
      // Corrected: Removed extra curly braces
      src: introImage1,
      alt: "A collection of plants in an office environment",
    },
    {
      src: introImage2,
      alt: "Lush greenery on display",
    },
    {
      src: introImage3,
      alt: "A small indoor garden setup",
    },
    {
      src: introImag4,
      alt: "A variety of potted plants on a table",
    },
    {
      src: introImage5,
      alt: "Plants used for event decoration",
    },
    {
      src: introImage6,
      alt: "A green wall installation",
    },
    {
      src: introImage7,
      alt: "A green wall installation",
    },
    {
      src: introImage8,
      alt: "A green wall installation",
    },
    {
      src: introImage9,
      alt: "A green wall installation",
    },
  ];

  return (
    <div className="gallery-section">
      {/* Hero Section */}
      <HeroSection
        imageSrc={introImage}
        title="Gallery"
        heading="Explore our beautiful plant collection"
        subtext="Find inspiration for your space"
        buttonText="View Gallery"
      />

      {/* Gallery Grid */}
      <section className="gallery-grid-section">
        <div className="image-grid">
          {images.map((image, index) => (
            <div className="image-item" key={index}>
              <img src={image.src} alt={image.alt} className="gallery-image" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
