import React, { useState } from "react";

const Sponsor = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    phone: "",
    message: "",
  });
  const [formMessage, setFormMessage] = useState("");
  const currentYear = new Date().getFullYear();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormMessage("Thank you for becoming a sponsor! We will contact you soon.");
    setForm({
      name: "",
      email: "",
      organization: "",
      phone: "",
      message: "",
    });
  };

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <a href="/" className="logo">
              <i className="fas fa-leaf" aria-hidden="true"></i>
              <span>Pure Nation</span>
            </a>
            <div className="nav-links">
              <a href="/" className="nav-link">Home</a>
              <a href="/events.html" className="nav-link">Events</a>
              <a href="/leaderboard.html" className="nav-link">Leaderboard</a>
              <a href="/sponsor.html" className="btn-primary">Become a Sponsor</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="sponsor-form-section">
        <div className="container">
          <h2>Become a Sponsor</h2>
          <p>Fill out the form below to support our green mission!</p>
          <form className="sponsor-form" onSubmit={handleSubmit} autoComplete="off">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="organization"
              placeholder="Organization (optional)"
              value={form.organization}
              onChange={handleChange}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Why do you want to sponsor us?"
              rows="4"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="btn-primary">Submit</button>
          </form>
          <p className="form-message">{formMessage}</p>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; <span>{currentYear}</span> Pure Nation. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Sponsor;
