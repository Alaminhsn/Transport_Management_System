
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaEnvelope,
  FaPhone,
  FaEdit,
  FaBus,
  FaHome,
  FaRoute,
  FaBullhorn,
} from "react-icons/fa";

const TDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editing, setEditing] = useState(false);

  const [trainee, setTrainee] = useState({
    name: "Alamin Hosen",
    traineeId: "NIYD-2026-001",
    email: "alamin@gmail.com",
    phone: "017XXXXXXXX",
    route: "NIYD - Baipail",
  });

  const [formData, setFormData] = useState({ ...trainee });

  const trips = [
    {
      id: 1,
      date: "29 Nov 2026",
      route: "NIYD - Baipail",
      time: "08:00 AM",
      status: "Completed",
    },
    {
      id: 2,
      date: "28 Nov 2026",
      route: "NIYD - Dhamrai",
      time: "09:00 AM",
      status: "Completed",
    },
  ];

  const notices = [
    "Tomorrow's transport service will start at 8:00 AM.",
    "Please complete your monthly transport payment.",
  ];

  const menuItems = [
    { icon: FaHome, label: "Dashboard", href: "#dashboard" },
   
   
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setTrainee({ ...formData });
    setEditing(false);
  };

  const handleEdit = () => {
    setFormData({ ...trainee });
    setEditing(true);
  };

  return (
    <div className="d-flex min-vh-100 bg-light">

      {/* SIDEBAR */}
      <aside className={`trainee-sidebar ${sidebarOpen ? "show" : ""}`}>

        <div className="p-3 border-bottom border-light border-opacity-25 d-flex align-items-center gap-2 fs-5 fw-bold">
          <FaBus />
          NIYD TMS

          <button
            className="btn text-white ms-auto d-lg-none"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        <div className="text-center p-4 border-bottom border-light border-opacity-25">
          <div
            className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center mx-auto mb-2"
            style={{ width: 55, height: 55, fontSize: 22 }}
          >
            <FaUser />
          </div>

          <h6 className="mb-1">{trainee.name}</h6>
          <small>Trainee</small>
        </div>

        <nav className="nav flex-column p-3 gap-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`nav-link text-white rounded d-flex align-items-center gap-3 ${
                  index === 0 ? "active" : ""
                }`}
              >
                <Icon />
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className=" p-3 border-top border-light border-opacity-25">
          <Link
            to="/login"
            className="nav-link text-white d-flex align-items-center gap-3"
          >
            <FaSignOutAlt />
            Logout
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-grow-1 trainee-main">

        {/* TOPBAR */}
        <header className="bg-white shadow-sm p-3 d-flex align-items-center justify-content-between">

          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-light d-lg-none"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <FaBars />
            </button>

            <div>
              <h5 className="mb-1">Trainee Dashboard</h5>
              <small className="text-muted">Welcome to NIYD TMS</small>
            </div>
          </div>

          <div className="text-primary d-flex align-items-center gap-2">
            <FaUser />
            <span className="d-none d-sm-inline">{trainee.name}</span>
          </div>
        </header>

        <div className="container-fluid p-3 p-md-4">

          {/* WELCOME */}
          <section
            id="dashboard"
            className="p-4 rounded text-white mb-4"
            style={{
              background: "linear-gradient(120deg, #1765C0, #3987DC)",
            }}
          >
            <h3>Hello, {trainee.name}!</h3>
            <p className="mb-2">
              Manage your transportation information from here.
            </p>
            <small>Trainee ID: {trainee.traineeId}</small>
          </section>

          {/* STATISTICS */}
          <div className="row g-3 mb-4">

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex align-items-center gap-3">
                  <div className="bg-primary bg-opacity-10 text-primary rounded p-3 fs-4">
                    <FaBus />
                  </div>
                  <div>
                    <p className="text-muted mb-1">Total Trips</p>
                    <h3 className="mb-0">24</h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex align-items-center gap-3">
                  <div className="bg-warning bg-opacity-25 text-warning rounded p-3 fs-4">
                    <FaRoute />
                  </div>
                  <div>
                    <p className="text-muted mb-1">Upcoming Trips</p>
                    <h3 className="mb-0">02</h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex align-items-center gap-3">
                  <div className="bg-success bg-opacity-10 text-success rounded p-3 fs-4">
                    <FaMoneyBillWave />
                  </div>
                  <div>
                    <p className="text-muted mb-1">Payment Status</p>
                    <h5 className="text-success mb-0">Paid</h5>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* PROFILE */}
          <section id="profile" className="card border-0 shadow-sm mb-4">
            <div className="card-body p-3 p-md-4">

              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0">My Profile</h5>

                {!editing && (
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={handleEdit}
                  >
                    <FaEdit className="me-1" />
                    Edit Profile
                  </button>
                )}
              </div>

              {editing ? (
                <form onSubmit={handleSave}>
                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={formData.email}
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
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Trainee ID</label>
                      <input
                        type="text"
                        className="form-control"
                        value={trainee.traineeId}
                        disabled
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Assigned Route</label>
                      <input
                        type="text"
                        className="form-control"
                        value={trainee.route}
                        disabled
                      />
                    </div>

                  </div>

                  <div className="mt-4 d-flex gap-2">
                    <button type="submit" className="btn btn-primary">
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
              ) : (
                <div className="row align-items-center g-4">

                  <div className="col-md-3 text-center">
                    <div
                      className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center mx-auto"
                      style={{ width: 100, height: 100, fontSize: 40 }}
                    >
                      <FaUser />
                    </div>

                    <h5 className="mt-3 mb-1">{trainee.name}</h5>
                    <span className="badge text-bg-warning">Trainee</span>
                  </div>

                  <div className="col-md-9">
                    <div className="row g-3">

                      <div className="col-md-6">
                        <div className="bg-light rounded p-3 h-100">
                          <small className="text-muted">Trainee ID</small>
                          <h6 className="mt-2 mb-0">{trainee.traineeId}</h6>
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="bg-light rounded p-3 h-100">
                          <small className="text-muted">Email Address</small>
                          <h6 className="mt-2 mb-0 text-break">
                            <FaEnvelope className="text-primary me-2" />
                            {trainee.email}
                          </h6>
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="bg-light rounded p-3 h-100">
                          <small className="text-muted">Phone Number</small>
                          <h6 className="mt-2 mb-0">
                            <FaPhone className="text-primary me-2" />
                            {trainee.phone}
                          </h6>
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="bg-light rounded p-3 h-100">
                          <small className="text-muted">Assigned Route</small>
                          <h6 className="mt-2 mb-0">
                            <FaMapMarkerAlt className="text-primary me-2" />
                            {trainee.route}
                          </h6>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* MY ROUTE */}
          <section id="my-route" className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h5 className="mb-3">My Assigned Route</h5>

              <div className="d-flex align-items-center gap-3">
                <FaMapMarkerAlt className="text-warning fs-3" />

                <div>
                  <h6 className="mb-1">{trainee.route}</h6>
                  <small className="text-muted">
                    Assigned transportation route
                  </small>
                </div>

                <span className="badge bg-success ms-auto">Active</span>
              </div>
            </div>
          </section>

          {/* UPCOMING TRIP */}
          <section id="trips" className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h5 className="mb-3">Upcoming Trip</h5>

              <div className="bg-light rounded p-3 d-flex justify-content-between align-items-center gap-3">
                <div>
                  <h6>{trainee.route}</h6>

                  <p className="mb-2 text-muted">
                    <FaCalendarAlt className="me-2" />
                    30 Nov 2026
                  </p>

                  <p className="mb-0 text-muted">
                    <FaBus className="me-2" />
                    Departure: 08:00 AM
                  </p>
                </div>

                <span className="badge bg-primary">Scheduled</span>
              </div>
            </div>
          </section>

          {/* TRIP HISTORY */}
          <section id="history" className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h5 className="mb-3">Recent Trip History</h5>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Date</th>
                      <th>Route</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {trips.map((trip) => (
                      <tr key={trip.id}>
                        <td>{trip.date}</td>
                        <td>{trip.route}</td>
                        <td>{trip.time}</td>
                        <td>
                          <span className="badge bg-success">
                            {trip.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* PAYMENT */}
          <section id="payment" className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h5 className="mb-3">Payment Information</h5>

              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="text-muted">
                    Current Month Payment
                  </small>
                  <h6 className="mt-2 mb-0">November 2026</h6>
                </div>

                <span className="badge bg-success">Paid</span>
              </div>
            </div>
          </section>

          {/* NOTICES */}
          <section id="notices" className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h5 className="mb-3">
                <FaBullhorn className="text-warning me-2" />
                Latest Notices
              </h5>

              {notices.map((notice, index) => (
                <div key={index} className="alert alert-warning py-2 mb-2">
                  <FaBullhorn className="me-2" />
                  {notice}
                </div>
              ))}
            </div>
          </section>

        </div>

       
      </main>
    </div>
  );
};

export default TDashboard;
