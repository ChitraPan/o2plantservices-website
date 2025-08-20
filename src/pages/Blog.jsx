import React from "react";
import "./Blog.css";
import HeroSection from "../components/HeroSection";
import introImage from '../assets/beautiful-blossom-botanic-1046348.jpg';
import introImage1 from '../assets/maxresdefault.jpg';
import introImage2 from '../assets/horticulture-maintenance-service-1000x1000.webp';
import introImage3 from '../assets/What-Are-Plants.webp';
import introImage4 from '../assets/Boxed_Plant_Gift_-1-_plantshopme.jpg';
import introImage5 from '../assets/plant-for-corporate-gifting-500x500.webp';
import introImage6 from '../assets/Digital-images-of-different-bast-fibers-a-a1-flax-fibers-b-b1-hemp-fibers-c-c1.png';

const BlogPage = () => {
  const blogPosts = [
    {
      title: "How to choose a perfect plant?",
      author: "Abc PQR",
      date: "May 25, 2019",
      image: introImage1,
      description:
        "Plants are living beings that need proper care to stay healthy and thrive. Just like us, plants need the right environment, nutrition, and attention to grow. Whether you are a beginner or an experienced plant parent, understanding your plant's needs is the key to a beautiful indoor garden. In this article, we will guide you through the process of selecting the right plant for your space, considering factors such as light, humidity, and maintenance.",
    },
    {
      title: "Horticulture maintenance services",
      author: "Abc PQR",
      date: "May 25, 2019",
      image: introImage2,
      description:
        "Horticulture maintenance services are essential for keeping your garden beautiful and healthy. These services include a variety of tasks, such as pruning, fertilizing, pest control, and watering. By hiring a professional, you can ensure that your plants receive the right care and attention they need to flourish. In this article, we will discuss the benefits of horticulture maintenance services and how they can help you create a stunning outdoor space.",
    },
    {
      title: "Plant rental services",
      author: "Abc PQR",
      date: "May 25, 2019",
      image: introImage3,
      description:
        "Plant rental services offer a flexible and cost-effective way to add greenery to your space. Whether you are hosting an event, decorating an office, or staging a home, plant rentals provide a temporary solution without the hassle of long-term commitment. In this article, we will explore the benefits of plant rental services and how they can transform any environment with a touch of nature.",
    },
    {
      title: "Eco friendly gifting ideas",
      author: "Abc PQR",
      date: "May 25, 2019",
      image: introImage4,
      description:
        "Looking for a unique and sustainable gift idea? Eco-friendly gifts are the perfect choice for anyone who cares about the environment. From reusable coffee cups to solar-powered gadgets, there are countless options to choose from. In this article, we will share some of our favorite eco-friendly gifts and explain why they are a great way to show your love for both the recipient and the planet.",
    },
    {
      title: "Corporate gifting",
      author: "Abc PQR",
      date: "May 25, 2019",
      image: introImage5,
      description:
        "Corporate gifting is a great way to show appreciation to your clients, employees, and partners. Whether it's a holiday gift, a thank-you present, or a promotional item, a well-chosen gift can strengthen your relationships and leave a lasting impression. In this article, we will provide some tips for choosing the perfect corporate gift and share some of our favorite ideas, including personalized gifts, gift baskets, and more.",
    },
    {
      title: "Fiber Planter vs Jute Planter",
      author: "Abc PQR",
      date: "May 25, 2019",
      image: introImage6,
      description:
        "Fiber planters and jute planters are both eco-friendly alternatives to traditional plastic pots. While they are both made from natural materials, they have some key differences. In this article, we will compare fiber planters and jute planters and help you choose the right one for your needs. We will discuss their pros and cons, including durability, breathability, and aesthetic appeal.",
    },
  ];

  return (
    <div className="blog-container">
      <HeroSection
        imageSrc={introImage}
        title="Blog"
        heading="Read our latest articles"
        subtext="Stay updated with plant care tips"
        buttonText="Read More"
      />

      {/* Blog Posts Grid */}
      <section className="blog-posts-section">
        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <article className="blog-post-card" key={index}>
              <img
                src={post.image}
                alt={post.title}
                className="blog-post-image"
              />
              <div className="blog-post-content">
                <h2 className="blog-post-title">{post.title}</h2>
                <p className="blog-post-meta">
                  By {post.author} on {post.date}
                </p>
                <p className="blog-post-description">{post.description}</p>
                <a href="#" className="read-more-link">
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
