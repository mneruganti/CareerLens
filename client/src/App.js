import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="app-container">
      <header className="app-header">Career Lens AI</header>
      <div className="main-container">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <Content activeTab={activeTab} />
      </div>
    </div>
  );
}

export default App;
