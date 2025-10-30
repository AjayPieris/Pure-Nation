import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLeaf, faBars, faCalendar, faMapMarkerAlt, faUsers, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons';


// Sample base events data (you can replace with props or API fetch)
const extraEvents = [
  {
    id: 5,
    title: "Sigiriya Area Restoration",
    date: "2025-06-03",
    time: "8:00 AM",
    location: "Sigiriya",
    description: "Help us clean the surrounding areas of this historic site and preserve its natural beauty.",
    image: "./SigiriyaAreaRestoration.jpg",
    status: "completed",
    tags: ["Historical", "Tourism", "Conservation"],
    volunteersJoined: 22,
    volunteersNeeded: 40,
    sponsor: "Heritage Conservation Trust"
  },
  {
    id: 6,
    title: "Trincomalee Beach Cleanup",
    date: "2025-06-18",
    time: "7:30 AM",
    location: "Trincomalee",
    description: "Join us at one of Sri Lanka's most beautiful beaches to remove plastic waste and debris.",
    image: "./TrincomaleeBeachCleanup.jpg",
    status: "active",
    tags: ["Beach", "Plastic", "Marine"],
    volunteersJoined: 15,
    volunteersNeeded: 35,
    sponsor: "Ocean Savers"
  },
  {
    id: 7,
    title: "Nuwara Eliya Park Renewal",
    date: "2025-05-30",
    time: "9:00 AM",
    location: "Nuwara Eliya",
    description: "Help us clean and renew Victoria Park, one of the most visited attractions in Nuwara Eliya.",
    image: "./NuwaraEliyaParkRenewal.jpg",
    status: "completed",
    tags: ["Park", "Urban", "Tourism"],
    volunteersJoined: 40,
    volunteersNeeded: 40,
    sponsor: "City Beautification Committee"
  },
  {
    id: 8,
    title: "Batticaloa Lagoon Cleanup",
    date: "2023-06-25",
    time: "8:00 AM",
    location: "Batticaloa",
    description: "Join our efforts to clean up the Batticaloa Lagoon and protect this vital ecosystem.",
    image: "./BatticaloaLagoonCleanup.jpg",
    status: "active",
    tags: ["Lagoon", "Water", "Ecosystem"],
    volunteersJoined: 12,
    volunteersNeeded: 30,
    sponsor: "Srilanka Save"
  }
];

export default function EventsPage() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [filteredEvents, setFilteredEvents] = useState(extraEvents);

  useEffect(() => {
    const filterEvents = () => {
      const lowerSearch = search.toLowerCase();
      const lowerLocation = location.toLowerCase();
      const lowerType = type.toLowerCase();
      const lowerStatus = status.toLowerCase();

      const result = extraEvents.filter(event => {
        const matchesSearch =
          event.title.toLowerCase().includes(lowerSearch) ||
          event.description.toLowerCase().includes(lowerSearch) ||
          event.location.toLowerCase().includes(lowerSearch);

        const matchesLocation = location === '' || event.location.toLowerCase().includes(lowerLocation);
        const matchesType = type === '' || event.tags.some(tag => tag.toLowerCase() === lowerType);
        const matchesStatus = status === '' || event.status.toLowerCase() === lowerStatus;

        return matchesSearch && matchesLocation && matchesType && matchesStatus;
      });

      setFilteredEvents(result);
    };

    filterEvents();
  }, [search, location, type, status]);

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <a href="/" className="logo">
              <FontAwesomeIcon icon={faLeaf} />
              <span>Pure Nation</span>
            </a>
            <div className="nav-links">
              <a href="/" className="nav-link">Home</a>
              <a href="/events" className="nav-link">Events</a>
              <a href="/leaderboard" className="nav-link">Leaderboard</a>
              <a href="/" className="btn-primary">Get Involved</a>
            </div>
            <button className="menu-toggle">
              <FontAwesomeIcon icon={faBars} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" style={{ padding: '5rem 0' }}>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1>Cleanup Events</h1>
            <p>Find and join cleanup initiatives happening across Sri Lanka</p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="filter-section">
        <div className="container">
          <div className="filter-container">
            <div className="search-box">
              <input
                type="text"
                className="search-input"
                placeholder="Search events..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select className="filter-dropdown" onChange={(e) => setLocation(e.target.value)}>
              <option value="">All Locations</option>
              <option value="Colombo">Colombo</option>
              <option value="Kandy">Kandy</option>
              <option value="Galle">Galle</option>
              <option value="Negombo">Negombo</option>
            </select>
            <select className="filter-dropdown" onChange={(e) => setType(e.target.value)}>
              <option value="">All Types</option>
              <option value="Beach">Beach</option>
              <option value="Forest">Forest</option>
              <option value="River">River</option>
              <option value="Urban">Urban</option>
            </select>
            <select className="filter-dropdown" onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="events-list">
        <div className="container">
          <div className="events-grid">
            {filteredEvents.length === 0 ? (
              <p className="text-center" style={{ gridColumn: '1 / -1' }}>
                No events found matching your criteria.
              </p>
            ) : (
              filteredEvents.map(event => {
                const progressPercent = (event.volunteersJoined / event.volunteersNeeded) * 100;
                const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                });

                return (
                  <div className="event-card" key={event.id}>
                    <div className="event-image">
                      <img src={event.image} alt={event.title} />
                      <div className={`event-status status-${event.status}`}>
                        {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      </div>
                    </div>
                    <div className="event-content">
                      <div className="event-tags">
                        {event.tags.map((tag, idx) => (
                          <span key={idx} className="event-tag">{tag}</span>
                        ))}
                      </div>
                      <h3 className="event-title">{event.title}</h3>
                      <div className="event-meta">
                        <FontAwesomeIcon icon={faCalendar} />
                        <span>{formattedDate} • {event.time}</span>
                      </div>
                      <div className="event-meta">
                        <FontAwesomeIcon icon={faMapMarkerAlt} />
                        <span>{event.location}</span>
                      </div>
                      <p className="event-description">{event.description}</p>
                      <div className="volunteer-progress">
                        <div className="progress-header">
                          <span><FontAwesomeIcon icon={faUsers} /> Volunteers</span>
                          <span>{event.volunteersJoined}/{event.volunteersNeeded}</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
                        </div>
                      </div>
                      {event.sponsor && (
                        <div className="event-sponsor">Sponsored by <span>{event.sponsor}</span></div>
                      )}
                      <a href={`/event-details/${event.id}`} className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                        {event.status === 'completed' ? 'View Details' : 'Join Cleanup'}
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Static Pagination */}
          <div className="pagination">
            <a href="#" className="page-link active">1</a>
            <a href="#" className="page-link">2</a>
            <a href="#" className="page-link">3</a>
            <a href="#" className="page-link"><FontAwesomeIcon icon={faChevronRight} /></a>
          </div>
        </div>
      </section>

      {/* Footer */}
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
                <a href="#" className="social-link"><FontAwesomeIcon icon={faFacebookF} /></a>
                <a href="#" className="social-link"><FontAwesomeIcon icon={faInstagram} /></a>
                <a href="#" className="social-link"><FontAwesomeIcon icon={faTwitter} /></a>
                <a href="#" className="social-link"><FontAwesomeIcon icon={faLeaf} /></a>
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
              <form>
                <input type="email" placeholder="Your email" required />
                <textarea placeholder="Your message" rows="3" required></textarea>
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Pure Nation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
