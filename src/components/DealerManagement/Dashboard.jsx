import React, { useState, useEffect } from 'react';
import Bsnllogo from '../images/Bsnllogo.png';
import './Dashboard.css';

function Dashboard() {
  const [name, setName] = useState("");

  useEffect(() => {
    const firstName = localStorage.getItem("firstName");
    const cleanedName = firstName ? firstName.replace(/"/g, "") : "";
    setName(cleanedName);
  }, []);

  return (
    <div className="scm-home-container">
      {/* Modern BSNL SCM Full Page Cover Card */}
      <div className="scm-home-hero-card">
        {/* Left Column: Official Portal Badge & Dual-Color Welcome Greeting */}
        <div className="scm-home-hero-left">
          <div className="scm-home-pill-badge">
            <span className="scm-home-pill-dot" />
            <span className="scm-home-pill-text">BSNL OFFICIAL PORTAL</span>
          </div>

          <h1 className="scm-home-hero-title">
            <span className="scm-title-navy">
              Hello {name || "NarasimhaReddy"} <span className="scm-home-wave-emoji">👋</span>
            </span>
            <br />
            <span className="scm-title-navy">Welcome To </span>
            <span className="scm-title-orange">Sales Channel Management (SCM)</span>
          </h1>
        </div>

        {/* Right Column: Hero Graphic with Ambient Peach/Orange Glow */}
        <div className="scm-home-hero-right">
          <div className="scm-home-glow-circle" />
          <img
            src={Bsnllogo}
            alt="BSNL Connecting Bharat"
            className="scm-home-hero-graphic"
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
