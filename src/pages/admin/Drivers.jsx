
import { useState } from "react";
import { Link } from "react-router-dom";

const Drivers = () => {
  const [search, setSearch] = useState("");

  const [drivers, setDrivers] = useState([
    {
      id: 1,
      driverId: "DRV-2026-001",
      name: "Abdul Karim",
      email: "karim@gmail.com",
      phone: "01712345678",
      license: "DL-123456",
      bus: "NIYD Bus 01",
      route: "NIYD to Baipail",
      status: "Active",
    },
    {
      id: 2,
      driverId: "DRV-2026-002",
      name: "Mohammad Hasan",
      email: "hasan@gmail.com",
      phone: "01812345678",
      license: "DL-234567",
      bus: "NIYD Bus 02",
      route: "NIYD to Dhamrai",
      status: "Active",
    },
    {
      id: 3,
      driverId: "DRV-2026-003",
      name: "Rafiqul Islam",
      email: "rafiq@gmail.com",
      phone: "01912345678",
      license: "DL-345678",
      bus: "Not Assigned",
      route: "Not Assigned",
      status: "Inactive",
    },
  ]);

  const emptyForm = {
    driverId: "",
    name: "",
    email: "",
    phone: "",
    license: "",
    bus: "",
    route: "",
    status: "Active",
  };

  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const filteredDrivers = drivers.filter((driver) =>
    `${driver.name} ${driver.driverId} ${driver.email} ${driver.phone} ${driver.license}`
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

  const openEditModal = (driver) => {
    setEditId(driver.id);
    setForm({
      driverId: driver.driverId,
      name: driver.name,
      email: driver.email,
      phone: driver.phone,
      license: driver.license,
      bus: driver.bus === "Not Assigned" ? "" : driver.bus,
      route: driver.route === "Not Assigned" ? "" : driver.route,
      status: driver.status,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setDrivers((previous) =>
        previous.map((driver) =>
          driver.id === editId
            ? {
                ...form,
                id: editId,
                bus: form.bus || "Not Assigned",
                route: form.route || "Not Assigned",
              }
            : driver
        )
      );
    } else {
      setDrivers((previous) => [
        ...previous,
        {
          ...form,
          id: Date.now(),
          bus: form.bus || "Not Assigned",
          route: form.route || "Not Assigned",
        },
      ]);
    }

    document.getElementById("driverModalClose").click();
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = () => {
    setDrivers((previous) =>
      previous.filter((driver) => driver.id !== deleteId)
    );
    setDeleteId(null);
  };

  const activeDrivers = drivers.filter(
    (driver) => driver.status === "Active"
  ).length;

  const inactiveDrivers = drivers.length - activeDrivers;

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

            <Link to="/admin/dashboard" className="d-block text-white-50 text-decoration-none p-2 mb-1">
              <i className="bi bi-grid me-2"></i> Dashboard
            </Link>

            <Link to="/admin/trainees" className="d-block text-white-50 text-decoration-none p-2 mb-1">
              <i className="bi bi-people me-2"></i> Trainees
            </Link>

            <Link to="/admin/drivers" className="d-block text-white text-decoration-none bg-primary rounded p-2 mb-1">
              <i className="bi bi-person-badge me-2"></i> Drivers
            </Link>

            {[
              ["bi-bus-front", "Buses", "/admin/buses"],
              ["bi-signpost-2", "Routes", "/admin/routes"],
              ["bi-calendar3", "Schedules", "/admin/schedules"],
              ["bi-truck", "Trips", "/admin/trips"],
              ["bi-credit-card", "Payments", "/admin/payments"],
              ["bi-megaphone", "Notices", "/admin/notices"],
              ["bi-gear", "Settings", "/admin/settings"],
            ].map(([icon, title, link]) => (
              <Link
                key={title}
                to={link}
                className="d-block text-white-50 text-decoration-none p-2 mb-1"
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
              <h5 className="fw-bold mb-0">Driver Management</h5>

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

          {/* Page Content */}
          <div className="container-fluid p-3 p-md-4">

            {/* Heading */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
              <div>
                <h4 className="fw-bold mb-1">Manage Drivers</h4>
                <p className="text-muted mb-0">
                  Create and manage driver accounts and assignments.
                </p>
              </div>

              <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#driverModal"
                onClick={openAddModal}
              >
                <i className="bi bi-plus-lg me-2"></i>
                Add New Driver
              </button>
            </div>

            {/* Statistics */}
            <div className="row g-3 mb-4">
              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <p className="text-muted mb-1">Total Drivers</p>
                    <h3 className="fw-bold mb-0">{drivers.length}</h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <p className="text-muted mb-1">Active Drivers</p>
                    <h3 className="fw-bold text-success mb-0">
                      {activeDrivers}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <p className="text-muted mb-1">Inactive Drivers</p>
                    <h3 className="fw-bold text-danger mb-0">
                      {inactiveDrivers}
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Driver Table */}
            <div className="card border-0 shadow-sm">

              <div className="card-header bg-white border-0 p-3">
                <div className="row g-3 align-items-center">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-0">All Drivers</h6>
                  </div>

                  <div className="col-md-6">
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-search"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search by name, ID, phone or license..."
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
                      <th className="ps-3">Driver ID</th>
                      <th>Driver Name</th>
                      <th>Contact</th>
                      <th>License Number</th>
                      <th>Assigned Bus</th>
                      <th>Route</th>
                      <th>Status</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredDrivers.map((driver) => (
                      <tr key={driver.id}>
                        <td className="ps-3 fw-semibold">{driver.driverId}</td>

                        <td>{driver.name}</td>

                        <td>
                          <div>{driver.email}</div>
                          <small className="text-muted">{driver.phone}</small>
                        </td>

                        <td>{driver.license}</td>

                        <td>{driver.bus}</td>

                        <td>{driver.route}</td>

                        <td>
                          <span
                            className={`badge ${
                              driver.status === "Active"
                                ? "bg-success-subtle text-success"
                                : "bg-danger-subtle text-danger"
                            }`}
                          >
                            {driver.status}
                          </span>
                        </td>

                        <td className="text-center text-nowrap">
                          <button
                            className="btn btn-sm btn-outline-primary me-2"
                            data-bs-toggle="modal"
                            data-bs-target="#driverModal"
                            onClick={() => openEditModal(driver)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#deleteDriverModal"
                            onClick={() => setDeleteId(driver.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredDrivers.length === 0 && (
                      <tr>
                        <td colSpan="8" className="text-center py-4 text-muted">
                          No driver found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="card-footer bg-white text-muted small">
                Showing {filteredDrivers.length} of {drivers.length} drivers
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Add / Edit Driver Modal */}
      <div className="modal fade" id="driverModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 shadow">

            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  {editId ? "Edit Driver" : "Create Driver Account"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  id="driverModalClose"
                ></button>
              </div>

              <div className="modal-body">
                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label">Driver ID</label>
                    <input
                      type="text"
                      name="driverId"
                      className="form-control"
                      placeholder="DRV-2026-004"
                      value={form.driverId}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter driver name"
                      value={form.name}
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
                      placeholder="driver@gmail.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="01XXXXXXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">License Number</label>
                    <input
                      type="text"
                      name="license"
                      className="form-control"
                      placeholder="Enter license number"
                      value={form.license}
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
                      <option>NIYD Bus 01</option>
                      <option>NIYD Bus 02</option>
                      <option>NIYD Bus 03</option>
                      <option>NIYD Bus 04</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Assign Route</label>
                    <select
                      name="route"
                      className="form-select"
                      value={form.route}
                      onChange={handleChange}
                    >
                      <option value="">Not Assigned</option>
                      <option>NIYD to Baipail</option>
                      <option>NIYD to Dhamrai</option>
                      <option>NIYD to Hemayetpur</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Account Status</label>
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
                  {editId ? "Update Driver" : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation */}
      <div className="modal fade" id="deleteDriverModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content border-0 shadow">
            <div className="modal-body text-center p-4">
              <i className="bi bi-exclamation-circle text-danger fs-1"></i>
              <h5 className="fw-bold mt-3">Delete Driver?</h5>
              <p className="text-muted small">
                Are you sure you want to delete this driver?
              </p>

              <div className="d-flex gap-2 justify-content-center">
                <button
                  className="btn btn-light"
                  data-bs-dismiss="modal"
                >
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

export default Drivers;
