
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg niyd-navbar sticky-top">
      <div className="container">

        {/* Logo and Brand */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img
            src="./src/assets/logo.png"
            alt="NIYD Logo"
            className="niyd-logo"
          />

          <span className="brand-name">
            NIYD <span>Transport</span>
            <small>Management System</small>
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#niydNavbar"
          aria-controls="niydNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Menu */}
        <div className="collapse navbar-collapse" id="niydNavbar">

          <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-2">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/transportation">
                Transportation
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/road">
                Routes
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/notice">
                Notice
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>

          </ul>

          {/* Login Button */}
          <div className="navbar-login">
            <button
              className="niyd-login-btn"
              onClick={() => navigate("/login")}
              type="button"
            >
              Login <i className="bi bi-arrow-right"></i>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
