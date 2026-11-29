
import { useState } from "react";
import { Link } from "react-router-dom";

const Roads = () => {
  const [search, setSearch] = useState("");

  const [routes, setRoutes] = useState([
    {
      id: 1,
      routeCode: "RTE-001",
      name: "NIYD to Baipail",
      start: "NIYD",
      destination: "Baipail",
      distance: "18 KM",
      duration: "40 Minutes",
      bus: "NIYD-BUS-001",
      status: "Active",
    },
    {
      id: 2,
      routeCode: "RTE-002",
      name: "NIYD to Dhamrai",
      start: "NIYD",
      destination: "Dhamrai",
      distance: "25 KM",
      duration: "55 Minutes",
      bus: "NIYD-BUS-002",
      status: "Active",
    },
    {
      id: 3,
      routeCode: "RTE-003",
      name: "NIYD to Hemayetpur",
      start: "NIYD",
      destination: "Hemayetpur",
      distance: "12 KM",
      duration: "30 Minutes",
      bus: "Not Assigned",
      status: "Inactive",
    },
  ]);

  const emptyForm = {
    routeCode: "",
    name: "",
    start: "NIYD",
    destination: "",
    distance: "",
    duration: "",
    bus: "",
    status: "Active",
  };

  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const buses = [
    "NIYD-BUS-001",
    "NIYD-BUS-002",
    "NIYD-BUS-003",
    "NIYD-BUS-004",
  ];

  const filteredRoutes = routes.filter((route) =>
    `${route.routeCode} ${route.name} ${route.start} ${route.destination} ${route.bus}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setEditId(null);
    setForm(emptyForm);
  };

  const openEditModal = (route) => {
    setEditId(route.id);
    setForm({
      routeCode: route.routeCode,
      name: route.name,
      start: route.start,
      destination: route.destination,
      distance: route.distance.replace(" KM", ""),
      duration: route.duration.replace(" Minutes", ""),
      bus: route.bus === "Not Assigned" ? "" : route.bus,
      status: route.status,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.start === form.destination) {
      alert("Starting point and destination cannot be the same.");
      return;
    }

    const routeData = {
      ...form,
      name: `${form.start} to ${form.destination}`,
      distance: `${form.distance} KM`,
      duration: `${form.duration} Minutes`,
      bus: form.bus || "Not Assigned",
    };

    if (editId) {
      setRoutes((previous) =>
        previous.map((route) =>
          route.id === editId ? { ...routeData, id: editId } : route
        )
      );
    } else {
      setRoutes((previous) => [
        ...previous,
        { ...routeData, id: Date.now() },
      ]);
    }

    document.getElementById("routeModalClose").click();
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = () => {
    setRoutes((previous) =>
      previous.filter((route) => route.id !== deleteId)
    );
    setDeleteId(null);
  };

  const activeRoutes = routes.filter(
    (route) => route.status === "Active"
  ).length;

  const inactiveRoutes = routes.length - activeRoutes;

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
            <p className="text-secondary small fw-bold">MAIN MENU</p>

            {[
              ["bi-grid", "Dashboard", "/admin/dashboard"],
              ["bi-people", "Trainees", "/admin/trainees"],
              ["bi-person-badge", "Drivers", "/admin/drivers"],
              ["bi-bus-front", "Buses", "/admin/buses"],
              ["bi-signpost-2", "Routes", "/admin/routes"],
              ["bi-calendar3", "Schedules", "/admin/schedules"],
              ["bi-truck", "Trips", "/admin/trips"],
              ["bi-credit-card", "Payments", "/admin/payments"],
              ["bi-megaphone", "Notices", "/admin/notices"],
              ["bi-chat-left-text", "Feedback", "/admin/feedback"],
              ["bi-bar-chart", "Reports", "/admin/reports"],
              ["bi-gear", "Settings", "/admin/settings"],
            ].map(([icon, title, link]) => (
              <Link
                key={title}
                to={link}
                className={`d-block text-decoration-none p-2 mb-1 rounded ${
                  title === "Routes"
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

          {/* Navbar */}
          <nav className="navbar bg-white border-bottom px-3 px-md-4 py-3">
            <div className="container-fluid">
              <h5 className="fw-bold mb-0">Route Management</h5>

              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-bell fs-5 me-2"></i>
                <span
                  className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: 38, height: 38 }}
                >
                  A
                </span>
                <span className="fw-semibold d-none d-md-inline">Admin</span>
              </div>
            </div>
          </nav>

          <div className="container-fluid p-3 p-md-4">

            {/* Heading */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
              <div>
                <h4 className="fw-bold mb-1">Manage Routes</h4>
                <p className="text-muted mb-0">
                  Create and manage NIYD transportation routes.
                </p>
              </div>

              <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#routeModal"
                onClick={openAddModal}
              >
                <i className="bi bi-plus-lg me-2"></i>
                Add New Route
              </button>
            </div>

            {/* Statistics */}
            <div className="row g-3 mb-4">
              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Total Routes</p>
                    <h3 className="fw-bold mb-0">{routes.length}</h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Active Routes</p>
                    <h3 className="fw-bold text-success mb-0">
                      {activeRoutes}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Inactive Routes</p>
                    <h3 className="fw-bold text-danger mb-0">
                      {inactiveRoutes}
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Route Table */}
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 p-3">
                <div className="row g-3 align-items-center">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-0">All Routes</h6>
                  </div>

                  <div className="col-md-6">
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-search"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search route..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-3">Route Code</th>
                      <th>Route Name</th>
                      <th>Starting Point</th>
                      <th>Destination</th>
                      <th>Distance</th>
                      <th>Duration</th>
                      <th>Assigned Bus</th>
                      <th>Status</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredRoutes.map((route) => (
                      <tr key={route.id}>
                        <td className="ps-3 fw-semibold">{route.routeCode}</td>
                        <td>{route.name}</td>
                        <td>{route.start}</td>
                        <td>{route.destination}</td>
                        <td>{route.distance}</td>
                        <td>{route.duration}</td>
                        <td>{route.bus}</td>
                        <td>
                          <span
                            className={`badge ${
                              route.status === "Active"
                                ? "bg-success-subtle text-success"
                                : "bg-danger-subtle text-danger"
                            }`}
                          >
                            {route.status}
                          </span>
                        </td>
                        <td className="text-center text-nowrap">
                          <button
                            className="btn btn-sm btn-outline-primary me-2"
                            data-bs-toggle="modal"
                            data-bs-target="#routeModal"
                            onClick={() => openEditModal(route)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#deleteRouteModal"
                            onClick={() => setDeleteId(route.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredRoutes.length === 0 && (
                      <tr>
                        <td colSpan="9" className="text-center py-4 text-muted">
                          No route found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="card-footer bg-white text-muted small">
                Showing {filteredRoutes.length} of {routes.length} routes
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Add / Edit Route Modal */}
      <div className="modal fade" id="routeModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 shadow">

            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  {editId ? "Edit Route" : "Create New Route"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  id="routeModalClose"
                ></button>
              </div>

              <div className="modal-body">
                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label">Route Code</label>
                    <input
                      type="text"
                      name="routeCode"
                      className="form-control"
                      placeholder="RTE-004"
                      value={form.routeCode}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Starting Point</label>
                    <input
                      type="text"
                      name="start"
                      className="form-control"
                      value={form.start}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Destination</label>
                    <select
                      name="destination"
                      className="form-select"
                      value={form.destination}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Destination</option>
                      <option>Baipail</option>
                      <option>Dhamrai</option>
                      <option>Hemayetpur</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Distance (KM)</label>
                    <input
                      type="number"
                      name="distance"
                      className="form-control"
                      placeholder="18"
                      min="0.1"
                      step="0.1"
                      value={form.distance}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Estimated Duration (Minutes)</label>
                    <input
                      type="number"
                      name="duration"
                      className="form-control"
                      placeholder="40"
                      min="1"
                      value={form.duration}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Assign Bus</label>
                    <select
                      name="bus"
                      className="form-select"
                      value={form.bus}
                      onChange={handleChange}
                    >
                      <option value="">Not Assigned</option>
                      {buses.map((bus) => (
                        <option key={bus}>{bus}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Route Status</label>
                    <select
                      name="status"
                      className="form-select"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>

                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-light"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-primary">
                  {editId ? "Update Route" : "Create Route"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation */}
      <div className="modal fade" id="deleteRouteModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content border-0 shadow">
            <div className="modal-body text-center p-4">
              <i className="bi bi-exclamation-circle text-danger fs-1"></i>
              <h5 className="fw-bold mt-3">Delete Route?</h5>
              <p className="text-muted small">
                Are you sure you want to delete this route?
              </p>

              <div className="d-flex gap-2 justify-content-center">
                <button className="btn btn-light" data-bs-dismiss="modal">
                  Cancel
                </button>

                <button
                  className="btn btn-danger"
                  data-bs-dismiss="modal"
                  onClick={handleDelete}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Roads;
