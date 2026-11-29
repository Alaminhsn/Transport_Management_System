
import { useState } from "react";
import { Link } from "react-router-dom";

const Trips = () => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [trips] = useState([
    {
      id: 1,
      tripId: "TRP-2026-001",
      bus: "NIYD Bus 01",
      driver: "Abdul Karim",
      route: "NIYD to Baipail",
      date: "2026-11-29",
      departure: "08:00 AM",
      arrival: "09:00 AM",
      status: "Completed",
    },
    {
      id: 2,
      tripId: "TRP-2026-002",
      bus: "NIYD Bus 02",
      driver: "Mohammad Hasan",
      route: "NIYD to Dhamrai",
      date: "2026-11-29",
      departure: "09:00 AM",
      arrival: "10:00 AM",
      status: "Ongoing",
    },
    {
      id: 3,
      tripId: "TRP-2026-003",
      bus: "NIYD Bus 03",
      driver: "Rafiqul Islam",
      route: "NIYD to Hemayetpur",
      date: "2026-11-29",
      departure: "10:00 AM",
      arrival: "11:00 AM",
      status: "Upcoming",
    },
    {
      id: 4,
      tripId: "TRP-2026-004",
      bus: "NIYD Bus 04",
      driver: "Sabbir Ahmed",
      route: "NIYD to Baipail",
      date: "2026-11-30",
      departure: "08:30 AM",
      arrival: "09:30 AM",
      status: "Upcoming",
    },
    {
      id: 5,
      tripId: "TRP-2026-005",
      bus: "NIYD Bus 01",
      driver: "Abdul Karim",
      route: "NIYD to Dhamrai",
      date: "2026-11-28",
      departure: "04:00 PM",
      arrival: "05:00 PM",
      status: "Completed",
    },
  ]);

  const totalTrips = trips.length;

  const completedTrips = trips.filter(
    (trip) => trip.status === "Completed"
  ).length;

  const ongoingTrips = trips.filter(
    (trip) => trip.status === "Ongoing"
  ).length;

  const upcomingTrips = trips.filter(
    (trip) => trip.status === "Upcoming"
  ).length;

  const filteredTrips = trips.filter((trip) => {
    const matchSearch =
      `${trip.tripId} ${trip.bus} ${trip.driver} ${trip.route}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchStatus =
      filterStatus === "All" || trip.status === filterStatus;

    return matchSearch && matchStatus;
  });

  const getStatusClass = (status) => {
    if (status === "Completed") {
      return "bg-success-subtle text-success";
    }

    if (status === "Ongoing") {
      return "bg-primary-subtle text-primary";
    }

    return "bg-warning-subtle text-warning-emphasis";
  };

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

            <Link
              to="/admin/dashboard"
              className="d-block text-white-50 text-decoration-none p-2 mb-1"
            >
              <i className="bi bi-grid me-2"></i> Dashboard
            </Link>

            <Link
              to="/admin/trainees"
              className="d-block text-white-50 text-decoration-none p-2 mb-1"
            >
              <i className="bi bi-people me-2"></i> Trainees
            </Link>

            <Link
              to="/admin/drivers"
              className="d-block text-white-50 text-decoration-none p-2 mb-1"
            >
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
                  title === "Trips"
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
              <h5 className="fw-bold mb-0">Trip Management</h5>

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
              <h4 className="fw-bold mb-1">Manage Trips</h4>
              <p className="text-muted mb-0">
                Monitor and manage all transportation trips.
              </p>
            </div>

            {/* Statistics */}
            <div className="row g-3 mb-4">

              <div className="col-sm-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <p className="text-muted mb-1">Total Trips</p>
                    <h3 className="fw-bold mb-0">{totalTrips}</h3>
                    <small className="text-muted">
                      All transportation trips
                    </small>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <p className="text-muted mb-1">Completed Trips</p>
                    <h3 className="fw-bold text-success mb-0">
                      {completedTrips}
                    </h3>
                    <small className="text-muted">
                      Successfully completed
                    </small>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <p className="text-muted mb-1">Ongoing Trips</p>
                    <h3 className="fw-bold text-primary mb-0">
                      {ongoingTrips}
                    </h3>
                    <small className="text-muted">
                      Currently running
                    </small>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <p className="text-muted mb-1">Upcoming Trips</p>
                    <h3 className="fw-bold text-warning mb-0">
                      {upcomingTrips}
                    </h3>
                    <small className="text-muted">
                      Scheduled trips
                    </small>
                  </div>
                </div>
              </div>

            </div>

            {/* Trip Table */}
            <div className="card border-0 shadow-sm">

              <div className="card-header bg-white border-0 p-3">
                <div className="row g-3 align-items-center">

                  <div className="col-md-5">
                    <h6 className="fw-bold mb-0">
                      All Transportation Trips
                    </h6>
                  </div>

                  <div className="col-md-7">
                    <div className="row g-2">

                      <div className="col-md-7">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search trip, bus, driver..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                        />
                      </div>

                      <div className="col-md-5">
                        <select
                          className="form-select"
                          value={filterStatus}
                          onChange={(e) =>
                            setFilterStatus(e.target.value)
                          }
                        >
                          <option value="All">All Status</option>
                          <option value="Completed">Completed</option>
                          <option value="Ongoing">Ongoing</option>
                          <option value="Upcoming">Upcoming</option>
                        </select>
                      </div>

                    </div>
                  </div>

                </div>
              </div>

              {/* Table */}
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">

                  <thead className="table-light">
                    <tr>
                      <th className="ps-3">Trip ID</th>
                      <th>Bus</th>
                      <th>Driver</th>
                      <th>Route</th>
                      <th>Date</th>
                      <th>Departure</th>
                      <th>Arrival</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredTrips.length > 0 ? (
                      filteredTrips.map((trip) => (
                        <tr key={trip.id}>

                          <td className="ps-3 fw-semibold">
                            {trip.tripId}
                          </td>

                          <td>{trip.bus}</td>

                          <td>{trip.driver}</td>

                          <td>{trip.route}</td>

                          <td>{trip.date}</td>

                          <td>{trip.departure}</td>

                          <td>{trip.arrival}</td>

                          <td>
                            <span
                              className={`badge ${getStatusClass(
                                trip.status
                              )}`}
                            >
                              {trip.status}
                            </span>
                          </td>

                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="8"
                          className="text-center py-4 text-muted"
                        >
                          No trips found.
                        </td>
                      </tr>
                    )}
                  </tbody>

                </table>
              </div>

              <div className="card-footer bg-white text-muted small">
                Showing {filteredTrips.length} of {trips.length} trips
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

export default Trips;
