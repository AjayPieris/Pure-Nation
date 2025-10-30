import React from "react";
import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeaf,
  faBars,
  faShieldAlt,
  faAward,
  faUsers,
  faTrash,
  faMapMarkerAlt,
  faCalendar,
  faArrowRight,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { Routes, Route } from "react-router-dom";
import EventsPage from "./event";
import EventDetails from "./eventDetails";
import Leaderboard from "./leaderboard";
import Register from "./register";
import Sponsor from "./sponsor";

function App() {
  React.useEffect(() => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const toggleMenu = () => {
      navLinks.classList.toggle("active");
    };

    menuToggle?.addEventListener("click", toggleMenu);

    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    return () => {
      menuToggle?.removeEventListener("click", toggleMenu);
    };
  }, []);

  const missionIcons = {
    leaf: faLeaf,
    "shield-alt": faShieldAlt,
    award: faAward,
    users: faUsers,
  };

  const statIcons = {
    trash: faTrash,
    "map-marker-alt": faMapMarkerAlt,
    users: faUsers,
    calendar: faCalendar,
  };

  const socialIcons = {
    "facebook-f": faFacebookF,
    instagram: faInstagram,
    twitter: faTwitter,
    envelope: faEnvelope,
  };

  return (
    <>
      <Routes>
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/sponsor" element={<Sponsor />} />
      </Routes>

      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <a href="/" className="logo">
              <FontAwesomeIcon icon={faLeaf} />
              <span>PureNation</span>
            </a>
            <div className="nav-links" id="navLinks">
              <a href="/" className="nav-link">Home</a>
              <a href="/events.html" className="nav-link">Events</a>
              <a href="/leaderboard.html" className="nav-link">Leaderboard</a>
              <a className="nav-link" href="signin.html">
                <button className="btn-primary">Get Involved</button>
              </a>
            </div>
            <button className="menu-toggle" id="menuToggle">
              <FontAwesomeIcon icon={faBars} />
            </button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1>Let's Make Sri Lanka Clean, Green and Beautiful Together</h1>
            <p>Join our movement to create a cleaner environment through community action and volunteer projects across Sri Lanka.</p>
            <div className="hero-buttons">
              <a href="/events.html" className="btn-primary">Join a Cleanup</a>
              <a href="/sponsor.html" className="btn-outline">Become a Sponsor</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mission">
        <div className="container">
          <div className="section-header">
            <h2>Our Mission</h2>
            <p>Pure Nation is dedicated to making Sri Lanka cleaner, greener, and more beautiful through community action and environmental awareness.</p>
          </div>
          <div className="mission-grid">
            {[
              { icon: "leaf", title: "Clean Environment", desc: "We organize community cleanup events..." },
              { icon: "shield-alt", title: "Environmental Education", desc: "We raise awareness..." },
              { icon: "award", title: "Volunteer Recognition", desc: "We acknowledge and reward..." },
              { icon: "users", title: "Community Building", desc: "We foster a community..." },
            ].map(({ icon, title, desc }, i) => (
              <div className="mission-item" key={i}>
                <div className={`icon-circle icon-${icon}`}>
                  <FontAwesomeIcon icon={missionIcons[icon]} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="section-header">
            <h2>Our Impact So Far</h2>
            <p>Together, we've made significant progress in making Sri Lanka cleaner and more beautiful</p>
          </div>
          <div className="stats-grid">
            {[
              { icon: "trash", number: "15,000+", label: "Kilograms of Waste Collected" },
              { icon: "map-marker-alt", number: "50+", label: "Locations Cleaned" },
              { icon: "users", number: "1,250+", label: "Active Volunteers" },
              { icon: "calendar", number: "150+", label: "Clean-up Events" },
            ].map(({ icon, number, label }, i) => (
              <div className="stat-item" key={i}>
                <div className="stat-icon">
                  <FontAwesomeIcon icon={statIcons[icon]} />
                </div>
                <div className="stat-number">{number}</div>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-events">
        <div className="container">
          <div className="section-header-with-link">
            <div>
              <h2>Featured Cleanup Events</h2>
              <p>Join these upcoming events and make a difference in your community</p>
            </div>
            <a href="/events.html" className="view-all">
              View all events <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
          <div className="events-grid" id="featuredEvents">
            {/* Event cards go here */}
          </div>
        </div>
      </section>

      <section className="leaderboard">
        <div className="container">
          <div className="section-header">
            <h2>Top Volunteers</h2>
            <p>Recognizing the dedication and hard work of our most active volunteers</p>
          </div>
          <div className="leaderboard-container">
            <div className="leaderboard-list" id="leaderboardList">
              {/* Leaderboard data goes here */}
            </div>
            <div className="text-center">
              <a href="/leaderboard.html" className="btn-outline">View Full Leaderboard</a>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <div className="cta-text">
                <h2>Ready to Make a Difference?</h2>
                <p>Join our growing community of volunteers and sponsors who are working together to create a cleaner, greener Sri Lanka.</p>
                <div className="cta-buttons">
                  <a href="/events.html" className="btn-primary">Join as Volunteer</a>
                  <a href="/sponsor.html" className="btn-secondary">Become a Sponsor</a>
                </div>
              </div>
              <div className="cta-stats">
                {[
                  ["1,250+", "Volunteers"],
                  ["150+", "Clean-up Events"],
                  ["75+", "Sponsors"],
                  ["25+", "Locations"],
                ].map(([number, label], i) => (
                  <div className="cta-stat" key={i}>
                    <div className="cta-stat-number">{number}</div>
                    <div className="cta-stat-label">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-info">
              <a href="/" className="logo">
                <FontAwesomeIcon icon={faLeaf} />
                <span>Pure Nation</span>
              </a>
              <p>Working together to create a cleaner, greener Sri Lanka through community action and environmental awareness.</p>
              <div className="social-links">
                {Object.entries(socialIcons).map(([name, icon], i) => (
                  <a key={i} href="#" className="social-link">
                    <FontAwesomeIcon icon={icon} />
                  </a>
                ))}
              </div>
            </div>
            <div className="footer-links">
              <h3>Resources</h3>
              <ul>
                <li><a href="/">How to Volunteer</a></li>
                <li><a href="/">Sponsorship Opportunities</a></li>
                <li><a href="/">Education Materials</a></li>
                <li><a href="/">Waste Management Tips</a></li>
              </ul>
            </div>
            <div className="footer-contact">
              <h3>Contact Us</h3>
              <p>Have questions or suggestions? We'd love to hear from you.</p>
              <form id="contactForm" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email" required />
                <textarea placeholder="Your message" rows="3" required></textarea>
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              &copy; <span id="currentYear"></span> Pure Nation. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
