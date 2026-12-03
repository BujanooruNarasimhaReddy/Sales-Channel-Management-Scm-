import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import image1 from "../images/pyro Mobile (1).png";
import Popup from "./Popup";
import "../LoginPage/Ctopuplogin.css";
import plogo from "../images/pyrologo.png";
import { getUserurl, getbaseurlotp } from "../../ConfigLoader"
import { fireLogout } from "../../utils/logout";
import blogo from "../images/Bsnllogo.png";
// import  {Baseurl , baseurlotp, Userurl } from "../Baseurl";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import Logout from "../Logout/Logout";
const Ctopuplogin = () => {


  const [count, setcount] = useState(1);
  const [Userurl, setUserurl] = useState("");
  const [baseurlotp, setbaseurlotp] = useState("");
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
  //   useEffect(() => {
  //   const fetchScmurl = async () => {
  //     try {
  //       const url = await getScmUrl();
  //       setScmurl(url);
  //     } catch (error) {
  //       console.error("Error fetching base URL:", error);
  //     }
  //   };

  //   fetchScmurl();
  // }, []);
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

  const [isDisabled, setIsDisabled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setloading] = useState(false);

  const [message, setmessage] = useState("");
  const [otp, setOtp] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [otppop, setOtppop] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [error, setError] = useState("");
  const [ctopup, setCtopup] = useState("");
  const [otpmessage, setOtpMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isotp, setOtpin] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPopup2, setShowPopup2] = useState(false);
  const [showPopup3, setShowPopup3] = useState(false);
  const closePopup = () => setShowPopup(false);
  // Timer State
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60); // 1 minute in seconds
  useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds - 1);
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);

  const nav = useNavigate();

  useEffect(() => {
    const loggedIn = sessionStorage.getItem("isLoggedIn");
    if (loggedIn) {
      // Redirect to dashboard if user is logged in
      // window.location.href = "/dashboard";
      nav("/dashboard");
    }
  }, []);

  const [data, setData] = useState({
    username: "",
    password: "",
    hrmsId: "",
  });

  const ResendOtp = () => {
    setTimerActive(true);
    setmessage("");
    setOtp("");
    setOtppop(false);
    setSeconds(60);
    fetchSendOtp();
    setOtpMessage(false);
  };
  // 1st step Send OTP //

  const fetchSendOtp = async () => {
    const df1 = localStorage.getItem("mssdin");
    var cleanedPhoneNumber = df1 ? df1.replace(/"/g, "") : "";
    setloading(true);
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msisdn: cleanedPhoneNumber, operation: '10069', topic: "GUI_Login" })
    };
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/sendOtp`,
        OPTIONS
      );
      const data = await response.json();
      // console.log(data);

      if (data.status == 200) {
        setloading(false);
        setShowPopup(true);
        setTimerActive(true);
      } else {
        setIsDisabled(false);
        setShowPopup3(false);
        setloading(false);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  const handleOkPopup2 = () => {
    window.location.href = "/ChangePass";
  };
  const handleOkPopup3 = () => {
    window.location.href = "/ChangePass";
  };
  // 2nd step Validate OTP //

  const fetchValidateOtp = async () => {
    const df1 = localStorage.getItem("mssdin");
    const cleanedPhoneNumber = df1 ? df1.replace(/[^0-9]/g, "") : "";
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/checkOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}&type=gui_login`, OPTIONS);

      const data = await response.json();
      console.log(data);

      setOtpMessage(data.message);
      if (data.status == 200) {
        // localStorage.setItem('isLoggedIn', true);
        sessionStorage.setItem("isLoggedIn", true);
        window.location.href = "/";
        // nav("/");
        const timeoutId = setTimeout(() => {
          localStorage.clear();
          // Clear local storage after 15 minutes
          setIsLoggedIn(false);
          // Clear login status
        }, 900000);
        // 15 minutes in milliseconds

        clearTimeout(timeoutId);
        setOtpMessage(false);
      } else {
        setShowPopup(true);
        setOtppop(true);
        setOtp("");
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
      setOtpMessage(data.message);
    }
  };

  const handleOtpChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  };

  const handleClosePopup = () => {
    if (otp !== "") {
      fetchValidateOtp();
      setmessage("");
    } else {
      setmessage("otp is required");
      setOtpMessage("");
    }
  };

  const handleOkPopup = () => {
    window.location.reload();
  };

  const onchange = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;

    if (type === "tel") {
      processedValue = value.replace(/\D/g, ""); // Remove non-digits
      processedValue = processedValue.slice(0, 10); // Limit to 10 digits
    }

    setData((prevData) => ({
      ...prevData,
      [name]: processedValue.trim(), // Store processed value
    }));

    setErrors({
      ...errors,
      [name]: processedValue.trim() ? "" : `${name} is required`,
    });
  };


  const handleCancelPopup = () => {
    setOtp("");
    setShowPopup(true);
    setmessage("");
    window.location.reload();
  };

  const Logout = async () => {
    const username = localStorage.getItem("username");

    let username1 = "";
    if (username) {
      username1 = username.replace(/"/g, ""); // Correct variable usage
    }

    if (!username1 && username1 == data.username) return; // Exit if username1 is not available

    fireLogout(Userurl, username1);
    localStorage.clear();
  };
  // Ctopup login api //

  const submitHandler = async (event) => {
    event.preventDefault();
    const isEmpty = Object.values(data).some((value) => value.trim() === "");
    if (isEmpty) {
      const newErrors = {};
      for (const key in data) {
        if (data[key].trim() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)
            } is required`;
        }
      }
      setErrors(newErrors);
    }
    if (data.hrmsId !== "" && data.username !== "" && data.password !== "") {
      setloading(true);
      const username = localStorage.getItem("username");
      const LoggedinUsername = localStorage.getItem("LoggedinUsername");

      // Check if logout is needed (username exists & is different from data.username)
      if (username && username.trim() !== "" && username !== LoggedinUsername) {
        setIsDisabled(true);
        await Logout();
        setTimeout(() => {
          Login();
        }, 2000);
      } else {
        Login();
        setIsDisabled(false);
      }
    }

  };

  // useEffect(() =>{
  //   Usernamecount();
  // }, [data.username])


  const Login = async () => {
    const isEmpty = Object.values(data).some((value) => value.trim() === "");
    if (isEmpty) {
      const newErrors = {};
      for (const key in data) {
        if (data[key].trim() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)
            } is required`;
        }
      }
      setErrors(newErrors);
    }
    localStorage.setItem("LoggedinUsername", JSON.stringify(data.username));
    localStorage.setItem("hrmsid", JSON.stringify(data.hrmsId));
    const loginRequest = {
      username: data.username,
      password: data.password,
      hrmsId: data.hrmsId,
    };

    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginRequest),
    };

    localStorage.setItem("Password", JSON.stringify(loginRequest.password));
    if (data.hrmsId !== "" && data.username !== "" && data.password !== "") {
      try {
        const response = await fetch(
          `${Userurl}/ctopup-user-api/scmlogin`,
          OPTIONS
        );
        console.log("Login data" + loginRequest);
        const userdata = await response.json();
        const userInfo = userdata.data;
        setError(userdata.message);
        console.log("login response : " + userdata.status);
        if (userdata.status == 200) {
          if (data.password.length >= 8) {
            setShowPopup3(false);
            // Usernamecountdelete();
            // setcount(0);
            setloading(false);
            setIsDisabled(true);
            // console.log("User login data:: " + JSON.stringify(userInfo));
            localStorage.setItem("userInfo", JSON.stringify(userInfo));
            //localStorage.setItem("roleId", JSON.stringify(userInfo.permissions.role_id));
            localStorage.setItem("roleId", JSON.stringify(userInfo.roleId));
            console.log(
              "roleId" + JSON.stringify(userInfo.permissions.roleId)
            );

            localStorage.setItem("mssdin", JSON.stringify(userInfo.ssaId));
            localStorage.setItem("ssaId", JSON.stringify(userInfo.ssaId));
            localStorage.setItem("mssdin", JSON.stringify(userInfo.mobileNumber));
            localStorage.setItem("username", JSON.stringify(userInfo.username));
            localStorage.setItem("hrmsid", JSON.stringify(userInfo.hrmsId));
            localStorage.setItem("zoneid", JSON.stringify(userInfo.zoneId));
            localStorage.setItem("firstName", JSON.stringify(userInfo.firstName));
            console.log("login zone respone :", localStorage.getItem("zoneid"));
            localStorage.setItem(
              "bulk_recharge",
              JSON.stringify(userInfo.permissions.bulkRecharge)
            );
            console.log(
              "zoneid" + JSON.stringify(userInfo.permissions.zoneid)
            );
            localStorage.setItem(
              "dealer_permissions",
              JSON.stringify(userInfo.permissions.dealerPermissions)
            );
            localStorage.setItem(
              "wallet_permissions",
              JSON.stringify(userInfo.permissions.walletPermissions)
            );
            localStorage.setItem(
              "simInventory",
              JSON.stringify(userInfo.permissions.simInventory)
            );
            localStorage.setItem(
              "simSaleUpload",
              JSON.stringify(userInfo.permissions.simSaleUpload)
            );
            localStorage.setItem(
              "deferredCommission",
              JSON.stringify(userInfo.permissions.deferredCommission)
            );
            localStorage.setItem(
              "cbp",
              JSON.stringify(userInfo.permissions.cbp)
            );

            localStorage.setItem(
              "mnp",
              JSON.stringify(userInfo.permissions.mnp)
            );
            localStorage.setItem(
              "frcStv",
              JSON.stringify(userInfo.permissions.frcStv)
            );
            localStorage.setItem(
              "simUpgrade",
              JSON.stringify(userInfo.permissions.simUpgrade)
            );
            localStorage.setItem(
              "user_permissions",
              JSON.stringify(userInfo.permissions.userPermissions)
            );
            localStorage.setItem(
              "commission_permissions",
              JSON.stringify(userInfo.permissions.commissionPermissions)
            );
            localStorage.setItem(
              "stock_check",
              JSON.stringify(userInfo.permissions.stockCheck)
            );
            localStorage.setItem(
              "circleId",
              JSON.stringify(userInfo.circleId)
            );

            localStorage.setItem(
              "plans_numberpermissions",
              JSON.stringify(userInfo.permissions.plansNumberpermissions)
            );
            localStorage.setItem(
              "dealer_mpin_reset",
              JSON.stringify(userInfo.permissions.dealerMpinReset)
            );
            localStorage.setItem(
              "reports_permissions",
              JSON.stringify(userInfo.permissions.reportsPermissions)
            );
            localStorage.setItem(
              "franchise_add_balance",
              JSON.stringify(userInfo.permissions.franchiseAddBalance)
            );
            localStorage.setItem(
              "user_activity_reports",
              JSON.stringify(userInfo.permissions.userActivityReports)
            );
            localStorage.setItem(
              "dealer_status",
              JSON.stringify(userInfo.permissions.dealerStatus)
            );
            localStorage.setItem(
              "varep_reports",
              JSON.stringify(userInfo.permissions.varepReports)
            );
            localStorage.setItem(
              "transaction_status",
              JSON.stringify(userInfo.permissions.transactionStatus)
            );
            localStorage.setItem(
              "topup_reversal",
              JSON.stringify(userInfo.permissions.topupReversal)
            );
            localStorage.setItem(
              "mobileApp",
              JSON.stringify(userInfo.permissions.mobileApp)
            );
            localStorage.setItem(
              "bulk_purge",
              JSON.stringify(userInfo.permissions.bulkPurge)
            );
            localStorage.setItem(
              "e_auction",
              JSON.stringify(userInfo.permissions.e_auction)
            );
            localStorage.setItem(
              "screen_permissions",
              JSON.stringify(userInfo.permissions.screenPermissions)
            );
            localStorage.setItem(
              "caf_postpaid",
              JSON.stringify(userInfo.permissions.caf_postpaid)
            );

            localStorage.setItem(
              "pendingClearence",
              JSON.stringify(userInfo.permissions.pendingClearence)
            );
            localStorage.setItem(
              "inReconsilation",
              JSON.stringify(userInfo.permissions.inReconsilation)
            );

            // In Ctopuplogin.js - change to lowercase keys
            localStorage.setItem(
              "denominations",
              JSON.stringify(userInfo.permissions.denominations)
            );
            localStorage.setItem(
              "landline_commissions",
              JSON.stringify(userInfo.permissions.landlineCommissions)
            );
            localStorage.setItem(
              "postpaid_commissions",
              JSON.stringify(userInfo.permissions.postpaidCommissions)
            );
            localStorage.setItem(
              "prepaid_commissions",
              JSON.stringify(userInfo.permissions.prepaidCommissions)
            );
            localStorage.setItem(
              "FOSCreation",
              JSON.stringify(userInfo.permissions.FOSCreation)
            );

            // console.log(JSON.stringify(userInfo));
            // console.log(JSON.stringify(userInfo.firstName));

            fetchSendOtp();

            //         if (userInfo.change_password == true) {
            //           setShowPopup(true);
            //           setShowPopup2(false);
            //            setloading(false);
            //         } else {
            // setloading(false);
            //           setShowPopup2(true);
            //         }
          }
          else {
            localStorage.setItem("mssdin", JSON.stringify(userInfo.mobileNumber));
            localStorage.setItem("username", JSON.stringify(userInfo.username));
            localStorage.setItem("hrmsid", JSON.stringify(userInfo.hrmsId));
            setShowPopup3(true);
            setloading(false);
          }
        }

        else {
          // Common actions for all cases
          setIsDisabled(false);
          setShowPopup3(false);
          setloading(false);

          // Handle different statuses
          if (userdata.status == 400) {
            if (userdata.data != null) {
              console.log(userInfo)
              const msisdn = userdata.data;
              localStorage.setItem("userInfo", msisdn);
              localStorage.setItem("mssdin", JSON.stringify(msisdn));

              setShowPopup(false);
              setShowPopup2(true);
              setShowPopup1(false);
              console.log("invalid Password");

            }
            else {
              setShowPopup1(true);
              setShowPopup2(false);
              console.log("invalid Password !400");
            }
          }

          else {
            setShowPopup1(true);
            setShowPopup2(false);
            console.log("Fetching error:: ");
            setError(userInfo.message);
            console.log("Inserting data at ota:: " + JSON.stringify(loginRequest));
          }
        }

      } catch (error) {
        console.log(error);
      }
    }
  };
  var cleanedPhoneNumber = localStorage.getItem("mssdin");
  // const df = 'xxxxxx' + cleanedPhoneNumber.slice(-4,);

  var maskedNumber = "";
  var masked = localStorage.getItem("mssdin");

  if (masked) {
    var created_by = masked.replace(/"/g, "");

    if (created_by) {
      maskedNumber = "******" + created_by.slice(-4);
    } else {
    }
  }

  const Closeokpop = () => {
    setShowPopup1(false);
  };

  // const Usernamecount = async (username1) => {
  //   const OPTIONS = {
  //     headers: { "Content-Type": "application/json" },
  //     method: "GET"
  //     // No body for GET request
  //   };
  //   const loginRequest = {
  //       username: data.username,

  //     };
  //   try {
  //     const response = await fetch(`${Userurl}/ctopup-user-api/getCount?username=${loginRequest.username}`, OPTIONS);
  //     const data = await response.json();
  //     console.log(data.data); // Use the data here
  //     if (data.status ==  200 && data.data >= 3){
  //      console.log("Blocked")
  // Statuschange();


  //     }
  //   } catch (error) {
  //     console.error("Error fetching username count:", error);
  //   }
  // };
  // const Usernamecountadd = async () => {
  //   const OPTIONS = {
  //     headers: { "Content-Type": "application/json" },
  //     method: "POST",
  //     body: JSON.stringify({count:count}),
  //   };
  //   const loginRequest = {
  //       username: data.username,

  //     };
  //   try {
  //     const response = await fetch(`${Userurl}/ctopup-user-api/storeCount?username=${loginRequest.username}&count=${count}`, OPTIONS);
  //     const data = await response.json();
  //     console.log(data); // Use the data here

  //     if (data.status ==  200){
  //       Usernamecount();
  //     }
  //   } catch (error) {
  //     console.error("Error fetching username count:", error);
  //   }
  // };
  // const Usernamecountdelete = async (username1) => {
  //   const OPTIONS = {
  //     headers: { "Content-Type": "application/json" },
  //     method: "DELETE",
  //     body: JSON.stringify(),

  //   };

  //   const loginRequest = {
  //       username: data.username,

  //     };
  //   try {
  //     const response = await fetch(`${Userurl}/ctopup-user-api/deleteCount?username=${loginRequest.username}`, OPTIONS);
  //     const data = await response.json();
  //     console.log(data); // Use the data here
  //   } catch (error) {
  //     console.error("Error fetching username count:", error);
  //   }
  // };

  // const Statuschange = async () => {
  //   const OPTIONS = {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },

  //   };
  //     const loginRequest = {
  //     username: data.username,
  //     password: data.password,
  //     hrmsId: data.hrmsId,
  //   };

  //   try {
  //     const response = await fetch(`${Userurl}/ctopup-user-api/userStatusChangewithHrmsIdandUsername?hrmsId=${loginRequest.hrmsId}&username=${loginRequest.username}&guiUsername=channelpayscm&status=3`, OPTIONS);
  //     const data = await response.json();
  //     // setDealerstatus(data.message);

  //   } catch (error) {
  //     console.error("Error fetching Status:", error);
  //     setShowPopup1(true);
  //   }
  // };

  return (
    <div className={`scm-login-page ${darkMode ? "dark-theme" : "light-theme"}`}>
      {/* Top Header */}
      <header className="scm-login-header">
        <div className="scm-header-brand-wrap">
          <img src={blogo} alt="BSNL Logo" className="scm-header-logo-bsnl" />
          <div className="scm-header-brand-divider" />
          <img src={plogo} alt="Pyro Logo" className="scm-header-logo-pyro" />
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
      <main className="scm-viewport-stage">
        <div className="scm-content-row">
          {/* Left Hero Column: Phone Showcase Mockup */}
          <div className="scm-phone-column">
            <div className="scm-phone-ambient-glow"></div>
            <img src={image1} alt="Phone Mockup" className="scm-phone-display" />
          </div>

          {/* Right Column: Standalone Login Card */}
          <div className="scm-card-column">
            <div className="scm-login-card-standalone">
              <div className="scm-card-header">
                <h3 className="scm-login-title-row">
                  <span className="scm-title-main">Welcome To</span>
                  <span className="scm-title-accent">Sales Channel Management</span>
                </h3>
                <p className="scm-card-subtitle">
                  Enter your login credentials to access your account.
                </p>
              </div>

              <form onSubmit={submitHandler} className="scm-login-form">
                <div className="scm-form-group">
                  <label className="scm-input-label">
                    HRMS Number <span className="scm-required-star">*</span>
                  </label>
                  <div className="scm-input-wrapper">
                    <input
                      className="scm-form-input"
                      type="tel"
                      disabled={showPopup || showPopup1 || showPopup2}
                      value={data.hrmsId}
                      name="hrmsId"
                      onChange={onchange}
                      placeholder="Enter HRMS Number"
                    />
                  </div>
                  {errors.hrmsId ? (
                    <p className="scm-error-text">{"Hrms Id is required"}</p>
                  ) : (
                    ""
                  )}
                </div>

                <div className="scm-form-group">
                  <label className="scm-input-label">
                    User Name <span className="scm-required-star">*</span>
                  </label>
                  <div className="scm-input-wrapper">
                    <input
                      className="scm-form-input"
                      type="text"
                      disabled={showPopup || showPopup1 || showPopup2}
                      value={data.username}
                      minLength={6}
                      name="username"
                      onChange={onchange}
                      placeholder="Enter User Name"
                    />
                  </div>
                  {errors.username ? (
                    <p className="scm-error-text">{"Username is required"}</p>
                  ) : (
                    ""
                  )}
                </div>

                <div className="scm-form-group">
                  <label className="scm-input-label">
                    Password <span className="scm-required-star">*</span>
                  </label>
                  <div className="scm-input-wrapper scm-input-with-icon">
                    <input
                      className="scm-form-input"
                      type={showPassword ? "text" : "password"}
                      value={data.password}
                      name="password"
                      disabled={showPopup || showPopup1 || showPopup2}
                      onChange={onchange}
                      placeholder="Enter Password"
                    />
                    <div
                      className="scm-icon-container"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 48 48"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clipPath="url(#clip0_3337_5483)">
                            <path
                              d="M35.88 35.88C32.4612 38.486 28.2982 39.9297 24 40C10 40 2 24 2 24C4.48778 19.3638 7.93827 15.3132 12.12 12.12M19.8 8.48C21.1767 8.15776 22.5861 7.99668 24 8C38 8 46 24 46 24C44.786 26.2712 43.3381 28.4095 41.68 30.38M28.24 28.24C27.6907 28.8295 27.0283 29.3023 26.2923 29.6302C25.5563 29.9582 24.7618 30.1345 23.9562 30.1487C23.1506 30.1629 22.3503 30.0148 21.6032 29.713C20.8561 29.4112 20.1774 28.9621 19.6077 28.3923C19.0379 27.8226 18.5888 27.1439 18.287 26.3968C17.9852 25.6497 17.8371 24.8494 17.8513 24.0438C17.8655 23.2382 18.0418 22.4437 18.3698 21.7077C18.6977 20.9717 19.1705 20.3093 19.76 19.76M2 2L46 46"
                              stroke="#1E1E1E"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_3337_5483">
                              <rect width="48" height="48" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      ) : (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 48 48"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2 24C2 24 10 8 24 8C38 8 46 24 46 24C46 24 38 40 24 40C10 40 2 24 2 24Z"
                            stroke="#1E1E1E"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M24 30C27.3137 30 30 27.3137 30 24C30 20.6863 27.3137 18 24 18C20.6863 18 18 20.6863 18 24C18 27.3137 20.6863 30 24 30Z"
                            stroke="#1E1E1E"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                  {errors.password ? (
                    <p className="scm-error-text">{"Password is required"}</p>
                  ) : (
                    ""
                  )}
                </div>

                <div className="scm-form-actions-row">
                  <label className="scm-remember-label">
                    <input className="scm-checkbox" type="checkbox" />
                    Remember me
                  </label>
                  <Link
                    to="/ForgotPassword"
                    className="scm-forgot-link"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <button
                  className="scm-btn-primary"
                  name="submit"
                  disabled={showPopup || showPopup1 || showPopup2 || isDisabled}
                  type="submit"
                >
                  <span>Login</span>
                  <span className="scm-btn-arrow">→</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Transparent Footer */}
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

      {/* Modals & Popups */}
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
                A 6-digit one-time passcode was dispatched via SMS to:
              </p>
              <div className="masked-number-pill">
                <span className="phone-badge-icon">📱</span>
                <strong>{maskedNumber}</strong>
              </div>
            </div>

            {/* Input Section */}
            <div className="scm-modal-body">
              <label className="scm-otp-field-label">ENTER ONE-TIME PASSCODE</label>
              <div className="scm-otp-input-container">
                <input
                  className="scm-otp-input"
                  type="tel"
                  maxLength={6}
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

              {otppop && (
                <span className="scm-modal-otperror">
                  {otpmessage}
                </span>
              )}

              {/* Timer Pill */}
              <div className="scm-otp-timer-container">
                <div className="scm-otp-timer-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="scm-timer-svg">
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

      {showPopup2 && (
        <div className="scm-modal-overlay">
          <div className="scm-modal-dialog">
            <p className="scm-modal-text">Your Password is Expired Please Reset Your Password</p>
            <div className="scm-modal-actions" style={{ justifyContent: "center" }}>
              <button
                className="scm-modal-btn scm-btn-submit"
                type="button"
                onClick={handleOkPopup2}
              >
                Reset Password
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopup3 && (
        <div className="scm-modal-overlay">
          <div className="scm-modal-dialog">
            <p className="scm-modal-text">Please Change Your First Time Password</p>
            <div className="scm-modal-actions" style={{ justifyContent: "center" }}>
              <button
                className="scm-modal-btn scm-btn-submit"
                type="button"
                onClick={handleOkPopup3}
              >
                Reset Password
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopup1 && (
        <div className="scm-modal-overlay">
          <div className="scm-modal-dialog">
            <p className="scm-modal-text">{error}</p>
            <div className="scm-modal-actions" style={{ justifyContent: "center" }}>
              <button
                className="scm-modal-btn scm-btn-submit"
                type="button"
                onClick={Closeokpop}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="scm-loading-overlay">
          <div className="scm-loading-card">
            <div className="scm-spinner" role="status" aria-hidden="true"></div>
            <span className="scm-loading-text">Please wait..</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ctopuplogin;
