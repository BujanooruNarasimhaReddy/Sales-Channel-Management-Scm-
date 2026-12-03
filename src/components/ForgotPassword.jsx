import React, { useState, useEffect } from "react";
import { getUserurl, getbaseurlotp } from "../ConfigLoader";
import './LoginPage/Ctopuplogin.css';
import './ForgotPassword.css';
import image1 from './images/pyrologo.png';
import Bimage from './images/Bsnllogo.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [Userurl, setUserurl] = useState("");
  const [baseurlotp, setbaseurlotp] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("scm_theme") === "dark";
  });

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("scm_theme", next ? "dark" : "light");
      return next;
    });
  };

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

  useEffect(() => {
    const fetchbaseurlotp = async () => {
      try {
        const url = await getbaseurlotp();
        setbaseurlotp(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchbaseurlotp();
  }, []);

  const [errors, setErrors] = useState({});
  const [hrmsId, sethrmsId] = useState("");
  const [username, setUsername] = useState("");
  const [msisdn, setMsisdn] = useState("");
  const [otppop, setOtppop] = useState(false);
  const [otpmessage, setOtpMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpValidated, setOtpValidated] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showCard, setShowCard] = useState(true);
  const [showCard1, setShowCard1] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [showPopup2, setShowPopup2] = useState(false);
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const [passwordError, setPasswordError] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);

  const mobileNumber = localStorage.getItem("msisdn")?.replace(/"/g, "") || "";
  const last4Digits = msisdn.slice(-4);
  const maskedNumber = last4Digits.padStart(msisdn.length, "*");

  useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const newErrors = {};
    if (!hrmsId.trim()) newErrors.hrmsId = "Hrms Id is required";
    if (!username.trim()) newErrors.username = "Username is required";
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      await validateUser();
    }
  };

  const ResendOtp = () => {
    setTimerActive(true);
    setSeconds(60);
    generateOTP(msisdn);
    setMessage("");
    setShowPopup(true);
    setOtp("");
    setOtppop(false);
    setOtpMessage("");
  };

  const validateUser = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hrmsId, username }),
    };

    try {
      const response = await fetch(
        `${Userurl}/ctopup-user-api/forgetPassword?hrmsId=${hrmsId}&username=${username}`,
        OPTIONS
      );
      const data = await response.json();
      setIsSubmitting(false);
      if (data.status === 200) {
        setMsisdn(data.data.mobileNumber);
        generateOTP(data.data.mobileNumber);
      } else {
        setShowPopup1(true);
        setMessage(data.message);
      }
    } catch (error) {
      setIsSubmitting(false);
      console.error("Error fetching data:", error);
    }
  };

  const generateOTP = async (msisdnNum) => {
    const OTP_OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        msisdn: msisdnNum,
        operation: "10069",
        topic: "forgot_Password",
      }),
    };
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/sendOtp`,
        OTP_OPTIONS
      );
      const data = await response.json();
      setIsSubmitting(false);
      if (data.status === 200) {
        setShowPopup(true);
        setTimerActive(true);
      } else {
        setMessage(data.message);
        setOtp("");
        setShowPopup(false);
      }
    } catch (error) {
      setIsSubmitting(false);
      console.error("Error generating OTP:", error);
    }
  };

  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${msisdn}`,
        OPTIONS
      );
      const data = await response.json();
      setOtpMessage(data.message);
      if (data.status === 200) {
        setShowPopup(false);
        setShowCard1(true);
        setShowCard(false);
        setOtpValidated(true);
        setOtpMessage(data.message);
        setOtp("");
      } else {
        setOtppop(true);
        setOtp("");
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
    }
  };

  const changePassword = async (event) => {
    if (event && event.preventDefault) event.preventDefault();
    const newErrors = {};
    if (!newPassword.trim()) newErrors.newPassword = "New password is required";
    if (!confirmPassword.trim())
      newErrors.confirmPassword = "Confirm password is required";
    setErrors(newErrors);

    if (
      newPassword.trim() &&
      confirmPassword.trim() &&
      newPassword === confirmPassword
    ) {
      const capitalLetter = /[A-Z]/;
      const number = /[0-9]/;
      const specialSymbol = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;
      const hasCapital = capitalLetter.test(newPassword);
      const hasNumber = number.test(newPassword);
      const hasSpecial = specialSymbol.test(newPassword);
      const hasMinLength = newPassword.length >= 8;

      if (hasCapital && hasNumber && hasSpecial && hasMinLength) {
        setIsSubmitting(true);
        const OPTIONS = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            operation: "forget_password",
            newPassword: newPassword,
            hrmsId,
            username,
          }),
        };
        try {
          const response = await fetch(
            `${Userurl}/ctopup-user-api/changePassword`,
            OPTIONS
          );
          const data = await response.json();
          setIsSubmitting(false);
          setMessage(data.message);
          if (data.status === 200) {
            setShowPopup1(true);
          } else {
            setShowPopup2(true);
          }
        } catch (error) {
          setIsSubmitting(false);
          console.error("Error changing password:", error);
        }
      } else {
        setPasswordError({
          newPassword:
            (!hasCapital ? "At least one uppercase letter (A-Z). " : "") +
            (!hasNumber ? "At least one number (0-9). " : "") +
            (!hasSpecial ? "At least one special character (!@#$%^&*). " : "") +
            (!hasMinLength ? "At least 8 characters long. " : ""),
          confirmPassword: "",
        });
      }
    } else {
      setPasswordError({
        newPassword: "",
        confirmPassword: "New password and confirm password do not match.",
      });
    }
  };

  const handleCancelPopup = () => {
    window.location.reload();
  };

  const handleOtpChange = (e) => {
    const { value } = e.target;
    const processedValue = value.replace(/\D/g, "").slice(0, 8);
    setOtp(processedValue);
  };

  const handleClosePopup = () => {
    if (otp !== "") {
      fetchValidateOtp();
      setMessage("");
    } else {
      setMessage("Otp is required");
      setOtppop(false);
      setOtpMessage("");
    }
  };

  const handleOkPopup = () => {
    window.location.href = "/";
  };

  const handleOkPopup1 = () => {
    setShowPopup2(false);
  };

  return (
    <div className={`scm-fp-page scm-login-page ${darkMode ? "dark-theme" : "light-theme"}`}>
      {/* Top Header */}
      <header className="scm-login-header">
        <div className="scm-header-brand-wrap">
          <img src={Bimage} alt="BSNL Logo" className="scm-header-logo-bsnl" />
          <div className="scm-header-brand-divider" />
          <img src={image1} alt="Pyro Logo" className="scm-header-logo-pyro" />
        </div>
        <div className="scm-header-center">
          <div className="scm-header-portal-title">
            <span className="scm-portal-blue">Sales Channel Management </span>
            <span className="scm-portal-orange">(SCM)</span>
          </div>
          <div className="scm-header-portal-subtitle">
            <span className="scm-portal-blue">Channel </span>
            <span className="scm-portal-orange">Pay</span>
          </div>
        </div>
        <div className="scm-header-right-actions">
          <button
            type="button"
            className="scm-theme-pill-btn"
            onClick={toggleDarkMode}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            <span className="scm-pill-icon">{darkMode ? "☀️" : "🌙"}</span>
            <span className="scm-pill-text">{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </header>

      {/* Main Viewport Stage */}
      <main className="scm-fp-viewport">
        <div className="scm-fp-container">
          <div className="scm-fp-card">
            {/* STEP 1: Find Your Password */}
            {showCard && (
              <form onSubmit={handleSubmit} className="scm-fp-form-layout">
                {/* Left Hero Showcase */}
                <div className="scm-fp-hero-panel">
                  <div className="scm-fp-brand-badge">
                    <img src={image1} alt="Pyro Logo" className="scm-fp-hero-logo" />
                  </div>
                  <div className="scm-fp-icon-wrap">
                    <span className="scm-fp-icon">🔒</span>
                  </div>
                  <h2 className="scm-fp-hero-title">Find Your Password</h2>
                  <p className="scm-fp-hero-desc">
                    Enter your HRMS ID and Username to receive an OTP on your registered mobile number for identity verification.
                  </p>
                  <div className="scm-fp-badge-secure">
                    <span className="scm-fp-badge-dot">●</span>
                    <span>SECURE RECOVERY</span>
                  </div>
                </div>

                {/* Right Form Fields */}
                <div className="scm-fp-inputs-panel">
                  <div className="scm-fp-form-header">
                    <h3 className="scm-fp-panel-title">
                      <span className="scm-title-main">Account</span>
                      <span className="scm-title-accent">Verification</span>
                    </h3>
                    <p className="scm-fp-panel-subtitle">
                      Provide the credentials associated with your account to proceed.
                    </p>
                  </div>

                  <div className="scm-fp-form-body">
                    <div className="scm-form-group">
                      <label className="scm-input-label">
                        HRMS Number <span className="scm-required-star">*</span>
                      </label>
                      <div className="scm-input-wrapper">
                        <input
                          className="scm-form-input"
                          type="text"
                          disabled={showPopup}
                          placeholder="Enter HRMS Number"
                          required
                          maxLength={10}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            sethrmsId(value);
                          }}
                          value={hrmsId}
                        />
                      </div>
                      {errors.hrmsId && (
                        <p className="scm-error-text">{errors.hrmsId}</p>
                      )}
                    </div>

                    <div className="scm-form-group">
                      <label className="scm-input-label">
                        Username <span className="scm-required-star">*</span>
                      </label>
                      <div className="scm-input-wrapper">
                        <input
                          className="scm-form-input"
                          type="text"
                          disabled={showPopup}
                          placeholder="Enter Username"
                          required
                          onChange={(e) => setUsername(e.target.value.trim())}
                          value={username}
                        />
                      </div>
                      {errors.username && (
                        <p className="scm-error-text">{errors.username}</p>
                      )}
                    </div>

                    <div className="scm-fp-actions-group">
                      <button
                        className="scm-fp-btn-submit"
                        type="submit"
                        disabled={showPopup || isSubmitting}
                      >
                        <span>{isSubmitting ? "Submitting..." : "Proceed to OTP"}</span>
                        <span className="scm-btn-arrow">→</span>
                      </button>

                      <Link
                        to="/"
                        onClick={(e) => {
                          if (showPopup) e.preventDefault();
                        }}
                        className={`scm-fp-back-link ${showPopup ? "disabled-link" : ""}`}
                      >
                        <span className="scm-back-arrow">←</span>
                        <span>Back to Login</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </form>
            )}

            {/* STEP 2: Reset Your Password */}
            {showCard1 && (
              <form onSubmit={changePassword} className="scm-fp-form-layout">
                {/* Left Hero Showcase */}
                <div className="scm-fp-hero-panel">
                  <div className="scm-fp-brand-badge">
                    <img src={image1} alt="Pyro Logo" className="scm-fp-hero-logo" />
                  </div>
                  <div className="scm-fp-icon-wrap">
                    <span className="scm-fp-icon">🔑</span>
                  </div>
                  <h2 className="scm-fp-hero-title">Reset Your Password</h2>
                  <p className="scm-fp-hero-desc">
                    Create a strong, unique new password for your account to regain access.
                  </p>
                  <div className="scm-fp-badge-secure">
                    <span className="scm-fp-badge-dot">●</span>
                    <span>PASSWORD SECURITY</span>
                  </div>
                </div>

                {/* Right Form Fields */}
                <div className="scm-fp-inputs-panel">
                  <div className="scm-fp-form-header">
                    <h3 className="scm-fp-panel-title">
                      <span className="scm-title-main">Set New</span>
                      <span className="scm-title-accent">Password</span>
                    </h3>
                    <p className="scm-fp-panel-subtitle">
                      New password must be at least 8 characters long with uppercase, number, and special character.
                    </p>
                  </div>

                  <div className="scm-fp-form-body">
                    <div className="scm-form-group">
                      <label className="scm-input-label">
                        New Password <span className="scm-required-star">*</span>
                      </label>
                      <div className="scm-input-wrapper" style={{ position: "relative" }}>
                        <input
                          className="scm-form-input"
                          disabled={showPopup1}
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter New Password"
                          onChange={(e) => {
                            const trimmedValue = e.target.value.trim().slice(0, 50);
                            setNewPassword(trimmedValue);
                          }}
                          value={newPassword}
                        />
                        <button
                          type="button"
                          className="scm-eye-btn"
                          onClick={() => setShowPassword(!showPassword)}
                          tabIndex={-1}
                          aria-label="Toggle password visibility"
                        >
                          <FontAwesomeIcon icon={showPassword ? faEye : faEyeSlash} />
                        </button>
                      </div>
                      {errors.newPassword && (
                        <p className="scm-error-text">{errors.newPassword}</p>
                      )}
                      {passwordError.newPassword && (
                        <p className="scm-error-text">{passwordError.newPassword}</p>
                      )}
                    </div>

                    <div className="scm-form-group">
                      <label className="scm-input-label">
                        Confirm Password <span className="scm-required-star">*</span>
                      </label>
                      <div className="scm-input-wrapper">
                        <input
                          className="scm-form-input"
                          type="password"
                          disabled={showPopup1}
                          placeholder="Confirm Password"
                          onChange={(e) => {
                            const trimmedValue = e.target.value.trim().slice(0, 50);
                            setConfirmPassword(trimmedValue);
                          }}
                          value={confirmPassword}
                        />
                      </div>
                      {errors.confirmPassword && (
                        <p className="scm-error-text">{errors.confirmPassword}</p>
                      )}
                      {passwordError.confirmPassword && (
                        <p className="scm-error-text">{passwordError.confirmPassword}</p>
                      )}
                    </div>

                    <div className="scm-fp-actions-group">
                      <button
                        className="scm-fp-btn-submit"
                        type="submit"
                        disabled={showPopup1 || isSubmitting}
                      >
                        <span>{isSubmitting ? "Submitting..." : "Update Password"}</span>
                        <span className="scm-btn-arrow">→</span>
                      </button>

                      <button
                        className="scm-fp-btn-cancel"
                        type="button"
                        disabled={showPopup1}
                        onClick={handleCancelPopup}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Pinned Bottom Footer */}
      <footer
        className="scm-login-footer"
        style={{
          background: "transparent",
          backgroundColor: "transparent",
          border: "none",
          borderTop: "none",
          boxShadow: "none",
        }}
      >
        <small className="scm-footer-text" style={{ background: "transparent" }}>
          <span className="scm-footer-navy">© 2025-2026 All rights reserved </span>
          <span className="scm-footer-orange">design developed supported by M/S Pyro Holdings Pvt. Ltd.</span>
        </small>
      </footer>

      {/* OTP Verification Modal */}
      {showPopup && (
        <div className="scm-modal-overlay">
          <div className="scm-modal-dialog scm-otp-modal-dialog">
            {/* Top Bar with Badge and Close */}
            <div className="scm-otp-top-bar">
              <div className="scm-otp-secure-badge">
                <span className="scm-otp-badge-dot">●</span>
                <span>SECURE VERIFICATION</span>
              </div>
              <button
                type="button"
                className="scm-otp-close-btn"
                onClick={handleCancelPopup}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="popup-hero-section">
              <div className="popup-shield-aura">
                <div className="shield-icon">📲</div>
              </div>
              <h3 className="popup-hero-title">Enter Verification Code</h3>
              <p className="popup-hero-subtitle">
                An OTP was dispatched via SMS to your registered mobile number:
              </p>
              <div className="masked-number-pill">
                <span className="phone-badge-icon">📱</span>
                <strong>{maskedNumber || mobileNumber || "••••••••••"}</strong>
              </div>
            </div>

            {/* Input Section */}
            <div className="scm-modal-body">
              <label className="scm-otp-field-label">ENTER ONE-TIME PASSCODE</label>
              <div className="scm-otp-input-container">
                <input
                  className="scm-otp-input"
                  type="tel"
                  maxLength={8}
                  placeholder="● ● ● ● ● ●"
                  required
                  name="otp"
                  onChange={handleOtpChange}
                  value={otp}
                  autoFocus
                />
              </div>

              {message && (
                <span className="scm-modal-message">
                  {message}
                </span>
              )}

              {otppop && otpmessage && (
                <span className="scm-modal-otperror">
                  {otpmessage}
                </span>
              )}

              {/* Timer Pill */}
              <div className="scm-otp-timer-container">
                <div className="scm-otp-timer-badge">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="scm-timer-svg"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>Code expires in: </span>
                  <span className="scm-otp-timer-countdown">
                    {timerActive ? (
                      `${Math.floor(seconds / 60)}:${seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}`
                    ) : seconds === 0 ? (
                      <span className="scm-resend-link" onClick={ResendOtp}>
                        Resend OTP
                      </span>
                    ) : (
                      "--:--"
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="scm-otp-modal-actions">
              <button
                className="scm-otp-btn-verify"
                type="button"
                onClick={handleClosePopup}
              >
                <span>Verify & Proceed</span>
                <span className="scm-btn-arrow">→</span>
              </button>
              <button
                className="scm-otp-btn-cancel"
                type="button"
                onClick={handleCancelPopup}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success / Alert Modal */}
      {showPopup1 && (
        <div className="scm-modal-overlay">
          <div className="scm-status-dialog">
            <div className="scm-status-icon-box success">
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <p className="scm-status-message">{message || "Password Change Successful"}</p>
            <div className="scm-status-actions">
              <button
                className="scm-status-btn-ok"
                type="button"
                onClick={handleOkPopup}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Alert Modal */}
      {showPopup2 && (
        <div className="scm-modal-overlay">
          <div className="scm-status-dialog">
            <div className="scm-status-icon-box error">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <p className="scm-status-message">{message || "An error occurred. Please try again."}</p>
            <div className="scm-status-actions">
              <button
                className="scm-status-btn-ok"
                type="button"
                onClick={handleOkPopup1}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ForgotPassword;