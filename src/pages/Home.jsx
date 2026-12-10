
import { Link } from "react-router-dom";
import {
  FaBus,
  FaUserTie,
  FaRoute,
  FaMapMarkedAlt,
  FaShieldAlt,
  FaClock,
  FaArrowRight,
  FaCheckCircle
} from "react-icons/fa";

import carImage from "../assets/car.png";

const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="container">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-7 col-md-8">
              <span className="hero-badge">
                SAFE • RELIABLE • ON TIME
              </span>

              <h1>
                Smarter Transportation
                <span> Better Management</span>
              </h1>

              <p className="hero-description">
                Efficiently manage vehicles, drivers, routes and trips
                through one reliable transportation management system.
              </p>

              <div className="hero-buttons">
                <Link to="/transportation" className="hero-primary-btn">
                  Explore Services <FaArrowRight />
                </Link>

                <Link to="/about" className="hero-secondary-btn">
                  Learn More
                </Link>
              </div>

              <div className="hero-features">
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE SECTION */}
      <section className="home-services py-5">
        <div className="container">

          <div className="home-section-heading text-center">
            <span>OUR SERVICES</span>
            <h2>Comprehensive Transportation Solutions</h2>
            <p>
              Everything you need to manage transportation
              efficiently in one place.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-lg-3 col-md-6">
              <div className="home-service-card">
                <div className="service-icon">
                  <FaBus />
                </div>
                <h4>Vehicle Management</h4>
                <p>
                  Manage vehicle information, registration,
                  maintenance and availability.
                </p>
                <Link to="/transportation">
                  Explore More <FaArrowRight />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="home-service-card">
                <div className="service-icon">
                  <FaUserTie />
                </div>
                <h4>Driver Management</h4>
                <p>
                  Manage driver profiles, licenses,
                  schedules and information.
                </p>
                <Link to="/transportation">
                  Explore More <FaArrowRight />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="home-service-card">
                <div className="service-icon">
                  <FaRoute />
                </div>
                <h4>Trip Management</h4>
                <p>
                  Organize daily trips, assign vehicles
                  and manage transportation schedules.
                </p>
                <Link to="/road">
                  Explore More <FaArrowRight />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="home-service-card">
                <div className="service-icon">
                  <FaMapMarkedAlt />
                </div>
                <h4>Route Information</h4>
                <p>
                  Explore available transportation routes
                  and destination information.
                </p>
                <Link to="/road">
                  Explore More <FaArrowRight />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="home-about py-5">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="home-about-image">
                <img src={carImage} alt="NIYD Transportation" />

                <div className="about-image-label">
                  <FaBus />
                  <div>
                    <strong>NIYD TMS</strong>
                    <small>Smart Transportation System</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="home-about-content">
                <span className="home-small-title">
                  ABOUT NIYD TMS
                </span>

                <h2>
                  Smarter Transport
                  <span> for a Better Tomorrow</span>
                </h2>

                <p>
                  NIYD Transportation Management System is designed
                  to make transportation easier, smarter and more
                  organized. It helps manage vehicles, drivers,
                  routes and training trips efficiently.
                </p>

                <div className="about-check-list">
                  <p><FaCheckCircle /> Organized Vehicle Management</p>
                  <p><FaCheckCircle /> Efficient Driver Management</p>
                  <p><FaCheckCircle /> Better Trip Scheduling</p>
                </div>

                <Link to="/about" className="home-about-btn">
                  Discover More <FaArrowRight />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-choose-us py-5">
        <div className="container">

          <div className="home-section-heading text-center">
            <span>WHY CHOOSE US</span>
            <h2>Making Transportation Easier</h2>
            <p>
              A simple and organized solution for transportation management.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="choose-card">
                <FaShieldAlt />
                <h4>Safe & Reliable</h4>
                <p>
                  Keep transportation activities organized
                  with reliable management.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="choose-card">
                <FaClock />
                <h4>Time Efficient</h4>
                <p>
                  Manage daily transportation schedules
                  and save valuable time.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="choose-card">
                <FaMapMarkedAlt />
                <h4>Organized Routes</h4>
                <p>
                  Access route information and
                  manage transportation activities easily.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="home-cta">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h2>Ready for Smarter Transportation?</h2>
              <p>
                Explore our transportation services and
                make your journey easier with NIYD TMS.
              </p>
            </div>

            <div className="col-lg-4 text-lg-end">
              <Link to="/login" className="cta-btn">
                Get Started <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default Home;
