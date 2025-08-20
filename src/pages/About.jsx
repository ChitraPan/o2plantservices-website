import React from "react";
import "./About.css";
import HeroSection from "../components/HeroSection";
import introImage from "../assets/wp7401472.webp";
import introImage1 from "../assets/indoor-potted-houseplants-703b321a-81cf8e1f9aee48a28e1be3bbc45e4386.jpg"; // Your imported image

const AboutPage = () => {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <HeroSection
        imageSrc={introImage}
        title="About Us"
        heading="Learn more about our mission"
        subtext="We bring nature closer to you"
      />

      {/* Our Story Section */}
      <section
        className="about-section"
        // style={{ backgroundImage: `url(${introImage})` }}
      >
        <h2 className="section-heading">Our Story</h2>
        <div className="story-content">
          <p className="story-paragraph">
            The O2Plant Services is a leading provider of plant rental and
            maintenance services tailored for corporate environments, College
            campuses and Real estate premises . We specialize in creating
            vibrant, sustainable workspaces that enhance employee well-being and
            reflect your commitment to eco-conscious practices. With bi-weekly
            maintenance, our expert team ensures your greenery thrives,
            transforming offices into serene, productive havens..
          </p>
          {/* <p className="story-paragraph">
            Presently, we serve over 100 companies nationwide. As part of our
            ongoing commitment to customer satisfaction, we have expanded our
            services to the UAE as well.
          </p> */}
          <p className="story-paragraph">
            We specialize in providing a wide range of indoor plants for rent
            that create an exceptional ambiance for spaces of all sizes—from
            corporate events to private homes. With our unique "Rent-a-Plant"
            service, you can easily access and enjoy greenery without the hassle
            of long-term ownership and maintenance. We also provide bespoke
            plant-gifting services, interior/exterior plant solutions, and
            landscape architecture, all with the aim of creating a more vibrant
            and livable future for our planet.
          </p>
        </div>
      </section>

      {/* Our Goal Section */}
      <section className="goal-section">
        <div className="goal-content-wrapper">
          <div className="goal-image-container">
            <h2 className="goal-image-text">
              We turn your green dreams into reality!
            </h2>
            <img
              src={introImage1}
              alt="A person holding a large indoor plant"
              className="goal-image"
            />
          </div>
          <div className="goal-text-container">
            <h2 className="goal-heading">Our Goal</h2>
            <p className="goal-paragraph">
              Our goal is to ensure every plant we place finds a home and
              thrives, thereby enhancing its surroundings. We believe that
              plants are living beings that not only enhance the aesthetic
              appeal of a space but also contribute to a feeling of peace and
              vitality. By using them as an architectural design element, we can
              transform any room into a refreshing oasis. We've also created a
              range of thoughtful plant gifts that provide a unique and
              long-lasting alternative to traditional presents. Our ultimate
              goal is to promote a deeper appreciation for nature and the
              importance of incorporating it into our daily lives.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
