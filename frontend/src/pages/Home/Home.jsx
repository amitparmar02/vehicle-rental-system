import React, { useState } from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaShieldAlt,
  FaClock,
  FaTags,
  FaHeadset,
  FaStar,
  FaQuoteLeft,
  FaCarSide,
  FaMotorcycle,
  FaShuttleVan,
  FaTruckPickup,
} from "react-icons/fa";
import "./Home.css";

const categories = [
  { icon: <FaCarSide />, name: "Sedans", count: "120+ vehicles" },
  { icon: <FaShuttleVan />, name: "SUVs", count: "85+ vehicles" },
  { icon: <FaMotorcycle />, name: "Bikes", count: "60+ vehicles" },
  { icon: <FaTruckPickup />, name: "Pickup Trucks", count: "40+ vehicles" },
];

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Verified & Insured",
    text: "Every vehicle on DriveNest is inspected and fully insured before it reaches you.",
  },
  {
    icon: <FaClock />,
    title: "24/7 Availability",
    text: "Book any hour of the day. Our fleet and support team never really sleep.",
  },
  {
    icon: <FaTags />,
    title: "Transparent Pricing",
    text: "No hidden fees. The price you see at search is the price you pay at checkout.",
  },
  {
    icon: <FaHeadset />,
    title: "Dedicated Support",
    text: "Real humans on chat and phone, ready to help before, during, and after your trip.",
  },
];

const reviews = [
  {
    name: "Ananya Shah",
    role: "Frequent Renter",
    text: "Booked a car for a weekend trip in under two minutes. Pickup was smooth and the vehicle was spotless.",
    rating: 5,
  },
  {
    name: "Rohan Mehta",
    role: "Business Traveler",
    text: "The transparent pricing sold me. No surprise charges at drop-off, which is rare in this industry.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "First-time User",
    text: "Support answered my questions at midnight before an early morning pickup. Genuinely impressed.",
    rating: 4,
  },
];

const Home = () => {
  const [searchForm, setSearchForm] = useState({
    location: "",
    pickupDate: "",
    returnDate: "",
    vehicleType: "Any type",
  });

  const handleChange = (e) => {
    setSearchForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // UI only — vehicle search will be wired up once the vehicle listing
    // API is available on the backend.
  };

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="vr-hero">
        <div className="vr-hero-media">
          {/* Replace with your own asset at public/hero-car.jpg */}
          <img src="/hero-car.jpg" alt="" className="vr-hero-img" />
          <div className="vr-hero-overlay" />
        </div>

        <div className="container vr-hero-content">
          <p className="vr-hero-eyebrow fade-up">Self-drive &amp; chauffeured rentals</p>
          <h1 className="vr-hero-title fade-up">
            Rent Your <span className="vr-text-gradient">Dream Vehicle</span>
          </h1>
          <p className="vr-hero-subtitle fade-up">
            From city runabouts to weekend-worthy SUVs — find the right ride,
            reserve it in minutes, and hit the road.
          </p>
        </div>

        {/* Floating glass search card, overlapping hero + next section */}
        <div className="container">
          <form className="vr-search-card glass-surface fade-up" onSubmit={handleSearchSubmit}>
            <div className="vr-search-glow" />
            <div className="row g-3 align-items-end">
              <div className="col-lg-3 col-md-6">
                <label className="vr-search-label">
                  <FaMapMarkerAlt className="me-1" /> Pickup Location
                </label>
                <input
                  type="text"
                  name="location"
                  className="form-control vr-search-input"
                  placeholder="City or airport"
                  value={searchForm.location}
                  onChange={handleChange}
                />
              </div>
              <div className="col-lg-3 col-md-6">
                <label className="vr-search-label">
                  <FaCalendarAlt className="me-1" /> Pickup Date
                </label>
                <input
                  type="date"
                  name="pickupDate"
                  className="form-control vr-search-input"
                  value={searchForm.pickupDate}
                  onChange={handleChange}
                />
              </div>
              <div className="col-lg-3 col-md-6">
                <label className="vr-search-label">
                  <FaCalendarAlt className="me-1" /> Return Date
                </label>
                <input
                  type="date"
                  name="returnDate"
                  className="form-control vr-search-input"
                  value={searchForm.returnDate}
                  onChange={handleChange}
                />
              </div>
              <div className="col-lg-3 col-md-6">
                <button type="submit" className="btn btn-royal w-100">
                  <FaSearch className="me-2" />
                  Search Vehicles
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section id="about" className="vr-section">
        <div className="container">
          <div className="text-center mb-5">
            <p className="vr-eyebrow">Why DriveNest</p>
            <h2 className="vr-section-title">Built for people who hate friction</h2>
          </div>
          <div className="row g-4">
            {features.map((feature, idx) => (
              <div className="col-lg-3 col-md-6" key={feature.title}>
                <div className="vr-feature-card fade-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="vr-feature-icon">{feature.icon}</div>
                  <h5 className="vr-feature-title">{feature.title}</h5>
                  <p className="vr-feature-text">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ POPULAR CATEGORIES ============ */}
      <section id="categories" className="vr-section vr-section--tint">
        <div className="container">
          <div className="text-center mb-5">
            <p className="vr-eyebrow">Browse the fleet</p>
            <h2 className="vr-section-title">Popular Categories</h2>
          </div>
          <div className="row g-4">
            {categories.map((cat, idx) => (
              <div className="col-lg-3 col-md-6" key={cat.name}>
                <div className="vr-category-card fade-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="vr-category-icon">{cat.icon}</div>
                  <h5 className="vr-category-name">{cat.name}</h5>
                  <span className="vr-category-count">{cat.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CUSTOMER REVIEWS ============ */}
      <section id="reviews" className="vr-section">
        <div className="container">
          <div className="text-center mb-5">
            <p className="vr-eyebrow">Testimonials</p>
            <h2 className="vr-section-title">What renters are saying</h2>
          </div>
          <div className="row g-4">
            {reviews.map((review, idx) => (
              <div className="col-lg-4" key={review.name}>
                <div className="vr-review-card fade-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <FaQuoteLeft className="vr-review-quote" />
                  <p className="vr-review-text">{review.text}</p>
                  <div className="vr-review-rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} className={i < review.rating ? "vr-star-filled" : "vr-star-empty"} />
                    ))}
                  </div>
                  <div className="vr-review-author">
                    <span className="vr-review-name">{review.name}</span>
                    <span className="vr-review-role">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA STRIP ============ */}
      <section className="vr-cta">
        <div className="container text-center">
          <h2 className="vr-cta-title fade-up">Ready for the open road?</h2>
          <p className="vr-cta-text fade-up">
            Create your free account and unlock member pricing on every booking.
          </p>
          <a href="/register" className="btn btn-royal btn-lg fade-up">
            Get Started
          </a>
        </div>
      </section>
    </>
  );
};

export default Home;
