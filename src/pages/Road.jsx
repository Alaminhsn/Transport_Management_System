
import { Link } from "react-router-dom";

const routeData = [
  {
    id: "01",
    title: "NIYD to Baipail",
    destination: "Baipail",
    code: "NIYD-R01",
    description:
      "Transportation service connecting NIYD with Baipail.",
  },
  {
    id: "02",
    title: "NIYD to Dhamrai",
    destination: "Dhamrai",
    code: "NIYD-R02",
    description:
      "Transportation service connecting NIYD with Dhamrai.",
  },
  {
    id: "03",
    title: "NIYD to Hemayetpur",
    destination: "Hemayetpur",
    code: "NIYD-R03",
    description:
      "Transportation service connecting NIYD with Hemayetpur.",
  },
];

const Road = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="routes-hero">
        <div className="container">
          <div className="routes-hero-content">
            <span className="hero-subtitle">
              NIYD TRANSPORTATION MANAGEMENT
            </span>

            <h1>Our Transportation Routes</h1>

            <p>
              Explore our available transportation routes
              and find your preferred destination.
            </p>

            <div className="hero-route-info">
              <span>03 Available Routes</span>
              <span className="hero-divider"></span>
              <span>Reliable Transportation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Routes Section */}
      <section className="routes-section">
        <div className="container">

          <div className="routes-section-heading">
            <div>
              <span className="section-subtitle">
                FIND YOUR DESTINATION
              </span>
              <h2>Available Routes</h2>
              <p>
                Select a transportation route to view its
                starting point and destination.
              </p>
            </div>

            <div className="route-count">
              <strong>03</strong>
              <span>Routes Available</span>
            </div>
          </div>

          <div className="row g-4">
            {routeData.map((route) => (
              <div className="col-lg-4 col-md-6" key={route.id}>

                <div className="professional-route-card">

                  {/* Card Header */}
                  <div className="route-card-top">
                    <span className="route-code">
                      ROUTE {route.id}
                    </span>

                    <span className="route-status">
                      <span className="status-dot"></span>
                      Route
                    </span>
                  </div>

                  {/* Route Title */}
                  <div className="route-card-title">
                    <h4>{route.title}</h4>
                    <p>{route.description}</p>
                  </div>

                  {/* Route Timeline */}
                  <div className="route-timeline">

                    <div className="timeline-item">
                      <span className="timeline-start"></span>

                      <div>
                        <small>STARTING POINT</small>
                        <h5>NIYD</h5>
                      </div>
                    </div>

                    <div className="timeline-connector"></div>

                    <div className="timeline-item">
                      <span className="timeline-end"></span>

                      <div>
                        <small>DESTINATION</small>
                        <h5>{route.destination}</h5>
                      </div>
                    </div>

                  </div>

                  {/* Route Footer */}
                  <div className="route-card-footer">
                    <span>{route.code}</span>

                    <Link to="/login" className="route-select-btn">
                      Select Route
                      <span>→</span>
                    </Link>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Booking Information */}
      <section className="route-booking-section">
        <div className="container">
          <div className="route-booking-content">

            <div>
              <span>TRANSPORTATION BOOKING</span>
              <h3>Ready to Book Your Journey?</h3>
              <p>
                Login to your trainee account to select your
                preferred route and submit a booking request.
              </p>
            </div>

            <Link to="/login" className="booking-login-btn">
              Login to Continue
              <span>→</span>
            </Link>

          </div>
        </div>
      </section>
    </>
  );
};

export default Road;
