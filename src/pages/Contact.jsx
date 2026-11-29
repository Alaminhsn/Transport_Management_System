import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="contact-eyebrow">
                NIYD TRANSPORT MANAGEMENT SYSTEM
              </span>

              <h1>Contact Us</h1>

              <p>
                Have a question about transportation, routes or
                registration? Our team is here to help you.
              </p>
            </div>

            <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
              <div className="contact-hero-icon">
                <i className="bi bi-headset"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">

        {/* Contact Information */}
        <section className="contact-info-section">
          <div className="contact-section-heading text-center">
            <span className="contact-section-label">
              GET IN TOUCH
            </span>

            <h2>We’re Here to Help</h2>

            <p>
              Contact our team for any information or assistance.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>

                <h3>Our Location</h3>

                <p>
                  NIYD Office
                  <br />
                  Dhaka, Bangladesh
                </p>

                <a href="#contact-location">
                  View Location
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <i className="bi bi-envelope-fill"></i>
                </div>

                <h3>Email Address</h3>

                <p>
                  Send us an email for general
                  <br />
                  inquiries and support.
                </p>

                <a href="mailto:info@niyd.example">
                  info@niyd.example
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>

                <h3>Phone Number</h3>

                <p>
                  Contact our support team
                  <br />
                  during office hours.
                </p>

                <a href="tel:+8801700000000">
                  +880 1700-000000
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form and Office Details */}
        <section className="contact-main-section">
          <div className="row g-4">
            {/* Contact Form */}
            <div className="col-lg-7">
              <div className="contact-form-card">
                <div className="contact-form-heading">
                  <span className="contact-section-label">
                    SEND US A MESSAGE
                  </span>

                  <h2>Let’s Talk</h2>

                  <p>
                    Fill out the form below and our team will
                    get back to you.
                  </p>
                </div>

                {submitted && (
                  <div
                    className="alert alert-success"
                    role="alert"
                  >
                    <i className="bi bi-check-circle-fill me-2"></i>
                    Your message has been submitted successfully!
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label">
                        Full Name <span>*</span>
                      </label>

                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label">
                        Email Address <span>*</span>
                      </label>

                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control"
                        placeholder="example@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="phone" className="form-label">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-control"
                        placeholder="+880 1XXXXXXXXX"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="subject" className="form-label">
                        Subject <span>*</span>
                      </label>

                      <select
                        id="subject"
                        name="subject"
                        className="form-select"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">
                          Select a subject
                        </option>
                        <option value="Transportation">
                          Transportation
                        </option>
                        <option value="Route Information">
                          Route Information
                        </option>
                        <option value="Registration">
                          Registration
                        </option>
                        <option value="Payment">
                          Payment
                        </option>
                        <option value="Other">
                          Other
                        </option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label htmlFor="message" className="form-label">
                        Your Message <span>*</span>
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        className="form-control"
                        rows="5"
                        placeholder="Write your message here..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        className="contact-submit-btn"
                      >
                        Send Message
                        <i className="bi bi-send-fill"></i>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Office Information */}
            <div className="col-lg-5">
              <div className="contact-office-card">
                <div className="contact-office-header">
                  <span className="contact-section-label">
                    CONTACT INFORMATION
                  </span>

                  <h2>Visit Our Office</h2>

                  <p>
                    We welcome your questions and inquiries.
                    Visit our office or contact us during
                    working hours.
                  </p>
                </div>

                <div className="contact-office-item">
                  <div className="contact-office-icon">
                    <i className="bi bi-geo-alt"></i>
                  </div>

                  <div>
                    <h4>Office Address</h4>
                    <p>
                      NIYD Office, Dhaka, Bangladesh
                    </p>
                  </div>
                </div>

                <div className="contact-office-item">
                  <div className="contact-office-icon">
                    <i className="bi bi-clock"></i>
                  </div>

                  <div>
                    <h4>Office Hours</h4>
                    <p>
                      Sunday - Thursday
                      <br />
                      9:00 AM - 5:00 PM
                    </p>
                  </div>
                </div>

                <div className="contact-office-item">
                  <div className="contact-office-icon">
                    <i className="bi bi-headset"></i>
                  </div>

                  <div>
                    <h4>Support</h4>
                    <p>
                      Our support team is available
                      during office hours.
                    </p>
                  </div>
                </div>

                <div className="contact-support-box">
                  <i className="bi bi-info-circle"></i>

                  <div>
                    <h4>Need Transportation Help?</h4>
                    <p>
                      For route or transportation issues,
                      please include your trainee ID
                      when contacting us.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section
          className="contact-location-section"
          id="contact-location"
        >
          <div className="contact-section-heading">
            <span className="contact-section-label">
              FIND US
            </span>

            <h2>Our Location</h2>

            <p>
              Visit our office for assistance and inquiries.
            </p>
          </div>

          <div className="contact-map">
            <iframe
              title="NIYD Office Location"
              src="https://maps.google.com/maps?q=Dhaka%2C%20Bangladesh&t=&z=12&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Contact;
