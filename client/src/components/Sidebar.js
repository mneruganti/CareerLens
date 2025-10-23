import React from "react";

const Sidebar = ({ activeTab, setActiveTab }) => {
  const tabs = ["Dashboard", "Profile and Resume", "Job Matches", "Skill Gap"];

  return (
    <div className="sidebar">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`sidebar-btn ${activeTab === tab ? "active" : ""}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;
