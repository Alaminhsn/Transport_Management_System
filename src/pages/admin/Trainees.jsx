
import { useState } from "react";
import { Link } from "react-router-dom";

const Trainees = () => {
  const [search, setSearch] = useState("");
  const [trainees, setTrainees] = useState([
    {
      id: 1,
      traineeId: "NIYD-2026-001",
      name: "Rahim Ahmed",
      email: "rahim@gmail.com",
      phone: "01712345678",
      route: "NIYD to Baipail",
      status: "Active",
    },
    {
      id: 2,
      traineeId: "NIYD-2026-002",
      name: "Karim Hasan",
      email: "karim@gmail.com",
      phone: "01812345678",
      route: "NIYD to Dhamrai",
      status: "Active",
    },
    {
      id: 3,
      traineeId: "NIYD-2026-003",
      name: "Sakib Hossain",
      email: "sakib@gmail.com",
      phone: "01912345678",
      route: "NIYD to Hemayetpur",
      status: "Inactive",
    },
  ]);

  const [form, setForm] = useState({
    traineeId: "",
    name: "",
    email: "",
    phone: "",
    route: "",
    status: "Active",
  });

  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const filteredTrainees = trainees.filter((item) =>
    `${item.name} ${item.traineeId} ${item.email} ${item.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setTrainees(
        trainees.map((item) =>
          item.id === editId ? { ...form, id: editId } : item
        )
      );
      setEditId(null);
    } else {
      setTrainees([
        ...trainees,
        { ...form, id: Date.now() },
      ]);
    }

    setForm({
      traineeId: "",
      name: "",
      email: "",
      phone: "",
      route: "",
      status: "Active",
    });

    document.getElementById("traineeModalClose").click();
  };

  const handleEdit = (trainee) => {
    setForm({
      traineeId: trainee.traineeId,
      name: trainee.name,
      email: trainee.email,
      phone: trainee.phone,
      route: trainee.route,
      status: trainee.status,
    });
    setEditId(trainee.id);
  };

  const handleDelete = () => {
    setTrainees(trainees.filter((item) => item.id !== deleteId));
    setDeleteId(null);
  };

  const openAddModal = () => {
    setEditId(null);
    setForm({
      traineeId: "",
      name: "",
      email: "",
      phone: "",
      route: "",
      status: "Active",
    });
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

            <Link to="/admin/dashboard" className="d-block text-white-50 text-decoration-none p-2 mb-1">
              <i className="bi bi-grid me-2"></i> Dashboard
            </Link>

            <Link to="/admin/trainees" className="d-block text-white text-decoration-none bg-primary rounded p-2 mb-1">
              <i className="bi bi-people me-2"></i> Trainees
            </Link>

            {[
              ["bi-person-badge", "Drivers", "/admin/drivers"],
              ["bi-bus-front", "Buses", "/admin/buses"],
              ["bi-signpost-2", "Roads", "/admin/roads"],
              ["bi-calendar3", "Schedules", "/admin/schedules"],
              ["bi-truck", "Trips", "/admin/trips"],
              ["bi-credit-card", "Payments", "/admin/payments"],
              ["bi-megaphone", "Notices", "/admin/notices"],
              ["bi-gear", "Settings", "/admin/settings"],
            ].map(([icon, title, link]) => (
              <Link key={title} to={link} className="d-block text-white-50 text-decoration-none p-2 mb-1">
                <i className={`bi ${icon} me-2`}></i>{title}
              </Link>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="col-lg-10">

          {/* Navbar */}
          <nav className="navbar bg-white border-bottom px-3 px-md-4 py-3">
            <div className="container-fluid">
              <h5 className="fw-bold mb-0">Trainee Management</h5>

              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-bell fs-5 me-2"></i>
                <span className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: 38, height: 38 }}>A</span>
                <span className="fw-semibold d-none d-md-inline">Admin</span>
              </div>
            </div>
          </nav>

          <div className="container-fluid p-3 p-md-4">

            {/* Page Heading */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
              <div>
                <h4 className="fw-bold mb-1">Manage Trainees</h4>
                <p className="text-muted mb-0">Create and manage trainee accounts.</p>
              </div>

              <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#traineeModal"
                onClick={openAddModal}
              >
                <i className="bi bi-plus-lg me-2"></i>
                Add New Trainee
              </button>
            </div>

            {/* Statistics */}
            <div className="row g-3 mb-4">
              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Total Trainees</p>
                    <h3 className="fw-bold mb-0">{trainees.length}</h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Active Trainees</p>
                    <h3 className="fw-bold text-success mb-0">
                      {trainees.filter((t) => t.status === "Active").length}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Inactive Trainees</p>
                    <h3 className="fw-bold text-danger mb-0">
                      {trainees.filter((t) => t.status === "Inactive").length}
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 p-3">
                <div className="row g-3 align-items-center">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-0">All Trainees</h6>
                  </div>

                  <div className="col-md-6">
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-search"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search trainee..."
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
                      <th className="ps-3">Trainee ID</th>
                      <th>Name</th>
                      <th>Contact</th>
                      <th>Assigned Route</th>
                      <th>Status</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredTrainees.map((trainee) => (
                      <tr key={trainee.id}>
                        <td className="ps-3 fw-semibold">{trainee.traineeId}</td>
                        <td>{trainee.name}</td>
                        <td>
                          <div>{trainee.email}</div>
                          <small className="text-muted">{trainee.phone}</small>
                        </td>
                        <td>{trainee.route || "Not Assigned"}</td>
                        <td>
                          <span className={`badge ${trainee.status === "Active" ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`}>
                            {trainee.status}
                          </span>
                        </td>
                        <td className="text-center">
                          <button
                            className="btn btn-sm btn-outline-primary me-2"
                            data-bs-toggle="modal"
                            data-bs-target="#traineeModal"
                            onClick={() => handleEdit(trainee)}
                            title="Edit"
                          >
                            <i className="bi bi-pencil"></i>
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#deleteModal"
                            onClick={() => setDeleteId(trainee.id)}
                            title="Delete"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredTrainees.length === 0 && (
                      <tr>
                        <td colSpan="6" className="text-center py-4 text-muted">
                          No trainee found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="card-footer bg-white text-muted small">
                Showing {filteredTrainees.length} of {trainees.length} trainees
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Add / Edit Modal */}
      <div className="modal fade" id="traineeModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  {editId ? "Edit Trainee" : "Create Trainee Account"}
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" id="traineeModalClose"></button>
              </div>

              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Trainee ID</label>
                  <input
                    type="text"
                    name="traineeId"
                    className="form-control"
                    placeholder="NIYD-2026-005"
                    value={form.traineeId}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="example@gmail.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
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

                <div className="mb-3">
                  <label className="form-label">Assign Route</label>
                  <select
                    name="route"
                    className="form-select"
                    value={form.route}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Route</option>
                    <option>NIYD to Baipail</option>
                    <option>NIYD to Dhamrai</option>
                    <option>NIYD to Hemayetpur</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Status</label>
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

              <div className="modal-footer">
                <button type="button" className="btn btn-light" data-bs-dismiss="modal">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editId ? "Update Trainee" : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <div className="modal fade" id="deleteModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content border-0 shadow">
            <div className="modal-body text-center p-4">
              <i className="bi bi-exclamation-circle text-danger fs-1"></i>
              <h5 className="fw-bold mt-3">Delete Trainee?</h5>
              <p className="text-muted small">
                Are you sure you want to delete this trainee?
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

export default Trainees;
