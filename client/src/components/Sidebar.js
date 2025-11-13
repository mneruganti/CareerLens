import React from "react";

const Sidebar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { name: "Dashboard", emoji: "📊" },
    { name: "Profile and Resume", emoji: "👤" },
    { name: "Job Matches", emoji: "💼" },
    { name: "Skill Gap", emoji: "🧩" },
  ];

  return (
    <div className="sidebar">
      {tabs.map((tab) => (
        <button
          key={tab.name}
          className={`sidebar-btn ${activeTab === tab.name ? "active" : ""}`}
          onClick={() => setActiveTab(tab.name)}
        >
          <span className="emoji">{tab.emoji}</span>
          {tab.name}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;
