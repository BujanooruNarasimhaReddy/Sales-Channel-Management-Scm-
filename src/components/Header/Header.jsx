import React, { useEffect, useRef, useState } from 'react';
import prof from '../images/image (1).png';
import '../Header/Header.css';
import blogo from "../images/Bsnllogo.png";
import plogo from "../images/pyrologo.png";
import { getUserurl } from "../../ConfigLoader";
import { logoutAndRedirect } from "../../utils/logout";

function Header({ toggleSidebar, isSidebarOpen, darkMode, toggleDarkMode }) {
  const [Userurl, setUserurl] = useState("");
  useEffect(() => {
    const fetchUserurl = async () => {
      try {
        const url = await getUserurl();
        setUserurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchUserurl();
  }, []);

  const [Hrms, setHrms] = useState("");
  const [Name, setName] = useState("");
  const [ShowPop, setShowPop] = useState(false);
  const submenuRef = useRef(null);
  const iconRef = useRef(null);

  const toggleArrow = () => setShowPop((prev) => !prev);

  const handleClickOutside = (event) => {
    if (
      submenuRef.current &&
      !submenuRef.current.contains(event.target) &&
      iconRef.current &&
      !iconRef.current.contains(event.target)
    ) {
      setShowPop(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const hrmsid = localStorage.getItem("hrmsid");
    const HrmsId = hrmsid ? hrmsid.replace(/"/g, "") : "";
    setHrms(HrmsId);

    const firstName = localStorage.getItem("firstName");
    const FirstName = firstName ? firstName.replace(/"/g, "") : "";
    setName(FirstName);
  }, []);

  const username = localStorage.getItem("username");
  let username1 = '';
  if (username) {
    username1 = username.replace(/"/g, '');
  }

  const Logout = async () => {
    logoutAndRedirect(Userurl, username1);
  };

  return (
    <header className="scm-app-header">
      <div className="scm-header-inner">
        {/* Left: Mobile Toggle & Duo Brand Logos (BSNL | PYRO 3.0) */}
        <div className="scm-header-left">
          {toggleSidebar && (
            <button
              type="button"
              className="scm-header-toggle-btn"
              onClick={toggleSidebar}
              aria-label="Toggle Navigation"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          )}

          <div className="scm-header-brand-wrap">
            <img className="scm-header-brand-bsnl" src={blogo} alt="BSNL Connecting Bharat" />
            <div className="scm-header-brand-divider" />
            <img className="scm-header-brand-pyro" src={plogo} alt="PYRO 3.0 Think Digital" />
          </div>
        </div>

        {/* Center: Sales Channel Management / ChannelPAY (Desktop / Laptop) */}
        <div className="scm-header-center-badge">
          <div className="scm-header-portal-title">
            <span className="scm-portal-blue">Sales Channel Management </span>
            <span className="scm-portal-orange">(SCM)</span>
          </div>
          <div className="scm-header-portal-subtitle">
            <span className="scm-portal-blue">Channel </span>
            <span className="scm-portal-orange">Pay</span>
          </div>
        </div>

        {/* Right: Theme Toggle & User Profile */}
        <div className="scm-header-right">
          {/* Dark / Light Mode Switcher */}
          <button
            type="button"
            className={`scm-theme-toggle-btn ${darkMode ? "dark" : ""}`}
            onClick={toggleDarkMode}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Dark/Light Mode"
          >
            <span className="scm-theme-toggle-icon">{darkMode ? "☀️" : "🌙"}</span>
            <span className="scm-theme-toggle-text">{darkMode ? "Light" : "Dark"}</span>
          </button>

          <div className="scm-profile-wrapper" ref={iconRef}>
            <div
              className={`scm-profile-trigger ${ShowPop ? "scm-profile-active" : ""}`}
              onClick={toggleArrow}
              tabIndex={0}
              role="button"
            >
              <div className="scm-profile-avatar-circle">
                <img className="scm-profile-img" src={prof} alt="User Avatar" />
              </div>
              <div className="scm-profile-details">
                <span className="scm-profile-name">{Name || "User"}</span>
                {Hrms && <span className="scm-profile-hrms-pill">HRMS: {Hrms}</span>}
              </div>
              <svg
                className={`scm-profile-arrow ${ShowPop ? "scm-arrow-up" : ""}`}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>

            {/* Profile Dropdown Menu */}
            {ShowPop && (
              <div className="scm-profile-dropdown" ref={submenuRef}>
                <div className="scm-dropdown-user-header">
                  <div className="scm-dropdown-avatar">
                    <img src={prof} alt="User Profile" />
                  </div>
                  <div className="scm-dropdown-user-info">
                    <div className="scm-dropdown-name">{Name || "User"}</div>
                    {Hrms && <div className="scm-dropdown-hrms">HRMS ID: {Hrms}</div>}
                  </div>
                </div>

                <div className="scm-dropdown-divider" />

                <ul className="scm-dropdown-nav">
                  <li>
                    <a className="scm-dropdown-nav-item" href="/ChangePassword">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                      <span>Change Password</span>
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={Logout}
                      className="scm-dropdown-nav-item scm-dropdown-logout-item"
                    >
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      <span>Logout</span>
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;