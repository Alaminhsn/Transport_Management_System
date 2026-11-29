
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBus,
  FaHome,
  FaRoute,
  FaHistory,
  FaBullhorn,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaEdit,
  FaEnvelope,
  FaPhone,
  FaIdCard,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaSave,
} from "react-icons/fa";

const Profile = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Alamin Hosen",
    traineeId: "NIYD-2026-001",
    email: "alamin@gmail.com",
    phone: "017XXXXXXXX",
    address: "Savar, Dhaka",
    route: "NIYD - Baipail",
    joiningDate: "01 January 2026",
    status: "Active",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="d-flex min-vh-100 bg-light">

      {/* SIDEBAR */}
      <aside className={`trainee-sidebar ${sidebarOpen ? "show" : ""}`}>

        <div className="p-3 border-bottom border-light border-opacity-25 d-flex align-items-center gap-2 fs-5 fw-bold">
          <FaBus /> NIYD TMS

          <button
            className="btn text-white ms-auto d-lg-none"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        <div className="text-center p-4 border-bottom border-light border-opacity-25">
          <div
            className="rounded-circle bg-warning text-white d-flex justify-content-center align-items-center mx-auto mb-2"
            style={{ width: 55, height: 55, fontSize: 22 }}
          >
            <FaUser />
          </div>

          <h6 className="mb-1">{profile.name}</h6>
          <small>Trainee</small>
        </div>

        <nav className="nav flex-column p-3 gap-2">

          <Link to="/trainee-dashboard" className="nav-link text-white">
            <FaHome className="me-2" /> Dashboard
          </Link>

          <Link to="/trainee-dashboard#my-route" className="nav-link text-white">
            <FaRoute className="me-2" /> My Route
          </Link>

          <Link to="/trainee-dashboard#trips" className="nav-link text-white">
            <FaBus className="me-2" /> My Trips
          </Link>

          <Link to="/trainee-dashboard#history" className="nav-link text-white">
            <FaHistory className="me-2" /> Trip History
          </Link>

          <Link to="/trainee-dashboard#payment" className="nav-link text-white">
            <FaCalendarAlt className="me-2" /> Payment
          </Link>

          <Link to="/trainee-dashboard#notices" className="nav-link text-white">
            <FaBullhorn className="me-2" /> Notices
          </Link>

          <Link to="/trainee-profile" className="nav-link active text-white">
            <FaUser className="me-2" /> My Profile
          </Link>

        </nav>

        <div className="mt-auto p-3 border-top border-light border-opacity-25">
          <Link to="/login" className="nav-link text-white">
            <FaSignOutAlt className="me-2" /> Logout
          </Link>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-grow-1 trainee-main">

        {/* TOPBAR */}
        <header className="bg-white shadow-sm p-3 d-flex justify-content-between align-items-center">

          <div className="d-flex align-items-center gap-3">

            <button
              className="btn btn-light d-lg-none"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <FaBars />
            </button>

            <div>
              <h5 className="mb-1">My Profile</h5>
              <small className="text-muted">
                Manage your personal information
              </small>
            </div>

          </div>

          <span className="text-primary d-none d-sm-inline">
            <FaUser className="me-2" />
            {profile.name}
          </span>

        </header>

        <div className="container-fluid p-3 p-md-4">

          {/* BREADCRUMB */}
          <div className="mb-4">
            <Link
              to="/trainee-dashboard"
              className="text-decoration-none text-primary"
            >
              Dashboard
            </Link>
            <span className="text-muted"> / My Profile</span>
          </div>

          {/* PROFILE HEADER */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">

              <div className="row align-items-center">

                <div className="col-md-2 text-center mb-3 mb-md-0">
                  <div
                    className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center mx-auto"
                    style={{ width: 105, height: 105, fontSize: 42 }}
                  >
                    <FaUser />
                  </div>
                </div>

                <div className="col-md-7 text-center text-md-start">
                  <h4 className="mb-1">{profile.name}</h4>

                  <p className="text-muted mb-2">
                    Trainee ID: {profile.traineeId}
                  </p>

                  <span className="badge bg-success">
                    {profile.status}
                  </span>

                  <span className="badge bg-warning text-dark ms-2">
                    Trainee
                  </span>
                </div>

                <div className="col-md-3 text-center text-md-end mt-3 mt-md-0">
                  <button
                    className="btn btn-primary"
                    onClick={() => setEditing(!editing)}
                  >
                    <FaEdit className="me-2" />
                    {editing ? "Cancel Edit" : "Edit Profile"}
                  </button>
                </div>

              </div>

            </div>
          </div>

          {/* PROFILE DETAILS */}
          {!editing ? (

            <div className="row g-4">

              {/* PERSONAL INFORMATION */}
              <div className="col-lg-8">

                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-4">

                    <h5 className="mb-4">Personal Information</h5>

                    <div className="row g-4">

                      <div className="col-md-6">
                        <small className="text-muted">Full Name</small>
                        <h6 className="mt-2">{profile.name}</h6>
                      </div>

                      <div className="col-md-6">
                        <small className="text-muted">Trainee ID</small>
                        <h6 className="mt-2">
                          <FaIdCard className="text-primary me-2" />
                          {profile.traineeId}
                        </h6>
                      </div>

                      <div className="col-md-6">
                        <small className="text-muted">Email Address</small>
                        <h6 className="mt-2 text-break">
                          <FaEnvelope className="text-primary me-2" />
                          {profile.email}
                        </h6>
                      </div>

                      <div className="col-md-6">
                        <small className="text-muted">Phone Number</small>
                        <h6 className="mt-2">
                          <FaPhone className="text-primary me-2" />
                          {profile.phone}
                        </h6>
                      </div>

                      <div className="col-md-6">
                        <small className="text-muted">Address</small>
                        <h6 className="mt-2">
                          <FaMapMarkerAlt className="text-primary me-2" />
                          {profile.address}
                        </h6>
                      </div>

                      <div className="col-md-6">
                        <small className="text-muted">Joining Date</small>
                        <h6 className="mt-2">
                          <FaCalendarAlt className="text-primary me-2" />
                          {profile.joiningDate}
                        </h6>
                      </div>

                    </div>

                  </div>
                </div>

              </div>

              {/* TRANSPORT INFORMATION */}
              <div className="col-lg-4">

                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-4">

                    <h5 className="mb-4">Transport Information</h5>

                    <div className="bg-light rounded p-3 mb-3">
                      <small className="text-muted">Assigned Route</small>
                      <h6 className="mt-2 mb-0">
                        <FaRoute className="text-primary me-2" />
                        {profile.route}
                      </h6>
                    </div>

                    <div className="bg-light rounded p-3 mb-3">
                      <small className="text-muted">Account Status</small>
                      <h6 className="mt-2 mb-0 text-success">
                        {profile.status}
                      </h6>
                    </div>

                    <div className="bg-light rounded p-3">
                      <small className="text-muted">Account Type</small>
                      <h6 className="mt-2 mb-0">Trainee Account</h6>
                    </div>

                  </div>
                </div>

              </div>

            </div>

          ) : (

            /* EDIT PROFILE FORM */
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">

                <h5 className="mb-4">Edit Personal Information</h5>

                <form onSubmit={handleSubmit}>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={profile.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Trainee ID</label>
                      <input
                        type="text"
                        className="form-control"
                        value={profile.traineeId}
                        disabled
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={profile.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="text"
                        name="phone"
                        className="form-control"
                        value={profile.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Address</label>
                      <input
                        type="text"
                        name="address"
                        className="form-control"
                        value={profile.address}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Assigned Route</label>
                      <input
                        type="text"
                        className="form-control"
                        value={profile.route}
                        disabled
                      />
                    </div>

                  </div>

                  <div className="mt-4 d-flex gap-2">
                    <button type="submit" className="btn btn-primary">
                      <FaSave className="me-2" />
                      Save Changes
                    </button>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>

                </form>

              </div>
            </div>

          )}

        </div>

        {/* FOOTER */}
        <footer className="bg-white text-center text-muted py-3 border-top">
          © 2026 NIYD Transport Management System. All Rights Reserved.
        </footer>

      </main>

    </div>
  );
};

export default Profile;
