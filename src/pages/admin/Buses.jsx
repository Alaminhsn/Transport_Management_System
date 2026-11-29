
import { useState } from "react";
import { Link } from "react-router-dom";

const Buses = () => {
  const [search, setSearch] = useState("");

  const [buses, setBuses] = useState([
    {
      id: 1,
      busNumber: "NIYD-BUS-001",
      registration: "DHAKA-METRO-BA-1234",
      model: "Hino AK1J",
      capacity: 40,
      driver: "Abdul Karim",
      route: "NIYD to Baipail",
      status: "Available",
    },
    {
      id: 2,
      busNumber: "NIYD-BUS-002",
      registration: "DHAKA-METRO-BA-5678",
      model: "Ashok Leyland",
      capacity: 35,
      driver: "Mohammad Hasan",
      route: "NIYD to Dhamrai",
      status: "On Trip",
    },
    {
      id: 3,
      busNumber: "NIYD-BUS-003",
      registration: "DHAKA-METRO-BA-9012",
      model: "Hino AK1J",
      capacity: 40,
      driver: "Not Assigned",
      route: "Not Assigned",
      status: "Maintenance",
    },
  ]);

  const emptyForm = {
    busNumber: "",
    registration: "",
    model: "",
    capacity: "",
    driver: "",
    route: "",
    status: "Available",
  };

  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const drivers = [
    "Abdul Karim",
    "Mohammad Hasan",
    "Rafiqul Islam",
    "Sabbir Ahmed",
  ];

  const routes = [
    "NIYD to Baipail",
    "NIYD to Dhamrai",
    "NIYD to Hemayetpur",
  ];

  const filteredBuses = buses.filter((bus) =>
    `${bus.busNumber} ${bus.registration} ${bus.model} ${bus.driver} ${bus.route}`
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

  const openEditModal = (bus) => {
    setEditId(bus.id);
    setForm({
      busNumber: bus.busNumber,
      registration: bus.registration,
      model: bus.model,
      capacity: bus.capacity,
      driver: bus.driver === "Not Assigned" ? "" : bus.driver,
      route: bus.route === "Not Assigned" ? "" : bus.route,
      status: bus.status,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const busData = {
      ...form,
      capacity: Number(form.capacity),
      driver: form.driver || "Not Assigned",
      route: form.route || "Not Assigned",
    };

    if (editId) {
      setBuses((previous) =>
        previous.map((bus) =>
          bus.id === editId ? { ...busData, id: editId } : bus
        )
      );
    } else {
      setBuses((previous) => [
        ...previous,
        { ...busData, id: Date.now() },
      ]);
    }

    document.getElementById("busModalClose").click();
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = () => {
    setBuses((previous) =>
      previous.filter((bus) => bus.id !== deleteId)
    );
    setDeleteId(null);
  };

  const available = buses.filter((b) => b.status === "Available").length;
  const onTrip = buses.filter((b) => b.status === "On Trip").length;
  const maintenance = buses.filter((b) => b.status === "Maintenance").length;

  const statusClass = (status) => {
    if (status === "Available") return "bg-success-subtle text-success";
    if (status === "On Trip") return "bg-primary-subtle text-primary";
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
              ["bi-gear", "Settings", "/admin/settings"],
            ].map(([icon, title, link]) => (
              <Link
                key={title}
                to={link}
                className={`d-block text-decoration-none p-2 mb-1 rounded ${
                  title === "Buses"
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
              <h5 className="fw-bold mb-0">Bus Management</h5>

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
                <h4 className="fw-bold mb-1">Manage Buses</h4>
                <p className="text-muted mb-0">
                  Manage your transportation fleet and bus assignments.
                </p>
              </div>

              <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#busModal"
                onClick={openAddModal}
              >
                <i className="bi bi-plus-lg me-2"></i>
                Add New Bus
              </button>
            </div>

            {/* Statistics */}
            <div className="row g-3 mb-4">
              <div className="col-sm-6 col-xl-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Total Buses</p>
                    <h3 className="fw-bold mb-0">{buses.length}</h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Available</p>
                    <h3 className="fw-bold text-success mb-0">{available}</h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">On Trip</p>
                    <h3 className="fw-bold text-primary mb-0">{onTrip}</h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Maintenance</p>
                    <h3 className="fw-bold text-warning mb-0">{maintenance}</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Bus Table */}
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 p-3">
                <div className="row g-3 align-items-center">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-0">All Buses</h6>
                  </div>

                  <div className="col-md-6">
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-search"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search bus, registration, driver..."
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
                      <th className="ps-3">Bus Number</th>
                      <th>Registration</th>
                      <th>Model</th>
                      <th>Capacity</th>
                      <th>Driver</th>
                      <th>Route</th>
                      <th>Status</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredBuses.map((bus) => (
                      <tr key={bus.id}>
                        <td className="ps-3 fw-semibold">{bus.busNumber}</td>
                        <td>{bus.registration}</td>
                        <td>{bus.model}</td>
                        <td>{bus.capacity} Seats</td>
                        <td>{bus.driver}</td>
                        <td>{bus.route}</td>
                        <td>
                          <span className={`badge ${statusClass(bus.status)}`}>
                            {bus.status}
                          </span>
                        </td>
                        <td className="text-center text-nowrap">
                          <button
                            className="btn btn-sm btn-outline-primary me-2"
                            data-bs-toggle="modal"
                            data-bs-target="#busModal"
                            onClick={() => openEditModal(bus)}
                            title="Edit"
                          >
                            <i className="bi bi-pencil"></i>
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#deleteBusModal"
                            onClick={() => setDeleteId(bus.id)}
                            title="Delete"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredBuses.length === 0 && (
                      <tr>
                        <td colSpan="8" className="text-center py-4 text-muted">
                          No bus found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="card-footer bg-white text-muted small">
                Showing {filteredBuses.length} of {buses.length} buses
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Add / Edit Bus Modal */}
      <div className="modal fade" id="busModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 shadow">

            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  {editId ? "Edit Bus Information" : "Add New Bus"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  id="busModalClose"
                ></button>
              </div>

              <div className="modal-body">
                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label">Bus Number</label>
                    <input
                      type="text"
                      name="busNumber"
                      className="form-control"
                      placeholder="NIYD-BUS-004"
                      value={form.busNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Registration Number</label>
                    <input
                      type="text"
                      name="registration"
                      className="form-control"
                      placeholder="DHAKA-METRO-BA-1234"
                      value={form.registration}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Bus Model</label>
                    <input
                      type="text"
                      name="model"
                      className="form-control"
                      placeholder="Enter bus model"
                      value={form.model}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Seat Capacity</label>
                    <input
                      type="number"
                      name="capacity"
                      className="form-control"
                      min="1"
                      placeholder="40"
                      value={form.capacity}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Assign Driver</label>
                    <select
                      name="driver"
                      className="form-select"
                      value={form.driver}
                      onChange={handleChange}
                    >
                      <option value="">Not Assigned</option>
                      {drivers.map((driver) => (
                        <option key={driver}>{driver}</option>
                      ))}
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
                      {routes.map((route) => (
                        <option key={route}>{route}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Bus Status</label>
                    <select
                      name="status"
                      className="form-select"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option>Available</option>
                      <option>On Trip</option>
                      <option>Maintenance</option>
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
                  {editId ? "Update Bus" : "Add Bus"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <div className="modal fade" id="deleteBusModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content border-0 shadow">
            <div className="modal-body text-center p-4">
              <i className="bi bi-exclamation-circle text-danger fs-1"></i>
              <h5 className="fw-bold mt-3">Delete Bus?</h5>
              <p className="text-muted small">
                Are you sure you want to delete this bus?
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

export default Buses;
