import React from "react";
import ProfileAndResume from "./ProfileAndResume";
import JobList from "./JobList";

const Content = ({ activeTab }) => {
    return (
        <div className="content-box">
            {activeTab === "Profile and Resume" ? (
                <ProfileAndResume />
            ) : activeTab === "Dashboard" ? (
                <JobList />
            ) : (
                <>
                    <h2>{activeTab}</h2>
                    <div className="placeholder">
                        <p>{activeTab} content coming soon...</p>
                    </div>
                </>
            )}
        </div>
    );
};

export default Content;