import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getUserurl, getbaseurlotp, getAppuserurl } from "../../ConfigLoader";
import "../WalletManagement/Dealerstatus.css";

const Appusercreation = () => {
  const navigate = useNavigate();

  const [Userurl, setUserurl] = useState("");
  const [appuserurl, setAppuserurl] = useState("");
  const [baseurlotp, setbaseurlotp] = useState("");

  useEffect(() => {
    const fetchUserurl = async () => {
      try {
        const url = await getUserurl();
        const domurl = await getAppuserurl();
        setUserurl(url);
        setAppuserurl(domurl);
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

  const hrmsid = localStorage.getItem("hrmsid");
  const hrmsId = hrmsid ? hrmsid.replace(/"/g, "") : "";
  const username1 = localStorage.getItem("username");
  const username = username1 ? username1.replace(/"/g, "") : "";
  const role_id = localStorage.getItem("roleId");
  const [RoleId, setRoleId] = useState(role_id ? role_id.replace(/"/g, "") : "");
  const usermsdin = localStorage.getItem("mssdin");
  const cleanedPhoneNumber = usermsdin ? usermsdin.replace(/"/g, "") : "";

  const zoneid = localStorage.getItem("zoneid");
  let zoneId = "";
  if (zoneid) {
    zoneId = zoneid.replace(/"/g, "");
  }

  const [showrole, setshowrole] = useState(false);
  const [showrole1, setshowrole1] = useState(true);
  const [showrole4, setshowrole4] = useState(false);
  const [showrole6, setshowrole6] = useState(false);
  const [otp, setOtp] = useState("");
  const [otppop, setOtppop] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [circles, setCircles] = useState([]);
  const [circless, setCircless] = useState([]);
  const [selectedCircle, setSelectedCircle] = useState("");
  const [selectedZone, setSelectedZone] = useState("");
  const [ssas, setSsas] = useState([]);
  const [selectedSsa, setSelectedSsa] = useState("");
  const [Appusercreation, setAppusercreation] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setmessage] = useState("");
  const [otpmessage, setOtpMessage] = useState("");
  const [cancel, setCancel] = useState("");
  const [showZone, setShowZone] = useState(false);
  const [roleValue, setRoleValue] = useState("");
  const [showCircle, setShowCircle] = useState(false);
  const [showSsa, setShowSsa] = useState(false);

  const mobile = usermsdin ? usermsdin.replace(/"/g, "") : "";
  const last4Digits = mobile.slice(-4);
  const maskedNumber = last4Digits.padStart(mobile.length, "*");

  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    let timerId;
    if (timerActive && seconds > 0) {
      timerId = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timerId);
    } else if (seconds <= 0) {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);

  const ResendOtp = (e) => {
    e.preventDefault();
    setTimerActive(true);
    setSeconds(60);
    fetchSendOtp();
    setmessage("");
    setOtp("");
    setOtppop(false);
  };

  const [input, setInput] = useState({
    hrmsId: "",
    status: "",
    firstName: "",
    lastName: "",
    mobile: "",
    role: "",
    circleId: "",
    ssaId: "",
    zoneId: zoneId,
  });

  useEffect(() => {
    if (RoleId === "2") {
      setshowrole1(true);
      setshowrole(false);
      setshowrole4(false);
      setshowrole6(false);
    } else if (RoleId === "1") {
      setshowrole1(false);
      setshowrole(true);
      setshowrole4(false);
      setshowrole6(false);
    } else if (RoleId === "5" || RoleId === "4") {
      setshowrole1(false);
      setshowrole(false);
      setshowrole4(true);
      setshowrole6(false);
    } else if (RoleId === "6") {
      setshowrole1(false);
      setshowrole(false);
      setshowrole4(false);
      setshowrole6(true);
    } else {
      setshowrole1(false);
      setshowrole(false);
      setshowrole4(false);
      setshowrole6(false);
    }
  }, [RoleId]);

  const isRoleValid = useCallback(() => {
    const rv = Number(roleValue);
    const baseValid =
      input.hrmsId !== "" &&
      input.status !== "" &&
      input.firstName !== "" &&
      input.lastName !== "" &&
      input.mobile !== "" &&
      input.role !== "";
    if (rv === 1 || rv === 5) return baseValid;
    if (rv === 2) return baseValid && input.circleId !== "";
    if (rv === 3 || rv === 4) return baseValid && input.circleId !== "" && input.ssaId !== "";
    return false;
  }, [roleValue, input]);

  const handleOtpsuccessChange = (e) => {
    e.preventDefault();
    setOtppop(false);
    setOtpMessage("");

    const rv = Number(roleValue);
    const newErrors = {};

    if (!input.hrmsId) newErrors.hrmsId = "Hrms Id is required";
    if (!input.status) newErrors.status = "Status is required";
    if (!input.firstName) newErrors.firstName = "First Name is required";
    if (!input.lastName) newErrors.lastName = "Last Name is required";
    if (!input.mobile) newErrors.mobile = "Mobile Number is required";
    if (!input.role) newErrors.role = "Role Id is required";

    if (rv === 1 && !input.zoneId) newErrors.zoneId = "Zone is required";
    if ((rv === 2 || rv === 3 || rv === 4) && !input.circleId) newErrors.circleId = "Circle is required";
    if ((rv === 3 || rv === 4) && !input.ssaId) newErrors.ssaId = "SSA is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setTimerActive(true);
    setSeconds(60);
    setOtp("");
    fetchSendOtp();
    setmessage("");
    setOtpMessage("");
    setShowPopup(true);
  };

  const handleClosePopup = (e) => {
    e.preventDefault();
    setmessage("");
    if (otp !== "") {
      fetchValidateOtp();
      setmessage("");
    } else {
      setmessage("otp is required");
      setOtpMessage("");
    }
  };

  const handleOkPopup = () => {
    setInput({
      hrmsId: "",
      status: "",
      firstName: "",
      lastName: "",
      mobile: "",
      role: "",
      circleId: "",
      ssaId: "",
      zoneId: zoneId,
    });
    setErrors({});
    setSelectedCircle("");
    setSelectedZone("");
    setSelectedSsa("");
    setRoleValue("");
    setmessage("");
    setOtpMessage("");
    setOtppop(false);
    setSeconds(60);
    setTimerActive(false);
    setOtp("");
    setShowPopup(false);
    setShowPopup1(false);
  };

  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msisdn: cleanedPhoneNumber, operation: "10069", topic: "MobileAppusercreation" }),
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      setOtpMessage(data.message);
      if (data.status === 200) {
        setShowPopup(true);
        setTimerActive(true);
      } else {
        setOtp("");
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
    }
  };

  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`,
        OPTIONS
      );
      const data = await response.json();
      setOtpMessage(data.message);
      if (data.status === 200) {
        handleApplyChange();
        setShowPopup(false);
        setOtpMessage("");
      } else {
        setOtp("");
        setOtppop(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
    }
  };

  useEffect(() => {
    if (RoleId === "5" && Userurl) {
      fetchCircless(selectedZone);
    } else if (Userurl && RoleId !== "5") {
      fetchCircles();
    }
  }, [selectedZone, Userurl, RoleId]);

  const [Zones, setZones] = useState([]);

  useEffect(() => {
    if (baseurlotp) {
      fetchZones();
    }
  }, [baseurlotp]);

  const fetchZones = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/zones`);
      const data = await response.json();
      setZones(Array.isArray(data.data) ? data.data.filter(Boolean) : []);
    } catch (error) {
      console.error("Error fetching zones:", error);
    }
  };

  const fetchCircless = async (zoneIdParam) => {
    try {
      const response = await fetch(
        `${Userurl}/masterdata-db-api/zonebasedcircles?zoneId=${zoneIdParam || zoneId}`
      );
      const data1 = await response.json();
      setCircles(data1.data);
      setSelectedCircle("");
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };

  const fetchCircles = async () => {
    try {
      const response = await fetch(
        `${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsId}`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data1 = await response.json();
      if (data1 && data1.data) {
        const circlesData = Array.isArray(data1.data) ? data1.data.filter(Boolean) : [data1.data];
        const circlesDatac = Array.isArray(data1.data.data) ? data1.data.data.filter(Boolean) : data1.data.data ? [data1.data.data] : [];
        setCircless(circlesData);
        setCircles(circlesDatac);
      } else {
        setCircles([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setCircles([]);
    }
  };

  const fetchSsas = async (selectedCircleId) => {
    if (!selectedCircleId) {
      return;
    }
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/ssas?circleId=${selectedCircleId}`
      );
      const datacr = await response.json();
      setSsas(datacr.data);
    } catch (error) {
      console.error("Error fetching ssas:", error);
    }
  };

  const handleZoneChange = (event) => {
    let selectedZoneId = event.target.value;
    setSelectedZone(selectedZoneId);
    setInput((prev) => ({
      ...prev,
      zoneId: selectedZoneId,
      circleId: "",
      ssaId: "",
      ssaName: "",
    }));
    setSelectedCircle("");
    setSelectedSsa("");
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
    setCircles([]);
    if (RoleId === "5") {
      fetchCircless(selectedZoneId);
    }
  };

  const handleCircleChange = (event) => {
    let selectedCircleId = event.target.value;
    setSelectedCircle(selectedCircleId);
    if (!selectedCircleId) {
      setSsas([]);
    } else {
      fetchSsas(selectedCircleId);
    }
    setSelectedSsa("");
    setInput((prev) => ({
      ...prev,
      circleId: selectedCircleId,
      ssaId: "",
      ssaName: "",
    }));
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
  };

  const handleSsaChange = (event) => {
    let selectedSsaId = event.target.value;
    setSelectedSsa(selectedSsaId);
    setInput((prev) => ({
      ...prev,
      ssaId: selectedSsaId,
    }));
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
  };

  const handleInputChange = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;

    if (name === "firstName" || name === "lastName") {
      processedValue = value.replace(/[^a-zA-Z]/g, "");
      processedValue = processedValue.slice(0, 50);
    }
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 15);
    }

    setInput((prev) => ({
      ...prev,
      [name]: processedValue.trimStart(),
    }));
    setErrors({
      ...errors,
      [name]: processedValue.trimStart() ? "" : `${name} is required`,
    });
  };

  const handleApplyChange = async () => {
    if (!appuserurl) {
      console.warn("Waiting for appuserurl...");
      return;
    }

    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    };

    try {
      const response = await fetch(`${appuserurl}/app/v1/register`, OPTIONS);
      const data = await response.json();
      setAppusercreation(data.message);
      setCancel(data);
      setShowPopup1(true);
    } catch (error) {
      console.error("Register API error:", error);
    }
  };

  const handleStatusChange = (event) => {
    let value1 = event.target.value;
    setInput((values) => ({ ...values, status: value1 }));
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
  };

  const handleCancelChange = () => {
    navigate("/Appusercreation");
    setInput({
      hrmsId: "",
      status: "",
      firstName: "",
      lastName: "",
      mobile: "",
      role: "",
      circleId: "",
      ssaId: "",
      zoneId: zoneId,
    });
    setShowPopup(false);
    setShowPopup1(false);
  };

  const handleRoleChange = (event) => {
    let value1 = event.target.value;
    setInput((values) => ({
      ...values,
      role: value1,
      circleId: "",
      ssaId: "",
      zoneId: "",
    }));
    setRoleValue(event.target.value);
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
      circleId: "",
      ssaId: "",
      zoneId: "",
    });
    setSelectedZone("");
    setSelectedCircle("");
    setSelectedSsa("");
    setSsas([]);

    if (RoleId === "5") {
      if (value === "1") {
        setShowZone(true);
        setShowCircle(false);
        setShowSsa(false);
      } else if (value === "2") {
        setShowZone(true);
        setShowCircle(true);
        setShowSsa(false);
      } else if (value === "3") {
        setShowZone(true);
        setShowCircle(true);
        setShowSsa(true);
      } else if (value === "4") {
        setShowZone(true);
        setShowCircle(true);
        setShowSsa(true);
      } else if (value === "5") {
        setShowZone(false);
        setShowCircle(false);
        setShowSsa(false);
      }
    } else {
      if (value === "3") {
        setShowZone(false);
        setShowCircle(true);
        setShowSsa(true);
      } else if (value === "5") {
        setShowZone(false);
        setShowCircle(false);
        setShowSsa(false);
      } else if (value === "4") {
        setShowZone(false);
        setShowCircle(true);
        setShowSsa(true);
      } else if (value === "2") {
        setShowZone(false);
        setShowCircle(true);
        setShowSsa(false);
      } else if (value === "1") {
        setShowZone(true);
        setShowCircle(false);
        setShowSsa(false);
      }
    }
  };

  const handleCancelPopup = () => {
    setOtp("");
    setShowPopup(false);
    setmessage("");
    setOtpMessage("");
    setOtppop(false);
    setTimerActive(false);
    setSeconds(60);
  };

  const handleOtpChange = (e) => {
    const { type, value } = e.target;
    if (type === "tel") {
      const processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  };

  const blurClass = showPopup || showPopup1 ? "blur-form" : "";
  const formStyles = {
    filter: showPopup || showPopup1 ? "blur(10px)" : "none",
    pointerEvents: showPopup || showPopup1 ? "none" : "auto",
  };

  return (
    <div className="container mt-3  ">
      <div className="head">
        <h3> App User Creation</h3>
      </div>
      <div className="card " style={{ background: "lightgray" }}>
        <form
          onSubmit={handleOtpsuccessChange}
          style={formStyles}
          className={blurClass}
        >
          <div className="row m-2 mt-3">
            <label className="form-label col-4">
              Hrms Id <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="tel"
                name="hrmsId"
                placeholder="Enter Hrms Id"
                onChange={handleInputChange}
                minLength={6}
                maxLength={12}
                value={input.hrmsId}
              />
              {errors.hrmsId ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"Hrms Id is required"}
                </p>
              ) : (
                ""
              )}
            </label>
            <label className="col-4 form-label">
              Mobile Number <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="tel"
                name="mobile"
                placeholder="Enter Mobile Number"
                maxLength={10}
                value={input.mobile}
                pattern="[0-9]*"
                onChange={handleInputChange}
                disabled={showPopup || showPopup1}
                minLength={10}
              />
              {errors.mobile ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"Mobile Number is required"}
                </p>
              ) : (
                ""
              )}
            </label>
            <label className="col-4 form-label">
              Status <span style={{ color: "#fc692a" }}>*</span>
              <select
                className="form-select"
                name="status"
                onChange={handleStatusChange}
                value={input.status}
              >
                <option value="">Select Status</option>
                <option value="1">Active</option>
                <option value="2">In-Active</option>
              </select>
              {errors.status ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {errors.status}
                </p>
              ) : (
                ""
              )}
            </label>
          </div>
          <div className="row m-2 mt-3">
            <label className="col-4 form-label">
              First Name <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="text"
                name="firstName"
                placeholder="Enter First Name"
                onChange={handleInputChange}
                pattern="[A-Z][a-zA-Z]*"
                title="First letter must be capital and only alphabets allowed"
                value={input.firstName}
              />
              {errors.firstName ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"First Name is required"}
                </p>
              ) : (
                ""
              )}
            </label>
            <label className="col-4 form-label">
              Last Name <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="text"
                name="lastName"
                placeholder="Enter Last Name"
                onChange={handleInputChange}
                pattern="[A-Za-z]+"
                title="Please enter only alphabetic characters"
                value={input.lastName}
              />
              {errors.lastName ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"Last Name is required"}
                </p>
              ) : (
                ""
              )}
            </label>
            {showrole && (
              <label className="form-label col-4" htmlFor="">
                Role Id <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  name="role"
                  value={input.role}
                  onChange={handleRoleChange}
                >
                  <option value="">Select</option>
                  <option value="2">Circle Level</option>
                  <option value="3">Ssa Level</option>
                </select>
                {errors.role ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {"Role Id is required"}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
            {showrole1 && (
              <label className="form-label col-4" htmlFor="">
                Role Id <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  name="role"
                  value={input.role}
                  onChange={handleRoleChange}
                >
                  <option value="">Select</option>
                  <option value="3">Ssa Level</option>
                </select>
                {errors.role ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {"Role Id is required"}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
            {showrole4 && (
              <label className="form-label col-4" htmlFor="">
                Role Id <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  name="role"
                  value={input.role}
                  onChange={handleRoleChange}
                >
                  <option value="">Select</option>
                  <option value="1">Zone Level</option>
                  <option value="2">Circle Level</option>
                  <option value="3">Ssa Level</option>
                  <option value="5">Corporate</option>
                </select>
                {errors.role ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {"Role Id is required"}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
            {showrole6 && (
              <label className="form-label col-4" htmlFor="">
                Role Id <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  name="role"
                  value={input.role}
                  onChange={handleRoleChange}
                >
                  <option value="">Select</option>
                  <option value="1">Zone Level</option>
                  <option value="2">Circle Level</option>
                  <option value="3">Ssa Level</option>
                  <option value="5">Corporate</option>
                </select>
                {errors.role ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {"Role Id is required"}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
          </div>
          <div className="row m-2 d-flex ">
            {showZone && (
              <label
                htmlFor="circleDropdown"
                className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
              >
                Select-zone<span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  id="zoneDropdown"
                  onChange={handleZoneChange}
                  name="zoneId"
                  value={selectedZone}
                >
                  <option value="">Select Zone</option>
                  {Zones.filter(Boolean).map((zone) => (
                    <option key={zone.zoneId} value={zone.zoneId}>
                      {zone.zoneName}
                    </option>
                  ))}
                </select>
                {errors.zoneId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {errors.zoneId}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}

            {showCircle && (
              <label
                htmlFor="circleDropdown"
                className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
              >
                Circle Name <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  id="circleDropdown"
                  onChange={handleCircleChange}
                  name="circleId"
                  value={selectedCircle}
                >
                  <option value="">Select Circle</option>
                  {circles && circles.length > 0
                    ? circles.filter(Boolean).map((circle) => (
                        <option key={circle.circleId} value={circle.circleId}>
                          {circle.circleName}
                        </option>
                      ))
                    : circless && circless.length > 0
                    ? circless.filter(Boolean).map((circle) => (
                        <option key={circle.circleId} value={circle.circleId}>
                          {circle.circleName}
                        </option>
                      ))
                    : (
                        <option value="" disabled>
                          No circles available
                        </option>
                      )}
                </select>
                {errors.circleId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {errors.circleId}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
            {showSsa && (
              <label
                className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
                htmlFor="nameDropdown"
              >
                Ssa<span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  id="nameDropdown"
                  name="ssaId"
                  value={selectedSsa}
                  onChange={handleSsaChange}
                >
                  <option value="">Select Ssa</option>
                  {Array.isArray(ssas) &&
                    ssas.length > 0 &&
                    ssas.filter(Boolean).map((ssa) => (
                      <option key={ssa.ssaId} value={ssa.ssaId}>
                        {ssa.ssaName}
                      </option>
                    ))}
                </select>
                {errors.ssaId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {errors.ssaId}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
          </div>
          <div className="row  me-4">
            <div className=" col  me-5 d-flex justify-content-end">
              <button
                style={{ backgroundColor: " #FE7235" }}
                className=" buton btn text-white  me-4"
                type="submit"
                data-bs-toggle="tooltip"
                data-bs-placement="bottom"
                title="Click-me"
                disabled={showPopup || showPopup1}
              >
                Submit
              </button>
              <button
                style={{ backgroundColor: " #FE7235" }}
                className=" buton btn text-white me-4"
                type="button"
                onClick={handleCancelChange}
                disabled={showPopup || showPopup1}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
        <div className="col-5 mt-4">
          {showPopup && (
            <div className="popup">
              <div className="popup-content p-2">
                <label className="form-label d-flex align-items-center ms-3">
                  Enter Otp Received for the {maskedNumber}
                </label>
                <input
                  className="form-input   w-100"
                  type="tel"
                  placeholder="Enter Otp Number"
                  required
                  name="otp"
                  maxLength={8}
                  onChange={handleOtpChange}
                  value={otp}
                />
                <span style={{ color: "#fc692a", textAlign: "center" }}>
                  {message}
                </span>
                <div className="d-flex justify-content-between align-items-center mt-1">
                  {timerActive ? (
                    <div className="timer m-1 ">
                      Time Remaining: {Math.floor(seconds / 60)}:
                      {seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
                    </div>
                  ) : (
                    <span
                      style={{
                        textDecoration: "underline",
                        color: "blue",
                        cursor: "pointer",
                      }}
                      onClick={ResendOtp}
                    >
                      Resend OTP
                    </span>
                  )}
                  {otppop ? (
                    <span style={{ color: "#fc692a", textAlign: "center" }}>
                      {otpmessage}
                    </span>
                  ) : (
                    ""
                  )}
                </div>

                <div className="d-flex justify-content-end mt-2">
                  <button
                    className="border-0 rounded text-white m-1"
                    onClick={handleClosePopup}
                  >
                    Submit
                  </button>
                  <button
                    className="border-0 rounded text-white m-1"
                    onClick={handleCancelPopup}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
          {showPopup1 && (
            <div className="popup ">
              <div
                className="popup-content  d-flex justify-content-center align-items-center"
                style={{
                  boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #fc692a",
                }}
              >
                <p>{Appusercreation}</p>
                <button
                  className="border-0 rounded text-white m-3 "
                  onClick={handleOkPopup}
                >
                  OK
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appusercreation;
