
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row footer-content">

          {/* Column 1 */}
          <div className="col-3 footer-about">
            <h4>NIYD</h4>
            <p>
              National Institute of Youth Development.
              A smart transportation management system
              for efficient and reliable transport services.
            </p>
          </div>

          {/* Column 2 */}
          <div className="col-3">
            <h5>Our Services</h5>
            <ul>
              <li>Vehicle Management</li>
              <li>Driver Management</li>
              <li>Trip Scheduling</li>
              <li>Route Information</li>
              <li>Transport Booking</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-3">
            <h5>Quick Links</h5>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/transportation">Transportation</Link></li>
              <li><Link to="/routes">Routes</Link></li>
              <li><Link to="/notice">Notices</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="col-3">
            <h5>Contact Us</h5>
            <ul className="contact-info">
              <li>Dhaka, Bangladesh</li>
              <li>Phone: +880 1XXXXXXXXX</li>
              <li>Email: info@niyd.gov.bd</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 NIYD Transportation Management System.
            All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
