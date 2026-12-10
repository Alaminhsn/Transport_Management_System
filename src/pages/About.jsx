import "./about.css";
import bannerImage from "../assets/banner.png";
const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <span className="about-label">WHO WE ARE</span>
            <h1>About NIYD TMS</h1>
            <p>
              Making transportation easier, smarter and
              more organized through digital solutions.
            </p>
            <div className="hero-line"></div>
          </div>
        </div>
      </section>

      {/* About Our System */}
      <section className="about-system">
        <div className="container">

          <div className="section-heading">
            <span>GET TO KNOW US</span>
            <h2>About Our System</h2>
            <div className="heading-line"></div>
          </div>

          <div className="row align-items-center g-5 about-content">

            <div className="col-md-6">
              <div className="about-image-wrapper">
                <img src={bannerImage}
                  alt="NIYD Transportation Bus"
                  className="about-bus-img"/>
                
              </div>
            </div>

            <div className="col-md-6">
              <div className="about-text">
                <span className="about-label">OUR PLATFORM</span>

                <h3>
                  NIYD Transportation
                  <span> Management System</span>
                </h3>

                <p>
                  A digital platform for managing transportation
                  services, routes, schedules and passenger bookings.
                  Our system makes transportation operations more
                  organized and accessible.
                </p>

                <div className="about-features">
                  <div>
                    <span className="feature-number">01</span>
                    <span>Organized Transportation</span>
                  </div>

                  <div>
                    <span className="feature-number">02</span>
                    <span>Easy Route Management</span>
                  </div>

                  <div>
                    <span className="feature-number">03</span>
                    <span>Efficient Trip Scheduling</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">

          <div className="section-heading">
            <span>OUR PURPOSE</span>
            <h2>Our Mission & Vision</h2>
            <div className="heading-line"></div>
            <p>
              Our commitment to better transportation management.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-6">
              <div className="mission-card">
                <div className="card-top">
                  <div className="mission-icon">01</div>
                  <span>OUR MISSION</span>
                </div>

                <h4>Our Mission</h4>

                <p>
                  To make transportation management
                  organized, accessible and efficient.
                </p>

                <div className="card-bottom-line"></div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="mission-card vision-card">
                <div className="card-top">
                  <div className="mission-icon">02</div>
                  <span>OUR VISION</span>
                </div>

                <h4>Our Vision</h4>

                <p>
                  To build a smarter and more reliable
                  transportation experience.
                </p>

                <div className="card-bottom-line"></div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default About;
