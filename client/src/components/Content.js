import React from "react";

const Content = ({ activeTab }) => {
  return (
    <div className="content-box">
      <h2>{activeTab}</h2>
      <div className="placeholder">
        <p>{activeTab} content coming soon...</p>
      </div>
    </div>
  );
};

export default Content;
