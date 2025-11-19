import React, { useState, useEffect } from "react";
import "./Hero.css";
import Photo1 from "../../assets/Kyocera-Ecosys-M3560idn-1 (2).png";
import Photo2 from "../../assets/canon.png";
import Photo3 from "../../assets/ricoh.png";

const slides = [
  {
    id: 1,
    title: "High-Performance Printers & Toners",
    subtitle: "Delivering Excellence in Every Print – Shop Genuine Brands from Kerith Office Technologies.",
    image: Photo1,
    buttonText: "Shop Printers",
    link: "/category/printers",
  },
  {
    id: 2,
    title: "Office Equipment & Solutions",
    subtitle: "Empower Your Workspace with Reliable Office Technology.",
    image: Photo2,
    buttonText: "Explore Equipment",
    link: "/category/office-equipment",
  },
  {
    id: 3,
    title: "Printer Accessories & Toner Deals",
    subtitle: "Affordable and Original Supplies You Can Trust.",
    image: Photo3,
    buttonText: "Discover Accessories",
    link: "/category/accessories",
  },
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const goToPrev = () =>
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <header className="hero-wrapper" aria-label="Kerith Office Technologies Hero Section">
      {/* Slider Section */}
      <div className="hero-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide ${index === currentIndex ? "active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slide.title}`}
          >
            <div className="hero-content">
              <div className="hero-text">
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>
                <a href={slide.link} className="shop-btn" aria-label={`Go to ${slide.title}`}>
                  {slide.buttonText}
                </a>
              </div>
              <div className="hero-image">
                <img
                  src={slide.image}
                  alt={`${slide.title} - ${slide.subtitle}`}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button className="nav-arrow left" onClick={goToPrev} aria-label="Previous slide">
          ❮
        </button>
        <button className="nav-arrow right" onClick={goToNext} aria-label="Next slide">
          ❯
        </button>

        {/* Slide Dots */}
        <div className="slide-dots" role="tablist">
          {slides.map((_, idx) => (
            <button
              key={idx}
              className={`dot ${idx === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            ></button>
          ))}
        </div>
      </div>

      {/* Info Panel */}
      <aside className="hero-info-panel" aria-label="Kerith Office Technologies Highlights">
        <div className="info-box">
          <div className="icon-circle" aria-hidden="true">💬</div>
          <div>
            <h4>24/7 Support</h4>
            <p>Reliable Customer Assistance Anytime</p>
          </div>
        </div>
        <div className="info-box">
          <div className="icon-circle" aria-hidden="true">🏅</div>
          <div>
            <h4>Warranty Provided</h4>
            <p>Available for New & Refurbished Devices</p>
          </div>
        </div>
        <div className="info-box">
          <div className="icon-circle" aria-hidden="true">🚚</div>
          <div>
            <h4>Countrywide Delivery</h4>
            <p>Fast Dispatch & Trusted Logistics</p>
          </div>
        </div>
      </aside>
    </header>
  );
};

export default HeroSection;
