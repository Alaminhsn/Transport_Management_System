
import { useState } from "react";
import { Link } from "react-router-dom";

const Schedules = () => {
  const [search, setSearch] = useState("");
  const [filterRoute, setFilterRoute] = useState("All");

  const schedules = [
    {
      id: 1,
      bus: "NIYD Bus 01",
      route: "NIYD to Baipail",
      departure: "08:00 AM",
      arrival: "09:00 AM",
      driver: "Abdul Karim",
      seats: 25,
      days: "Sunday - Thursday",
      status: "Active",
    },
    {
      id: 2,
      bus: "NIYD Bus 02",
      route: "NIYD to Dhamrai",
      departure: "08:30 AM",
      arrival: "09:30 AM",
      driver: "Mohammad Hasan",
      seats: 20,
      days: "Sunday - Thursday",
      status: "Active",
    },
    {
      id: 3,
      bus: "NIYD Bus 03",
      route: "NIYD to Hemayetpur",
      departure: "09:00 AM",
      arrival: "10:00 AM",
      driver: "Rafiqul Islam",
      seats: 15,
      days: "Sunday - Thursday",
      status: "Inactive",
    },
    {
      id: 4,
      bus: "NIYD Bus 04",
      route: "NIYD to Baipail",
      departure: "04:00 PM",
      arrival: "05:00 PM",
      driver: "Sabbir Ahmed",
      seats: 25,
      days: "Sunday - Thursday",
      status: "Active",
    },
  ];

  const filteredSchedules = schedules.filter((item) => {
    const matchSearch =
      `${item.bus} ${item.driver} ${item.route}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchRoute =
      filterRoute === "All" || item.route === filterRoute;

    return matchSearch && matchRoute;
  });

  const activeSchedules = schedules.filter(
    (item) => item.status === "Active"
  ).length;

  return (
    <div className="container-fluid bg-light min-vh-100 p-0">
      <div className="row g-0">

        {/* Sidebar */}
        <aside className="col-lg-2 bg-dark text-white min-vh-100">
          <div className="p-3 border-bottom border-secondary">
            <h5 className="fw-bold mb-0">NIYD TMS</h5>
            <small className="text-secondary">Admin Panel</small>
          </div>

          <div className="p-3">
            <p className="text-secondary small fw-bold">
              MAIN MENU
            </p>

            <Link to="/admin/dashboard"
              className="d-block text-white-50 text-decoration-none p-2 mb-1">
              <i className="bi bi-grid me-2"></i> Dashboard
            </Link>

            <Link to="/admin/trainees"
              className="d-block text-white-50 text-decoration-none p-2 mb-1">
              <i className="bi bi-people me-2"></i> Trainees
            </Link>

            <Link to="/admin/drivers"
              className="d-block text-white-50 text-decoration-none p-2 mb-1">
              <i className="bi bi-person-badge me-2"></i> Drivers
            </Link>

            {[
              ["bi-bus-front", "Buses", "/admin/buses"],
              ["bi-signpost-2", "Routes", "/admin/roads"],
              ["bi-calendar3", "Schedules", "/admin/schedules"],
              ["bi-truck", "Trips", "/admin/trips"],
              ["bi-credit-card", "Payments", "/admin/payments"],
              ["bi-megaphone", "Notices", "/admin/notices"],
              ["bi-gear", "Settings", "/admin/settings"],
            ].map(([icon, title, link]) => (
              <Link
                key={title}
                to={link}
                className={`d-block text-decoration-none p-2 mb-1 rounded ${
                  title === "Schedules"
                    ? "bg-primary text-white"
                    : "text-white-50"
                }`}
              >
                <i className={`bi ${icon} me-2`}></i>
                {title}
              </Link>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="col-lg-10">

          {/* Top Navbar */}
          <nav className="navbar bg-white border-bottom px-3 px-md-4 py-3">
            <div className="container-fluid">
              <h5 className="fw-bold mb-0">Schedule Management</h5>

              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-bell fs-5 me-2"></i>
                <span
                  className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: 38, height: 38 }}
                >
                  A
                </span>
                <span className="fw-semibold d-none d-md-inline">
                  Admin
                </span>
              </div>
            </div>
          </nav>

          {/* Page Content */}
          <div className="container-fluid p-3 p-md-4">

            {/* Heading */}
            <div className="mb-4">
              <h4 className="fw-bold mb-1">Manage Schedules</h4>
              <p className="text-muted mb-0">
                Manage bus departure, arrival time and transportation schedules.
              </p>
            </div>

            {/* Statistics */}
            <div className="row g-3 mb-4">

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Total Schedules</p>
                    <h3 className="fw-bold mb-0">
                      {schedules.length}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Active Schedules</p>
                    <h3 className="fw-bold text-success mb-0">
                      {activeSchedules}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Available Routes</p>
                    <h3 className="fw-bold text-primary mb-0">3</h3>
                  </div>
                </div>
              </div>

            </div>

            {/* Schedule Table */}
            <div className="card border-0 shadow-sm">

              <div className="card-header bg-white border-0 p-3">
                <div className="row g-3 align-items-center">

                  <div className="col-md-5">
                    <h6 className="fw-bold mb-0">
                      All Transportation Schedules
                    </h6>
                  </div>

                  <div className="col-md-7">
                    <div className="row g-2">

                      <div className="col-md-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search bus or driver..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                        />
                      </div>

                      <div className="col-md-6">
                        <select
                          className="form-select"
                          value={filterRoute}
                          onChange={(e) => setFilterRoute(e.target.value)}
                        >
                          <option value="All">All Routes</option>
                          <option value="NIYD to Baipail">NIYD to Baipail</option>
                          <option value="NIYD to Dhamrai">NIYD to Dhamrai</option>
                          <option value="NIYD to Hemayetpur">NIYD to Hemayetpur</option>
                        </select>
                      </div>

                    </div>
                  </div>
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">

                  <thead className="table-light">
                    <tr>
                      <th className="ps-3">Bus</th>
                      <th>Route</th>
                      <th>Departure</th>
                      <th>Arrival</th>
                      <th>Driver</th>
                      <th>Seats</th>
                      <th>Days</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredSchedules.length > 0 ? (
                      filteredSchedules.map((item) => (
                        <tr key={item.id}>
                          <td className="ps-3 fw-semibold">
                            {item.bus}
                          </td>
                          <td>{item.route}</td>
                          <td>{item.departure}</td>
                          <td>{item.arrival}</td>
                          <td>{item.driver}</td>
                          <td>{item.seats}</td>
                          <td>{item.days}</td>
                          <td>
                            <span className={`badge ${
                              item.status === "Active"
                                ? "bg-success-subtle text-success"
                                : "bg-danger-subtle text-danger"
                            }`}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center py-4">
                          No schedules found.
                        </td>
                      </tr>
                    )}
                  </tbody>

                </table>
              </div>

              <div className="card-footer bg-white text-muted small">
                Showing {filteredSchedules.length} of {schedules.length} schedules
              </div>

            </div>

            {/* Footer */}
            <div className="text-center text-muted small py-4">
              © 2026 NIYD Transport Management System. All rights reserved.
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Schedules;
