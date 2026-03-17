// Save as Carousel.jsx
import React from "react";
import { Link } from "react-router-dom";

// Your local images
import verified_property from "./../images/verified-property.jpg"; // For Sale
import property_rental from "./../images/property-rental.jpg"; // For Rent
import private_rooms_bookings from "./../images/private-rooms-to-bed.jpg"; // For PG/Hostel
import secure_payment from "./../images/secure-payments.jpg"; // For Payments

const slides = [
  {
    id: 1,
    img: verified_property,
    eyebrow: "BUY & SELL",
    title: "Verified Properties, Transparent Negotiation",
    subtitle:
      "Send sale inquiries, negotiate in-app, and secure your booking with token payment.",
    primaryTo: "/property/explore",
    primaryText: "Explore Sale",
    secondaryTo: "/user/login",
    secondaryText: "List Your Property",
  },
  {
    id: 2,
    img: property_rental,
    eyebrow: "RENT HOMES, PLOTS & VILLAS",
    title: "Find Your Perfect Rental—Fast",
    subtitle:
      "Apartments, plots, and villas with clear terms and easy booking.",
    primaryTo: "/property/explore",
    primaryText: "Explore Rent",
    secondaryTo: "/property/explore",
    secondaryText: "Browse All",
  },
  {
    id: 3,
    img: private_rooms_bookings,
    eyebrow: "PG / HOSTELS",
    title: "Private Rooms to Shared Beds—All Managed",
    subtitle:
      "Bed-wise availability, clean listings, and instant confirmations.",
    primaryTo: "/property/explore",
    primaryText: "Explore PG",
    secondaryTo: "/user/guest/register",
    secondaryText: "Join as Customer",
  },
  {
    id: 4,
    img: secure_payment,
    eyebrow: "SECURE PAYMENTS",
    title: "Razorpay-Backed Token & Booking Payments",
    subtitle: "Secure, trackable transactions and instant receipts.",
    primaryTo: "/property/explore",
    primaryText: "Start Exploring",
    secondaryTo: "/user/owner/register",
    secondaryText: "Join as Owner",
  },
];

const Carousel = () => {
  return (
    <div id="remsHero" className="carousel slide" data-bs-ride="carousel">
      {/* Indicators */}
      <div className="carousel-indicators">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            data-bs-target="#remsHero"
            data-bs-slide-to={idx}
            className={idx === 0 ? "active" : ""}
            aria-current={idx === 0 ? "true" : undefined}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Slides */}
      <div className="carousel-inner">
        {slides.map((s, idx) => (
          <div
            key={s.id}
            className={`carousel-item ${idx === 0 ? "active" : ""}`}
          >
            <div
              className="hero-slide"
              style={{
                backgroundImage: `url(${s.img})`,
              }}
            >
              {/* Overlay */}
              <div className="hero-overlay" />
              <div className="container h-100">
                <div className="row h-100 align-items-center">
                  <div className="col-12 col-lg-8 hero-content">
                    <div className="eyebrow mb-2">{s.eyebrow}</div>
                    <h2 className="display-5 fw-bold mb-3">{s.title}</h2>
                    <p className="lead mb-4" style={{ maxWidth: 760 }}>
                      {s.subtitle}
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                      <Link
                        to={s.primaryTo}
                        className="btn btn-lg bg-color custom-bg-text"
                      >
                        {s.primaryText}
                      </Link>
                      <Link
                        to={s.secondaryTo}
                        className="btn btn-lg btn-outline-light"
                      >
                        {s.secondaryText}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional bottom fade */}
              <div
                className="position-absolute start-0 end-0 bottom-0"
                style={{
                  height: "120px",
                  background:
                    "linear-gradient(180deg, rgba(7,20,63,0) 0%, rgba(7,20,63,.25) 60%, rgba(7,20,63,.45) 100%)",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#remsHero"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#remsHero"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Carousel;
