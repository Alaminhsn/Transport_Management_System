
import { useState } from "react";
import { Link } from "react-router-dom";

const Notices = () => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");

  const [notices, setNotices] = useState([
    {
      id: 1,
      title: "New Transportation Schedule",
      category: "Schedule",
      description: "New bus schedules will be effective from next Sunday.",
      date: "2026-11-29",
      status: "Published",
    },
    {
      id: 2,
      title: "Monthly Transportation Fee",
      category: "Payment",
      description: "All trainees are requested to complete their monthly transportation fee.",
      date: "2026-11-28",
      status: "Published",
    },
    {
      id: 3,
      title: "Bus Maintenance Notice",
      category: "Maintenance",
      description: "NIYD Bus 03 will remain unavailable due to maintenance.",
      date: "2026-11-27",
      status: "Draft",
    },
    {
      id: 4,
      title: "Holiday Transportation Notice",
      category: "General",
      description: "Transportation services will remain closed during the holiday.",
      date: "2026-11-25",
      status: "Published",
    },
  ]);

  const emptyForm = {
    title: "",
    category: "General",
    description: "",
    date: "",
    status: "Published",
  };

  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const openAddModal = () => {
    setEditId(null);
    setForm({
      ...emptyForm,
      date: new Date().toISOString().split("T")[0],
    });
  };

  const openEditModal = (notice) => {
    setEditId(notice.id);
    setForm({
      title: notice.title,
      category: notice.category,
      description: notice.description,
      date: notice.date,
      status: notice.status,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setNotices((previous) =>
        previous.map((notice) =>
          notice.id === editId
            ? { ...form, id: editId }
            : notice
        )
      );
    } else {
      setNotices((previous) => [
        ...previous,
        { ...form, id: Date.now() },
      ]);
    }

    document.getElementById("noticeModalClose").click();
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = () => {
    setNotices((previous) =>
      previous.filter((notice) => notice.id !== deleteId)
    );
    setDeleteId(null);
  };

  const filteredNotices = notices.filter((notice) => {
    const matchSearch =
      `${notice.title} ${notice.description} ${notice.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchStatus =
      filterStatus === "All" || notice.status === filterStatus;

    const matchCategory =
      filterCategory === "All" || notice.category === filterCategory;

    return matchSearch && matchStatus && matchCategory;
  });

  const publishedCount = notices.filter(
    (notice) => notice.status === "Published"
  ).length;

  const draftCount = notices.filter(
    (notice) => notice.status === "Draft"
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
            <p className="text-secondary small fw-bold">MAIN MENU</p>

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
                  title === "Notices"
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
              <h5 className="fw-bold mb-0">Notice Management</h5>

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
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
              <div>
                <h4 className="fw-bold mb-1">Manage Notices</h4>
                <p className="text-muted mb-0">
                  Create and manage transportation announcements.
                </p>
              </div>

              <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#noticeModal"
                onClick={openAddModal}
              >
                <i className="bi bi-plus-lg me-2"></i>
                Create New Notice
              </button>
            </div>

            {/* Statistics */}
            <div className="row g-3 mb-4">

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Total Notices</p>
                    <h3 className="fw-bold mb-0">{notices.length}</h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Published Notices</p>
                    <h3 className="fw-bold text-success mb-0">
                      {publishedCount}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-xl-4">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">
                    <p className="text-muted mb-1">Draft Notices</p>
                    <h3 className="fw-bold text-warning mb-0">
                      {draftCount}
                    </h3>
                  </div>
                </div>
              </div>

            </div>

            {/* Notice Table */}
            <div className="card border-0 shadow-sm">

              <div className="card-header bg-white border-0 p-3">
                <div className="row g-3 align-items-center">

                  <div className="col-md-4">
                    <h6 className="fw-bold mb-0">All Notices</h6>
                  </div>

                  <div className="col-md-8">
                    <div className="row g-2">

                      <div className="col-md-5">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search notices..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                        />
                      </div>

                      <div className="col-md-3">
                        <select
                          className="form-select"
                          value={filterCategory}
                          onChange={(e) => setFilterCategory(e.target.value)}
                        >
                          <option value="All">All Categories</option>
                          <option value="General">General</option>
                          <option value="Schedule">Schedule</option>
                          <option value="Payment">Payment</option>
                          <option value="Maintenance">Maintenance</option>
                        </select>
                      </div>

                      <div className="col-md-4">
                        <select
                          className="form-select"
                          value={filterStatus}
                          onChange={(e) => setFilterStatus(e.target.value)}
                        >
                          <option value="All">All Status</option>
                          <option value="Published">Published</option>
                          <option value="Draft">Draft</option>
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
                      <th className="ps-3">Notice Title</th>
                      <th>Category</th>
                      <th>Description</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredNotices.length > 0 ? (
                      filteredNotices.map((notice) => (
                        <tr key={notice.id}>

                          <td className="ps-3 fw-semibold">
                            {notice.title}
                          </td>

                          <td>
                            <span className="badge bg-info-subtle text-info">
                              {notice.category}
                            </span>
                          </td>

                          <td style={{ minWidth: 220, maxWidth: 300 }}>
                            <small className="text-muted">
                              {notice.description}
                            </small>
                          </td>

                          <td>{notice.date}</td>

                          <td>
                            <span
                              className={`badge ${
                                notice.status === "Published"
                                  ? "bg-success-subtle text-success"
                                  : "bg-warning-subtle text-warning-emphasis"
                              }`}
                            >
                              {notice.status}
                            </span>
                          </td>

                          <td className="text-center text-nowrap">

                            <button
                              className="btn btn-sm btn-outline-primary me-2"
                              data-bs-toggle="modal"
                              data-bs-target="#noticeModal"
                              onClick={() => openEditModal(notice)}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>

                            <button
                              className="btn btn-sm btn-outline-danger"
                              data-bs-toggle="modal"
                              data-bs-target="#deleteNoticeModal"
                              onClick={() => setDeleteId(notice.id)}
                            >
                              <i className="bi bi-trash"></i>
                            </button>

                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-4 text-muted">
                          No notices found.
                        </td>
                      </tr>
                    )}
                  </tbody>

                </table>
              </div>

              <div className="card-footer bg-white text-muted small">
                Showing {filteredNotices.length} of {notices.length} notices
              </div>

            </div>

            {/* Footer */}
            <div className="text-center text-muted small py-4">
              © 2026 NIYD Transport Management System. All rights reserved.
            </div>

          </div>
        </main>
      </div>

      {/* Add / Edit Notice Modal */}
      <div className="modal fade" id="noticeModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 shadow">

            <form onSubmit={handleSubmit}>

              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  {editId ? "Edit Notice" : "Create New Notice"}
                </h5>

                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  id="noticeModalClose"
                ></button>
              </div>

              <div className="modal-body">
                <div className="row g-3">

                  <div className="col-md-8">
                    <label className="form-label">Notice Title</label>
                    <input
                      type="text"
                      name="title"
                      className="form-control"
                      placeholder="Enter notice title"
                      value={form.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Category</label>
                    <select
                      name="category"
                      className="form-select"
                      value={form.category}
                      onChange={handleChange}
                    >
                      <option>General</option>
                      <option>Schedule</option>
                      <option>Payment</option>
                      <option>Maintenance</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Description</label>
                    <textarea
                      name="description"
                      className="form-control"
                      rows="4"
                      placeholder="Write notice details..."
                      value={form.description}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Publish Date</label>
                    <input
                      type="date"
                      name="date"
                      className="form-control"
                      value={form.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Notice Status</label>
                    <select
                      name="status"
                      className="form-select"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option>Published</option>
                      <option>Draft</option>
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
                  {editId ? "Update Notice" : "Publish Notice"}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <div className="modal fade" id="deleteNoticeModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content border-0 shadow">
            <div className="modal-body text-center p-4">

              <i className="bi bi-exclamation-circle text-danger fs-1"></i>

              <h5 className="fw-bold mt-3">Delete Notice?</h5>

              <p className="text-muted small">
                Are you sure you want to delete this notice?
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

export default Notices;
