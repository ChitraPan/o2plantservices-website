import React from "react";
// Import Routes and Route from react-router-dom
import { Routes, Route } from "react-router-dom";
import useScrollToTop from "./useScrollToTop"; // Import the custom hook
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/Home";
import AboutPage from "./pages/About";
import ServicesPage from "./pages/Services";
import GalleryPage from "./pages/Gallery";
import BlogPage from "./pages/Blog";
import ContactPage from "./pages/Contact";
import "./App.css";

function App() {
  // Use the custom hook to reset scroll position on route change
  useScrollToTop();

  return (
    // We removed the <BrowserRouter> from here as it's in index.js
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
