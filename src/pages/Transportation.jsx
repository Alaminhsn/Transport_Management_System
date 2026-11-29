
import { Link } from "react-router-dom";

const Transportation = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="transport-hero">
        <div className="container">
          <div className="transport-hero-content">
            <h2>Our Transportation Services</h2>
            <p>
              Explore reliable and convenient transportation
              services for NIYD trainees and staff.
            </p>

            <a href="#available-transport" className="transport-btn">
              Explore Services
            </a>
          </div>

          <div className="transport-hero-image">
            <img
              src="/src/assets/banner.png"
              alt="NIYD Transportation Bus"
            />
          </div>
        </div>
      </section>

      {/* Available Transportation */}
      <section className="available-transport" id="available-transport">
        <div className="container">
          <div className="transport-heading">
            <h3>Available Transportation</h3>
            <p>
              Explore the transportation options available for you.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-6">
              <div className="transport-card">
                <img
                  src="/images/niyd-bus.jpg"
                  alt="NIYD Bus"
                />
                <div className="transport-card-body">
                  <h5>NIYD Bus</h5>
                  <p>
                    Comfortable transportation for NIYD trainees
                    and authorized passengers.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="transport-card">
                <img
                  src="/images/niyd-bus.jpg"
                  alt="Bus Service"
                />
                <div className="transport-card-body">
                  <h5>Bus Services</h5>
                  <p>
                    Regular transportation services for
                    scheduled routes and trips.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Transportation Facilities */}
      <section className="transport-facilities">
        <div className="container">
          <div className="transport-heading">
            <h3>Transportation Facilities</h3>
          </div>

          <div className="row g-4">

            <div className="col-6">
              <div className="facility-card">
                <h5>Pickup Points</h5>
                <p>Convenient pickup locations.</p>
              </div>
            </div>

            <div className="col-6">
              <div className="facility-card">
                <h5>Scheduled Trips</h5>
                <p>Organized trip schedules.</p>
              </div>
            </div>

            <div className="col-6">
              <div className="facility-card">
                <h5>Online Booking</h5>
                <p>Book your transport easily.</p>
              </div>
            </div>

            <div className="col-6">
              <div className="facility-card">
                <h5>Online Payment</h5>
                <p>Convenient payment system.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* How to Use Transportation */}
      <section className="how-transport">
        <div className="container">
          <h3>How to Use Transportation</h3>

          <div className="steps-list">
            <div className="transport-step">
              <span>01</span>
              <p>Login to your trainee account.</p>
            </div>

            <div className="transport-step">
              <span>02</span>
              <p>Check available transportation routes.</p>
            </div>

            <div className="transport-step">
              <span>03</span>
              <p>Select your preferred route and schedule.</p>
            </div>

            <div className="transport-step">
              <span>04</span>
              <p>Submit your transport booking request.</p>
            </div>

            <div className="transport-step">
              <span>05</span>
              <p>Check your booking approval status.</p>
            </div>
          </div>

          <Link to="/login" className="transport-login-btn">
            Login to Book Transportation
          </Link>
        </div>
      </section>

      {/* Rules and Guidelines */}
      <section className="transport-rules">
        <div className="container">
          <h3>Rules & Guidelines</h3>

          <ul>
            <li>
              Only authorized trainees and staff can use
              NIYD transportation services.
            </li>
            <li>
              Passengers must follow the assigned pickup
              points and schedules.
            </li>
            <li>
              Booking requests must be submitted in advance.
            </li>
            <li>
              Passengers should maintain discipline and
              follow transportation safety instructions.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};

export default Transportation;
