import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

// Sample event data (import or fetch from API in real app)
const extendedEventData = {
  1: {
    id: 1,
    title: "Colombo Beach Cleanup",
    date: "2023-06-15",
    time: "9:00 AM",
    endTime: "1:00 PM",
    location: "Mount Lavinia Beach",
    address: "Gold Coast Beach Road, Mount Lavinia, Colombo",
    description:
      "Join us for a community cleanup at one of Colombo's most popular beaches. Help remove plastic waste and learn about marine conservation. We'll be focusing on removing plastic bottles, bags, and other debris that harm marine life and pollute our beautiful coastline.\n\nThis event is suitable for volunteers of all ages, and families are welcome. We'll provide all necessary equipment including gloves, bags, and cleaning tools, but feel free to bring your own reusable water bottle.",
    image: "./ColomboBeachCleanup.jpg",
    status: "active",
    tags: ["Beach", "Plastic", "Community"],
    volunteersJoined: 45,
    volunteersNeeded: 60,
    sponsor: "Blue Ocean Alliance",
    equipment: ["Gloves", "Trash bags", "Water", "Sunscreen", "Hat"],
    schedule: [
      { time: "8:30 AM", activity: "Registration & Equipment Distribution" },
      { time: "9:00 AM", activity: "Welcome & Safety Briefing" },
      { time: "9:15 AM", activity: "Cleanup Begins" },
      { time: "11:00 AM", activity: "Refreshment Break" },
      { time: "11:30 AM", activity: "Continue Cleanup" },
      { time: "12:45 PM", activity: "Waste Sorting & Environmental Talk" },
      { time: "1:00 PM", activity: "Closing & Group Photo" },
    ],
    volunteers: [
      { name: "Sanjana Perera", avatar: "https://i.pravatar.cc/150?img=1" },
      { name: "Asanka Fernando", avatar: "https://i.pravatar.cc/150?img=2" },
      { name: "Dinesha Silva", avatar: "https://i.pravatar.cc/150?img=3" },
      { name: "Malik Jayawardena", avatar: "https://i.pravatar.cc/150?img=4" },
    ],
    organizer: {
      name: "Chaminda Rajakaruna",
      avatar: "https://i.pravatar.cc/150?img=22",
      title: "Environmental Officer",
    },
  },
  2: {
    id: 2,
    title: "Kandy Forest Restoration",
    date: "2023-06-22",
    time: "8:30 AM",
    endTime: "2:00 PM",
    location: "Udawatta Kele Sanctuary",
    address: "Udawatta Kele Sanctuary, Kandy",
    description:
      "Help us plant native trees and restore the forest ecosystem in this ancient sanctuary. Equipment and saplings will be provided.\n\nUdawatta Kele Sanctuary is a historic forest reserve that serves as the green lung of Kandy city. This reforestation effort aims to restore areas affected by invasive species and enhance biodiversity in this important ecosystem.\n\nOur experts will guide you in proper tree planting techniques and share knowledge about native plant species. This is a great opportunity to contribute to Sri Lanka's forest conservation efforts.",
    image: "./KandyForestRestoration.jpg",
    status: "active",
    tags: ["Forest", "Planting", "Conservation"],
    volunteersJoined: 28,
    volunteersNeeded: 40,
    sponsor: "Green Earth Foundation",
    equipment: ["Gloves", "Water", "Comfortable shoes", "Hat", "Insect repellent"],
    schedule: [
      { time: "8:00 AM", activity: "Registration" },
      { time: "8:30 AM", activity: "Introduction & Site Orientation" },
      { time: "9:00 AM", activity: "Tree Planting Workshop" },
      { time: "10:00 AM", activity: "Planting Activities Begin" },
      { time: "12:00 PM", activity: "Lunch Break" },
      { time: "1:00 PM", activity: "Continue Planting & Site Maintenance" },
      { time: "1:45 PM", activity: "Discussion on Forest Conservation" },
      { time: "2:00 PM", activity: "Closing Ceremony" },
    ],
    volunteers: [
      { name: "Ishara Gunasekara", avatar: "https://i.pravatar.cc/150?img=5" },
      { name: "Dilshan Perera", avatar: "https://i.pravatar.cc/150?img=6" },
      { name: "Kumari Bandara", avatar: "https://i.pravatar.cc/150?img=7" },
    ],
    organizer: {
      name: "Dr. Anura Sathurusinghe",
      avatar: "https://i.pravatar.cc/150?img=23",
      title: "Forest Conservation Specialist",
    },
  },
};

const EventDetails = () => {
  const { id } = useParams();
  const event = extendedEventData[id] || extendedEventData[1];

  useEffect(() => {
    document.title = `${event.title} - Pure Nation`;
  }, [event.title]);

  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const progressPercent = Math.round(
    (event.volunteersJoined / event.volunteersNeeded) * 100
  );

  return (
    <section className="event-details-section">
      <div className="container">
        <div className="event-details-grid">
          {/* Main Content */}
          <div className="event-main-content">
            <h1 className="heading-lg">{event.title}</h1>
            <div className="event-tags" style={{ margin: "1rem 0" }}>
              {event.tags.map((tag) => (
                <span className="event-tag" key={tag}>
                  {tag}
                </span>
              ))}
              {event.status === "active" ? (
                <span
                  className="event-tag status-active"
                  style={{ backgroundColor: "var(--secondary)", color: "white" }}
                >
                  Active
                </span>
              ) : (
                <span
                  className="event-tag status-completed"
                  style={{ backgroundColor: "var(--muted)", color: "var(--text-light)" }}
                >
                  Completed
                </span>
              )}
            </div>
            <img src={event.image} alt={event.title} className="event-image-large" />

            <div className="event-meta-grid">
              <div className="meta-item">
                <i className="fas fa-calendar"></i>
                <span>{formattedDate}</span>
              </div>
              <div className="meta-item">
                <i className="fas fa-clock"></i>
                <span>
                  {event.time} - {event.endTime}
                </span>
              </div>
              <div className="meta-item">
                <i className="fas fa-map-marker-alt"></i>
                <span>{event.location}</span>
              </div>
              <div className="meta-item">
                <i className="fas fa-users"></i>
                <span>
                  {event.volunteersJoined}/{event.volunteersNeeded} Volunteers
                </span>
              </div>
            </div>

            <div className="event-description">
              <h2 className="heading-md">About This Event</h2>
              <p style={{ whiteSpace: "pre-line", marginTop: "0.75rem" }}>
                {event.description}
              </p>
            </div>

            <div className="sidebar-card" style={{ marginTop: "2rem" }}>
              <h2 className="heading-md">Event Schedule</h2>
              <div className="timeline" style={{ marginTop: "1.5rem" }}>
                {event.schedule.map((item, idx) => (
                  <div className="timeline-item" key={idx}>
                    <div className="timeline-time">{item.time}</div>
                    <div className="timeline-text">{item.activity}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="event-sidebar">
            <div className="sidebar-card">
              <h3>Registration</h3>
              <div className="volunteer-progress" style={{ marginBottom: "1rem" }}>
                <div className="progress-header">
                  <span>
                    <i className="fas fa-users"></i> Volunteers
                  </span>
                  <span>
                    {event.volunteersJoined}/{event.volunteersNeeded}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>
              {event.status === "active" ? (
                <button className="btn-primary" style={{ width: "100%" }}>
                  Join This Event
                </button>
              ) : (
                <button
                  className="btn-primary"
                  style={{ width: "100%", opacity: 0.7 }}
                  disabled
                >
                  Event Completed
                </button>
              )}
              <div className="card-divider"></div>
              <h3>Organizer</h3>
              <div className="volunteer-item" style={{ marginBottom: 0 }}>
                <img
                  src={event.organizer.avatar}
                  alt={event.organizer.name}
                  className="volunteer-avatar"
                />
                <div>
                  <div>{event.organizer.name}</div>
                  <small style={{ color: "var(--text-light)" }}>
                    {event.organizer.title}
                  </small>
                </div>
              </div>
              {event.sponsor && (
                <>
                  <div className="card-divider"></div>
                  <div style={{ fontSize: "0.875rem" }}>
                    <strong>Sponsored by:</strong> {event.sponsor}
                  </div>
                </>
              )}
            </div>

            <div className="sidebar-card">
              <h3>Location</h3>
              <div className="map-container">
                <img src="./Map.jpg" alt="Map" />
              </div>
              <p style={{ fontSize: "0.875rem", marginBottom: "1rem" }}>
                {event.address}
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(event.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ width: "100%", textAlign: "center" }}
              >
                <i className="fas fa-directions"></i> Get Directions
              </a>
            </div>

            <div className="sidebar-card">
              <h3>What to Bring</h3>
              <div className="equipment-list">
                {event.equipment.map((item, idx) => (
                  <div className="form-check" key={idx}>
                    <input type="checkbox" className="form-check-input" />
                    <label className="form-check-label">{item}</label>
                  </div>
                ))}
              </div>
            </div>

            <div className="sidebar-card">
              <h3>Volunteers ({event.volunteers.length})</h3>
              <div className="volunteer-list">
                {event.volunteers.map((volunteer, idx) => (
                  <div className="volunteer-item" key={idx}>
                    <img
                      src={volunteer.avatar}
                      alt={volunteer.name}
                      className="volunteer-avatar"
                    />
                    <div>{volunteer.name}</div>
                  </div>
                ))}
              </div>
              {event.volunteers.length > 3 && (
                <div style={{ textAlign: "center", marginTop: "0.5rem" }}>
                  <a href="#" className="view-all">
                    View all volunteers
                  </a>
                </div>
              )}
            </div>

            <div className="sidebar-card">
              <h3>Share This Event</h3>
              <div
                className="social-links"
                style={{ justifyContent: "center", marginTop: "0.5rem" }}
              >
                <a href="#" className="social-link">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="social-link">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="social-link">
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a href="#" className="social-link">
                  <i className="fas fa-envelope"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;
