
import { Link } from "react-router-dom";

const Dashboard = () => {
  const stats = [
    { title: "Total Trainees", number: "250", icon: "bi-people", color: "primary" },
    { title: "Total Drivers", number: "18", icon: "bi-person-badge", color: "success" },
    { title: "Total Buses", number: "12", icon: "bi-bus-front", color: "warning" },
    { title: "Total Routes", number: "03", icon: "bi-signpost-2", color: "info" },
  ];

  const trainees = [
    { id: "NIYD-2026-001", name: "Rahim Ahmed", route: "NIYD to Baipail", status: "Active" },
    { id: "NIYD-2026-002", name: "Karim Hasan", route: "NIYD to Dhamrai", status: "Active" },
    { id: "NIYD-2026-003", name: "Sakib Hossain", route: "NIYD to Hemayetpur", status: "Pending" },
    { id: "NIYD-2026-004", name: "Nusrat Jahan", route: "NIYD to Baipail", status: "Active" },
  ];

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

            <Link to="/admin/dashboard" className="d-block text-white text-decoration-none bg-primary rounded p-2 mb-2">
              <i className="bi bi-grid me-2"></i> Dashboard
            </Link>

            {[
              ["bi-people", "Trainees", "/admin/trainees"],
              ["bi-person-badge", "Drivers", "/admin/drivers"],
              ["bi-bus-front", "Buses", "/admin/buses"],
              ["bi-signpost-2", "Roads", "/admin/roads"],
              ["bi-calendar3", "Schedules", "/admin/schedules"],
              ["bi-truck", "Trips", "/admin/trips"],
              ["bi-credit-card", "Payments", "/admin/payments"],
              ["bi-megaphone", "Notices", "/admin/notices"],
              ["bi-gear", "Settings", "/admin/settings"],
            ].map(([icon, title, link]) => (
              <Link
                key={title}
                to={link}
                className="d-block text-white-50 text-decoration-none p-2 rounded mb-1"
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
          <nav className="navbar navbar-expand bg-white border-bottom px-3 px-md-4 py-3">
            <div className="container-fluid">
              <h5 className="fw-bold mb-0">Dashboard</h5>

              <div className="d-flex align-items-center gap-3">
                <button className="btn btn-light position-relative">
                  <i className="bi bi-bell fs-5"></i>
                </button>
                <div className="d-flex align-items-center gap-2">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: 38, height: 38 }}>
                    A
                  </div>
                  <div className="d-none d-md-block">
                    <div className="fw-semibold small">Admin</div>
                    <small className="text-muted">Administrator</small>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Dashboard Body */}
          <div className="container-fluid p-3 p-md-4">

            {/* Welcome */}
            <div className="mb-4">
              <h4 className="fw-bold">Welcome Back, Admin!</h4>
              <p className="text-muted mb-0">
                Here is what's happening with NIYD transportation today.
              </p>
            </div>

            {/* Statistics */}
            <div className="row g-3 mb-4">
              {stats.map((item) => (
                <div className="col-12 col-sm-6 col-xl-3" key={item.title}>
                  <div className="card border-0 shadow-sm h-100">
                    <div className="card-body d-flex align-items-center justify-content-between">
                      <div>
                        <p className="text-muted mb-2">{item.title}</p>
                        <h3 className="fw-bold mb-0">{item.number}</h3>
                      </div>
                      <div className={`bg-${item.color}-subtle text-${item.color} rounded-3 p-3`}>
                        <i className={`bi ${item.icon} fs-3`}></i>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment and Bus Overview */}
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <h6 className="fw-bold mb-3">Payment Overview</h6>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Pending Payments</span>
                      <strong>15</strong>
                    </div>
                    <div className="progress mb-3" style={{ height: 8 }}>
                      <div className="progress-bar bg-warning" style={{ width: "30%" }}></div>
                    </div>
                    <Link to="/admin/payments" className="text-decoration-none small">
                      Manage Payments <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <h6 className="fw-bold mb-3">Transportation Overview</h6>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Available Buses</span>
                      <strong className="text-success">08</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">On Trip</span>
                      <strong className="text-primary">03</strong>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Under Maintenance</span>
                      <strong className="text-danger">01</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Trainees */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-header bg-white border-0 p-3 d-flex justify-content-between align-items-center">
                <h6 className="fw-bold mb-0">Recent Trainees</h6>
                <Link to="/admin/trainees" className="btn btn-sm btn-primary">
                  View All
                </Link>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="ps-3">Trainee ID</th>
                      <th>Name</th>
                      <th>Assigned Route</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trainees.map((trainee) => (
                      <tr key={trainee.id}>
                        <td className="ps-3 fw-semibold">{trainee.id}</td>
                        <td>{trainee.name}</td>
                        <td>{trainee.route}</td>
                        <td>
                          <span className={`badge ${trainee.status === "Active" ? "bg-success-subtle text-success" : "bg-warning-subtle text-warning-emphasis"}`}>
                            {trainee.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center text-muted small py-3">
              © 2026 NIYD Transport Management System. All rights reserved.
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
