
import { useState } from "react";

const notices = [
  {
    id: 1,
    title: "New Trainee Registration Notice",
    category: "Registration",
    date: "23 Nov 2026",
    priority: "Important",
    description:
      "All new trainees are requested to complete their registration process within the announced deadline. Please ensure that all required documents are submitted.",
    deadline: "30 Nov 2026",
    author: "Admin Office",
  },
  {
    id: 2,
    title: "Updated Transportation Schedule",
    category: "Transportation",
    date: "21 Nov 2026",
    priority: "Normal",
    description:
      "The transportation schedule has been updated for all trainees. Please check the Routes page to view the latest pickup points and departure times.",
    deadline: "Not Applicable",
    author: "Transport Department",
  },
  {
    id: 3,
    title: "Monthly Training Assessment",
    category: "Academic",
    date: "19 Nov 2026",
    priority: "Important",
    description:
      "The monthly training assessment will be conducted according to the published schedule. All trainees are requested to attend on time.",
    deadline: "28 Nov 2026",
    author: "Training Department",
  },
  {
    id: 4,
    title: "Holiday Transportation Update",
    category: "Transportation",
    date: "17 Nov 2026",
    priority: "Normal",
    description:
      "Transportation services will operate according to the holiday schedule. Please contact the transport office for further information.",
    deadline: "Not Applicable",
    author: "Transport Department",
  },
  {
    id: 5,
    title: "Monthly Fee Payment Reminder",
    category: "Payment",
    date: "15 Nov 2026",
    priority: "Important",
    description:
      "All trainees are requested to complete their monthly fee payments before the deadline. Please keep your payment receipt for future reference.",
    deadline: "27 Nov 2026",
    author: "Accounts Department",
  },
  {
    id: 6,
    title: "Route Selection Confirmation",
    category: "Registration",
    date: "12 Nov 2026",
    priority: "Normal",
    description:
      "Trainees are requested to check their selected transportation routes. Contact the administration office if any correction is required.",
    deadline: "Not Applicable",
    author: "Admin Office",
  },
];

const categories = [
  "All Notices",
  "Registration",
  "Transportation",
  "Academic",
  "Payment",
];

const Notice = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Notices");
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [page, setPage] = useState(1);

  const itemsPerPage = 4;

  const filteredNotices = notices.filter((notice) => {
    const matchesCategory =
      category === "All Notices" ||
      notice.category === category;

    const matchesSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(
    filteredNotices.length / itemsPerPage
  );

  const currentNotices = filteredNotices.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategory = (value) => {
    setCategory(value);
    setPage(1);
  };

  return (
    <main className="notice-page">
      {/* Hero Section */}
      <section className="notice-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="notice-eyebrow">
                NIYD TRANSPORT MANAGEMENT SYSTEM
              </span>

              <h1>Notice Board</h1>

              <p>
                Stay informed with the latest announcements,
                transportation updates and important notices.
              </p>
            </div>

            <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
              <div className="notice-hero-icon">
                <i className="bi bi-megaphone-fill"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="container">
        <nav aria-label="breadcrumb" className="notice-breadcrumb">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <a href="/">Home</a>
            </li>
            <li className="breadcrumb-item active">
              Notices
            </li>
          </ol>
        </nav>

        {/* Notice Statistics */}
        <div className="row g-3 notice-stats">
          <div className="col-md-4">
            <div className="notice-stat-card">
              <div className="stat-icon blue">
                <i className="bi bi-megaphone"></i>
              </div>

              <div>
                <h3>{notices.length}</h3>
                <p>Total Notices</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="notice-stat-card">
              <div className="stat-icon orange">
                <i className="bi bi-exclamation-circle"></i>
              </div>

              <div>
                <h3>
                  {
                    notices.filter(
                      (notice) => notice.priority === "Important"
                    ).length
                  }
                </h3>
                <p>Important Notices</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="notice-stat-card">
              <div className="stat-icon green">
                <i className="bi bi-calendar-check"></i>
              </div>

              <div>
                <h3>2026</h3>
                <p>Current Session</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <section className="notice-content">
          <div className="notice-section-heading">
            <div>
              <span className="section-label">INFORMATION CENTER</span>
              <h2>Latest Announcements</h2>
              <p>
                Find all important updates and announcements here.
              </p>
            </div>
          </div>

          <div className="notice-filter-box">
            <div className="row g-3">
              <div className="col-lg-7">
                <div className="notice-search">
                  <i className="bi bi-search"></i>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search notices by title or keyword..."
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-lg-5">
                <select
                  className="form-select notice-category"
                  value={category}
                  onChange={(e) => handleCategory(e.target.value)}
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Notice List */}
          <div className="notice-list">
            {currentNotices.length > 0 ? (
              currentNotices.map((notice) => (
                <article
                  className="notice-card"
                  key={notice.id}
                >
                  <div className="notice-date-box">
                    <i className="bi bi-calendar3"></i>
                    <span>{notice.date}</span>
                  </div>

                  <div className="notice-card-body">
                    <div className="notice-meta">
                      <span className="notice-category-badge">
                        {notice.category}
                      </span>

                      {notice.priority === "Important" && (
                        <span className="notice-important-badge">
                          <i className="bi bi-exclamation-circle-fill"></i>
                          Important
                        </span>
                      )}
                    </div>

                    <h3>{notice.title}</h3>

                    <p>{notice.description}</p>

                    <div className="notice-card-footer">
                      <span>
                        <i className="bi bi-person"></i>
                        {notice.author}
                      </span>

                      <button
                        className="notice-read-btn"
                        onClick={() => setSelectedNotice(notice)}
                      >
                        Read Details
                        <i className="bi bi-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="notice-empty">
                <i className="bi bi-search"></i>
                <h4>No notices found</h4>
                <p>
                  Try searching with another keyword or category.
                </p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="notice-pagination">
              <button
                className="page-btn"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                <i className="bi bi-chevron-left"></i>
                Previous
              </button>

              <div className="page-numbers">
                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((number) => (
                  <button
                    key={number}
                    className={`page-number ${
                      page === number ? "active" : ""
                    }`}
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </button>
                ))}
              </div>

              <button
                className="page-btn"
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next
                <i className="bi bi-chevron-right"></i>
              </button>
            </nav>
          )}
        </section>
      </div>

      {/* Notice Details Modal */}
      {selectedNotice && (
        <div
          className="notice-modal-overlay"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="notice-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="notice-modal-header">
              <div>
                <span className="section-label">NOTICE DETAILS</span>
                <h3 id="notice-modal-title">
                  {selectedNotice.title}
                </h3>
              </div>

              <button
                className="notice-modal-close"
                aria-label="Close"
                onClick={() => setSelectedNotice(null)}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="notice-modal-body">
              <div className="notice-detail-meta">
                <span>
                  <i className="bi bi-calendar3"></i>
                  {selectedNotice.date}
                </span>

                <span>
                  <i className="bi bi-person"></i>
                  {selectedNotice.author}
                </span>
              </div>

              <p>{selectedNotice.description}</p>

              {selectedNotice.deadline !== "Not Applicable" && (
                <div className="notice-deadline">
                  <i className="bi bi-clock"></i>
                  <strong>Deadline:</strong>
                  <span>{selectedNotice.deadline}</span>
                </div>
              )}
            </div>

            <div className="notice-modal-footer">
              <button
                className="btn btn-primary"
                onClick={() => setSelectedNotice(null)}
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Notice;
