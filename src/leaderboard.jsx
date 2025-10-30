import React, { useState } from "react";

// Data for leaderboards
const allTimeData = [
  {
    id: 6,
    name: "Dilshan Perera",
    avatar: "https://i.pravatar.cc/150?img=6",
    eventsParticipated: 14,
    hoursContributed: 56,
    points: 2750,
    achievements: ["Beach Cleanup Pro", "Tree Planter", "Community Leader"],
  },
  {
    id: 7,
    name: "Kumari Bandara",
    avatar: "https://i.pravatar.cc/150?img=7",
    eventsParticipated: 13,
    hoursContributed: 52,
    points: 2590,
    achievements: ["River Guardian", "Waste Warrior"],
  },
  {
    id: 8,
    name: "Rajitha De Silva",
    avatar: "https://i.pravatar.cc/150?img=8",
    eventsParticipated: 12,
    hoursContributed: 48,
    points: 2420,
    achievements: ["Plastic Fighter", "Ocean Friend"],
  },
  {
    id: 9,
    name: "Nilmini Fernando",
    avatar: "https://i.pravatar.cc/150?img=9",
    eventsParticipated: 11,
    hoursContributed: 44,
    points: 2280,
    achievements: ["Earth Defender", "Wildlife Protector"],
  },
  {
    id: 10,
    name: "Chathura Mendis",
    avatar: "https://i.pravatar.cc/150?img=10",
    eventsParticipated: 10,
    hoursContributed: 40,
    points: 2150,
    achievements: ["Urban Cleaner", "Environmental Educator"],
  },
  {
    id: 11,
    name: "Anoma Jayasinghe",
    avatar: "https://i.pravatar.cc/150?img=11",
    eventsParticipated: 9,
    hoursContributed: 36,
    points: 1950,
    achievements: ["Recycling Champion"],
  },
  {
    id: 12,
    name: "Nuwan Rajakaruna",
    avatar: "https://i.pravatar.cc/150?img=12",
    eventsParticipated: 8,
    hoursContributed: 32,
    points: 1780,
    achievements: ["Forest Guardian"],
  },
  {
    id: 13,
    name: "Samanthi Perera",
    avatar: "https://i.pravatar.cc/150?img=13",
    eventsParticipated: 7,
    hoursContributed: 28,
    points: 1630,
    achievements: ["Youth Mentor"],
  },
  {
    id: 14,
    name: "Lasith Malinga",
    avatar: "https://i.pravatar.cc/150?img=14",
    eventsParticipated: 6,
    hoursContributed: 24,
    points: 1450,
    achievements: ["Beach Cleaner"],
  },
  {
    id: 15,
    name: "Priyanka Bandara",
    avatar: "https://i.pravatar.cc/150?img=15",
    eventsParticipated: 5,
    hoursContributed: 20,
    points: 1280,
    achievements: ["Nature Ambassador"],
  },
];

const monthlyData = [
  {
    id: 8,
    name: "Rajitha De Silva",
    avatar: "https://i.pravatar.cc/150?img=8",
    eventsParticipated: 5,
    hoursContributed: 20,
    points: 980,
    achievements: ["Plastic Fighter", "Ocean Friend"],
  },
  {
    id: 3,
    name: "Dinesha Silva",
    avatar: "https://i.pravatar.cc/150?img=3",
    eventsParticipated: 4,
    hoursContributed: 16,
    points: 890,
    achievements: ["Forest Guardian", "Tree Planter"],
  },
  {
    id: 12,
    name: "Nuwan Rajakaruna",
    avatar: "https://i.pravatar.cc/150?img=12",
    eventsParticipated: 4,
    hoursContributed: 16,
    points: 850,
    achievements: ["Forest Guardian"],
  },
  {
    id: 5,
    name: "Ishara Gunasekara",
    avatar: "https://i.pravatar.cc/150?img=5",
    eventsParticipated: 3,
    hoursContributed: 12,
    points: 720,
    achievements: ["Beach Cleanup Pro", "Waste Warrior"],
  },
  {
    id: 1,
    name: "Sanjana Perera",
    avatar: "https://i.pravatar.cc/150?img=1",
    eventsParticipated: 3,
    hoursContributed: 12,
    points: 680,
    achievements: ["Community Leader", "Environmental Educator"],
  },
];

const weeklyData = [
  {
    id: 12,
    name: "Nuwan Rajakaruna",
    avatar: "https://i.pravatar.cc/150?img=12",
    eventsParticipated: 2,
    hoursContributed: 8,
    points: 420,
    achievements: ["Forest Guardian"],
  },
  {
    id: 7,
    name: "Kumari Bandara",
    avatar: "https://i.pravatar.cc/150?img=7",
    eventsParticipated: 2,
    hoursContributed: 8,
    points: 400,
    achievements: ["River Guardian", "Waste Warrior"],
  },
  {
    id: 8,
    name: "Rajitha De Silva",
    avatar: "https://i.pravatar.cc/150?img=8",
    eventsParticipated: 2,
    hoursContributed: 8,
    points: 380,
    achievements: ["Plastic Fighter", "Ocean Friend"],
  },
  {
    id: 2,
    name: "Asanka Fernando",
    avatar: "https://i.pravatar.cc/150?img=2",
    eventsParticipated: 1,
    hoursContributed: 4,
    points: 250,
    achievements: ["Wildlife Protector", "Earth Defender"],
  },
  {
    id: 14,
    name: "Lasith Malinga",
    avatar: "https://i.pravatar.cc/150?img=14",
    eventsParticipated: 1,
    hoursContributed: 4,
    points: 230,
    achievements: ["Beach Cleaner"],
  },
];

// Helper to get icon for achievement
const getAchievementIcon = (achievement) => {
  if (achievement.includes("Beach")) return "water";
  if (achievement.includes("Tree") || achievement.includes("Forest")) return "tree";
  if (achievement.includes("Community") || achievement.includes("Youth")) return "users";
  if (achievement.includes("River") || achievement.includes("Ocean") || achievement.includes("Water")) return "water";
  if (achievement.includes("Waste") || achievement.includes("Plastic") || achievement.includes("Recycling")) return "recycle";
  if (achievement.includes("Earth") || achievement.includes("Nature") || achievement.includes("Wildlife")) return "globe";
  if (achievement.includes("Education") || achievement.includes("Mentor")) return "book";
  return "trophy";
};

const tabOptions = [
  { label: "All Time", id: "all-time", data: allTimeData },
  { label: "This Month", id: "monthly", data: monthlyData },
  { label: "This Week", id: "weekly", data: weeklyData },
];

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState("all-time");

  const currentTab = tabOptions.find((tab) => tab.id === activeTab);
  const data = currentTab.data;

  return (
    <section className="leaderboard-page" style={{ padding: "3rem 0" }}>
      <div className="container">
        <div className="leaderboard-tabs" style={{ display: "flex", borderBottom: "1px solid var(--border)", marginBottom: "2rem" }}>
          {tabOptions.map((tab) => (
            <div
              key={tab.id}
              className={`leaderboard-tab${tab.id === activeTab ? " active" : ""}`}
              style={{
                padding: "1rem 2rem",
                cursor: "pointer",
                borderBottom: tab.id === activeTab ? "2px solid var(--primary)" : "2px solid transparent",
                color: tab.id === activeTab ? "var(--primary)" : undefined,
                fontWeight: tab.id === activeTab ? 500 : undefined,
              }}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </div>
          ))}
        </div>

        <div className="full-leaderboard" style={{ display: "grid", gap: "1rem" }}>
          {data.map((volunteer, index) => {
            // Badge class for top 3
            let badgeClass = "";
            if (index === 0) badgeClass = "badge-gold";
            else if (index === 1) badgeClass = "badge-silver";
            else if (index === 2) badgeClass = "badge-bronze";

            // Rank icon
            let rankDisplay = <span>{index + 1}</span>;
            if (index === 0)
              rankDisplay = <i className="fas fa-trophy" style={{ color: "#fbbf24" }}></i>;
            else if (index === 1)
              rankDisplay = <i className="fas fa-medal" style={{ color: "#94a3b8" }}></i>;
            else if (index === 2)
              rankDisplay = <i className="fas fa-medal" style={{ color: "#b45309" }}></i>;

            return (
              <div
                className={`leaderboard-row rank-${index + 1}`}
                key={volunteer.id}
                style={{
                  background:
                    index === 0
                      ? "rgba(251, 191, 36, 0.1)"
                      : index === 1
                      ? "rgba(148, 163, 184, 0.1)"
                      : index === 2
                      ? "rgba(180, 83, 9, 0.1)"
                      : "var(--card)",
                  borderRadius: "0.5rem",
                  overflow: "hidden",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                }}
              >
                <div className="leaderboard-item" style={{ display: "flex", alignItems: "center", padding: "1rem" }}>
                  <div className="leaderboard-rank" style={{ width: 40, textAlign: "center", fontSize: "1.5rem" }}>
                    {rankDisplay}
                  </div>
                  <div className="leaderboard-avatar" style={{ margin: "0 1rem" }}>
                    <img
                      src={volunteer.avatar}
                      alt={volunteer.name}
                      style={{ width: 48, height: 48, borderRadius: "50%" }}
                    />
                  </div>
                  <div className="leaderboard-info" style={{ flex: 1 }}>
                    <div className="leaderboard-name" style={{ fontWeight: 500, fontSize: "1.1rem" }}>
                      {volunteer.name}
                    </div>
                    <div className="leaderboard-stats" style={{ color: "var(--text-light)", fontSize: "0.95rem" }}>
                      {volunteer.eventsParticipated} events • {volunteer.hoursContributed} hours
                    </div>
                  </div>
                  <div className="leaderboard-points" style={{ textAlign: "right" }}>
                    <div className="points-value" style={{ fontWeight: 700, fontSize: "1.25rem" }}>
                      {volunteer.points.toLocaleString()}
                    </div>
                    <div className="points-label" style={{ color: "var(--text-light)", fontSize: "0.85rem" }}>
                      points
                    </div>
                  </div>
                </div>
                {volunteer.achievements && volunteer.achievements.length > 0 && (
                  <div className="user-achievements" style={{ padding: "0 1rem 1rem 1rem", display: "flex", flexWrap: "wrap" }}>
                    {volunteer.achievements.map((achievement, i) => (
                      <span
                        className={`achievement-badge ${badgeClass}`}
                        key={i}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          padding: "0.25rem 0.5rem",
                          marginRight: "0.5rem",
                          marginBottom: "0.5rem",
                          borderRadius: 9999,
                          fontSize: "0.75rem",
                          color: "var(--card)",
                          background:
                            badgeClass === "badge-gold"
                              ? "#fbbf24"
                              : badgeClass === "badge-silver"
                              ? "#94a3b8"
                              : badgeClass === "badge-bronze"
                              ? "#b45309"
                              : "var(--text-light)",
                        }}
                      >
                        <i className={`fas fa-${getAchievementIcon(achievement)}`} style={{ marginRight: 4 }}></i>
                        {achievement}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Leaderboard;
