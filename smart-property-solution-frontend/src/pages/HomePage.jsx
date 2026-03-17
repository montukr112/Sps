import React from "react";
import { Link } from "react-router-dom";
import Carousel from "./Carousel";

// Reuse your existing images; add more later if you like
import pg_list from "./../images/list_pg.png";
import hotel_book from "./../images/hotel_book_customer.png";
import secure_payment from "./../images/secure_payment.png";

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <Carousel />

      <div className="container text-center mt-5">
        <h1 className="display-5 fw-bold">
          Find, Rent, or Buy Real Estate—All in One Place
        </h1>
        <p className="lead mt-3">
          A unified platform for verified property listings across{" "}
          <strong>Sale</strong>, <strong>Rent</strong>, and{" "}
          <strong>PG/Hostels</strong>. Negotiate prices, pay token amounts
          securely via Razorpay, and manage everything with ease.
        </p>
        <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
          <Link
            to="/property/explore"
            className="btn btn-lg bg-color custom-bg-text"
          >
            Explore Properties
          </Link>
          <Link to="/user/login" className="btn btn-lg btn-outline-secondary">
            List Your Property
          </Link>
        </div>
      </div>

      {/* Pillars / Quick Categories */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h3 className="h4">Buy / Sell Property</h3>
                  <p className="mb-3">
                    Owners can list properties for sale. Customers can send
                    inquiries, negotiate prices, and pay token amounts to book.
                  </p>
                  <Link to="/property/explore" className="stretched-link">
                    Explore Sale
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h3 className="h4">Rent Homes, Plots & Villas</h3>
                  <p className="mb-3">
                    Discover rental homes, apartments, plots, villas and more.
                    Simple booking with transparent terms.
                  </p>
                  <Link to="/property/explore" className="stretched-link">
                    Explore Rent
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h3 className="h4">PG / Hostel Beds</h3>
                  <p className="mb-3">
                    Manage bed-wise PG listings, shared rooms, and private rooms
                    with real-time availability.
                  </p>
                  <Link to="/property/explore" className="stretched-link">
                    Explore PG
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Why Choose Our Platform</h2>
          <div className="row text-center g-4">
            <div className="col-md-4">
              <img
                src={pg_list}
                alt="Verified Listings"
                className="img-fluid mb-3"
                style={{ maxHeight: "150px" }}
              />
              <h3 className="h5">Admin-Verified Listings</h3>
              <p className="mb-0">
                Property owners register properties; only admin-approved
                listings appear on the home page for Sale, Rent, and PG.
              </p>
            </div>
            <div className="col-md-4">
              <img
                src={hotel_book}
                alt="Negotiations"
                className="img-fluid mb-3"
                style={{ maxHeight: "150px" }}
              />
              <h3 className="h5">Smart Negotiation</h3>
              <p className="mb-0">
                Customers submit sale inquiries and negotiate prices. Owners can
                accept, counter, or decline—fully tracked in the app.
              </p>
            </div>
            <div className="col-md-4">
              <img
                src={secure_payment}
                alt="Secure Razorpay Payment"
                className="img-fluid mb-3"
                style={{ maxHeight: "150px" }}
              />
              <h3 className="h5">Secure Razorpay Payments</h3>
              <p className="mb-0">
                Pay token amounts to book sale properties or confirm rent/PG
                bookings with secure payments and instant receipts.
              </p>
            </div>
          </div>

          <div className="row text-center g-4 mt-1">
            <div className="col-md-4">
              <div className="p-4 h-100 border rounded-3">
                <h3 className="h5">Owner & Customer Dashboards</h3>
                <p className="mb-0">
                  Track listings, inquiries, negotiations, payments, and
                  bookings from clean dashboards.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 h-100 border rounded-3">
                <h3 className="h5">Flexible Inventory</h3>
                <p className="mb-0">
                  Manage independent houses, apartments, plots, villas, PG beds,
                  and more—everything in one system.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 h-100 border rounded-3">
                <h3 className="h5">Seamless Workflow</h3>
                <p className="mb-0">
                  From listing to admin approval to live on home page—our flow
                  keeps your data clean and compliant.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5">How It Works</h2>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h3 className="h5 mb-4">For Property Owners</h3>
                  <ol className="list-group list-group-numbered">
                    <li className="list-group-item">
                      Register & verify your account.
                    </li>
                    <li className="list-group-item">
                      Add property details (Sale, Rent, or PG/Bed).
                    </li>
                    <li className="list-group-item">
                      Await admin approval for listing visibility.
                    </li>
                    <li className="list-group-item">
                      Receive inquiries, negotiate, and accept offers.
                    </li>
                    <li className="list-group-item">
                      Confirm bookings; receive token amounts securely.
                    </li>
                  </ol>
                  <div className="mt-3">
                    <Link
                      to="/user/owner/register"
                      className="btn btn-sm bg-color custom-bg-text"
                    >
                      Owner Sign Up
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h3 className="h5 mb-4">For Customers</h3>
                  <ol className="list-group list-group-numbered">
                    <li className="list-group-item">
                      Browse verified properties on the home page.
                    </li>
                    <li className="list-group-item">
                      Send sale inquiries or book rentals/PG beds.
                    </li>
                    <li className="list-group-item">
                      Negotiate price for sale properties in-app.
                    </li>
                    <li className="list-group-item">
                      If accepted, pay token amount via Razorpay.
                    </li>
                    <li className="list-group-item">
                      Get confirmation and manage your bookings.
                    </li>
                  </ol>
                  <div className="mt-3">
                    <Link
                      to="/user/guest/register"
                      className="btn btn-sm btn-outline-secondary"
                    >
                      Customer Sign Up
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="d-flex flex-wrap gap-3 justify-content-center mt-5">
            <Link
              to="/property/explore"
              className="btn btn-lg btn-outline-secondary"
            >
              Browse All
            </Link>
            <Link
              to="/property/list"
              className="btn btn-lg bg-color custom-bg-text"
            >
              List Property
            </Link>
          </div>
        </div>
      </section>

      {/* Stats / Trust Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-6 col-md-3">
              <h3 className="display-6 mb-0">10k+</h3>
              <small>Verified Listings</small>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="display-6 mb-0">6k+</h3>
              <small>Successful Negotiations</small>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="display-6 mb-0">4.9★</h3>
              <small>Customer Satisfaction</small>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="display-6 mb-0">100%</h3>
              <small>Secure Payments</small>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section py-5">
        <div className="container">
          <h2 className="text-center mb-5">What Our Users Say</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card p-3 h-100 shadow-sm">
                <p className="mb-3">
                  “Sold my flat with transparent negotiations and instant token
                  receipt through Razorpay. Super smooth!”
                </p>
                <p className="text-end mb-0">
                  <strong>- Property Owner</strong>
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-3 h-100 shadow-sm">
                <p className="mb-3">
                  “I loved the admin-verified listings. Found a villa for rent
                  and booked it in minutes.”
                </p>
                <p className="text-end mb-0">
                  <strong>- Renter</strong>
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-3 h-100 shadow-sm">
                <p className="mb-3">
                  “Bed-wise PG management is a lifesaver. Accurate availability
                  and quick payments.”
                </p>
                <p className="text-end mb-0">
                  <strong>- PG Customer</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="cta-section text-white text-center py-5"
        style={{
          backgroundImage: "url('/path-to-cta-background.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container text-color">
          <h2 className="mb-3">
            Ready to List or Discover Your Next Property?
          </h2>
          <p className="lead">
            Join thousands who buy, rent, and manage PGs with verified listings
            and secure payments.
          </p>
          <div className="d-flex flex-wrap gap-3 justify-content-center mt-3">
            <Link
              to="/user/login"
              className="btn btn-lg bg-color custom-bg-text"
            >
              List Your Property
            </Link>
            <Link
              to="/property/explore"
              className="btn btn-lg btn-outline-light"
            >
              Explore Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Footer mini */}
      <footer className="py-4">
        <div className="container d-flex flex-wrap justify-content-between align-items-center">
          <small className="text-muted">
            © {new Date().getFullYear()} Real Estate Management System
          </small>
          <div className="d-flex gap-3">
            <Link to="/privacy" className="text-muted">
              Privacy
            </Link>
            <Link to="/terms" className="text-muted">
              Terms
            </Link>
            <Link to="/contact" className="text-muted">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
