import React, { useState, useEffect } from 'react';
// import Baseurl, { baseurlotp, Userurl } from '../Baseurl';
import {getUserurl , getbaseurlotp } from "../../ConfigLoader"
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
const ModifyUseredit = () => {
  const [show, setShow] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState("");
  const userupdated_by = localStorage.getItem('username');
  const updatedBy = (userupdated_by || '').replace(/"/g, '');
  const [message, setmessage] = useState('');
  const [otpmessage, setOtpMessage] = useState('');
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [selectedCircle, setSelectedCircle] = useState("");
  const [ssas, setSsas] = useState([]);
  const [selectedRoleId, setSelectedRoleId] = useState("");
  const [selectedSsa, setSelectedSsa] = useState("");
  const [circles, setCircles] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ipError, setIpError] = useState("");
  const [showPopup1, setShowPopup1] = useState(false);
  const [modify1, setModify1] = useState('');
  const [modifyedit, setModifyedit] = useState('');
  // const [showotpopup, setShowOtpPopup] = useState("");
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const mobileNumber = usermsdin.replace(/"/g, '');
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
  const location = useLocation();
  const { apiData } = location.state;
  const mod = apiData.data
  const history = useNavigate();
  const [modata, setValue] = useState(mod);
 
   const [sendmodata, setsenValue] = useState(mod.userdata);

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


  // Timer State ///
 
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60); // 3 minutes in seconds
 
  const start = Date.now();
  useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        const millis = Date.now() - start;
        setSeconds(prevSeconds => prevSeconds - `${Math.floor(millis / 1000)}`);
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);
 
  const ResendOtp = () => {
    setOtppop(false)
    setTimerActive(true);
    setSeconds(60);
    fetchsendotp();
    setmessage("");
    setOtp("");
    setOtppop("");
    setOtpMessage(false);
 
  }
 
 
 
  const handleClosePopup = () => {
 
    if (otp !== '') {
      fetchValidateOtp();
      setmessage('');
    }
    else {
      setmessage('otp is required');
      setOtppop("")
      setOtpMessage("");
    }
  };
 
  const handleOtpChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  }
 
 
  const handleCancelPopup = () => {
    setmessage('');
    setOtp('');
    setShowPopup(false);
    // window.location.reload();
  }
 
  // Send Otp api  //
 
  const fetchsendotp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Modifyuseredit"}) 
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      console.log(data)
 
      if (data.status == 200) {
 
        setShowPopup(true);
        setTimerActive(true);
        setSeconds(60);
      }
      else {
        setOtp("");
 
      }
    } catch (error) {
      console.error("Error Fetching wallet Adjustment:", error);
    }
  };
 
  // VALIDATE OTP api //
 
  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    };
    try {
       const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
      const data = await response.json();
      console.log(data);
      setOtpMessage(data.message)
      if (data.status == 200) {
        handlemodify2();
  
        setShowPopup(false);
        setOtp('');
        setOtpMessage(false);
 
      }
      else {
  
        setOtp("");
        setOtppop(true);
        setOtpMessage(data.message)
 
 
 
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };

  useEffect(() => {
   
      // Update the src_msisdn field in the inputs state whenever msisdn changes
   
      setValue((prevInputs) => ({
        ...prevInputs,
        updatedBy: updatedBy,
      }));
   
    }, [updatedBy]); 
 
 
  // Modify User Status api //
 
  const handlemodify1 = async (event) => {
    event.preventDefault();
    const ipResult = validateIp(modata.userdata?.userIpAddress);
    if (!ipResult.valid) {
      setIpError(ipResult.message);
      return;
    }
    setIpError("");
    fetchsendotp();
    setOtppop(false);
    setTimerActive(true);
    setmessage("");
    setSeconds(60);
    setOtp("");
    setOtpMessage(false);
  }
 
 
 
 
const  handlemodify2 = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ ...modata.userdata, updatedBy: updatedBy }),
    };
 
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/modifyUser`, OPTIONS);
      const data = await response.json();
      console.log('Response Data:', data);
      setModifyedit(data.status);
      if (data.status === 200) {
        setModify1(data.message);
   
        setShowPopup1(true);
 
      }
      else {
        setShowPopup1(true);
        setModify1(data.message);
      }
    } catch (error) {
      console.error('Error saving plan:', error);
    }
  }
 
 
 
  useEffect(() => {
 
    // Update the src_msisdn field in the inputs state whenever msisdn changes
 
    setValue((prevInputs) => ({
      ...prevInputs,
      updatedBy: updatedBy,
    }));
 
  }, [updatedBy]);
  console.log(updatedBy);
 
  const handleRoleChange = (event) => {
    const selectedRoleId = event.target.value;
    setValue((prevData) => ({
      ...prevData,
      roleId: selectedRoleId,
    }));
    setSelectedRoleId(selectedRoleId);
  };
 
 
  useEffect(() => {
    fetchCircles();
    fetchSsas1();
  }, [baseurlotp]);
 
 
  // Ssa API //
 
  const fetchSsas1 = async () => {
    if (!modata.circleId) {
      console.warn("circleId is null ");
      return;
    }
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/ssas?circleId=${modata.circleId}`
      );
      const datassa = await response.json();
      setSsas(datassa.data);
    } catch (error) {
      console.error("Error fetching ssas:", error);
    }
 
  };
  const fetchSsas = async (selectedCircle) => {
 
    try {
      const response = await fetch(
        `${baseurlotp}/ctopup/ssas?circleId=${selectedCircle}`
      );
      const data = await response.json();
      setSsas(data.data);
    } catch (error) {
      console.error("Error fetching ssas:", error);
 
    }
 
  };
 
 
  const handleChange1 = async (event) => {
    const { name, value } = event.target;
    let processedValue = value;
    setValue({
      ...modata,
      [name]: processedValue.trimStart(),
    });
 
  };
 
const handleInputChange = (event) => {
  const { name, value, type } = event.target;
  let processedValue = value;

  if (type === "tel") {
    processedValue = value.replace(/\D/g, "").slice(0, 15);
  }

  if (name === "firstName" || name === "lastName") {
    processedValue = value.replace(/[^a-zA-Z]/g, "");
  }

  if (name === "userIpAddress") {
    setIpError(validateIp(processedValue).message);
  }

  setValue((prev) => ({
    ...prev,
    userdata: {
      ...prev.userdata,
      [name]: processedValue.trimStart(),
    },
  }));
};

 
  const currentDate = new Date();
  const eighteenYearsAgo = new Date(
    currentDate.getFullYear() - 18,
    currentDate.getMonth(),
    currentDate.getDate()
  );
 
  const formattedEighteenYearsAgo = `${eighteenYearsAgo.getFullYear()}-${(
    eighteenYearsAgo.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${eighteenYearsAgo
      .getDate()
      .toString()
      .padStart(2, "0")}`;
 
  const handleStatusChange = (event) => {
    let value1 = event.target.value;
    setValue((values) => ({ ...values, status: value1 }));
    const { name, value } = event.target;
 
  };
 
 
  const handleCircleChange = (event) => {
    const selectedCircleId = event.target.value;
    setValue((prevData) => ({
      ...prevData,
      circleId: selectedCircleId,
      ssaId: modata.ssaId

 
    }));
 
    setSelectedCircle(selectedCircleId);
    fetchSsas(selectedCircleId);
    setSelectedSsa("");
 
  };
 
  console.log(selectedCircle);
  const handleSsaChange = (event) => {
    const selectedSsaId = event.target.value;
    setValue((prevData) => ({
      ...prevData,
      ssaId: selectedSsaId,
 
    }));
    setSelectedSsa(selectedSsaId);
 
  };
 
  const validateIp = (ipString) => {
  if (!ipString || !ipString.trim()) {
    return { valid: false, message: "IP is required" };
  }
  const ips = ipString.split(",").map(ip => ip.trim()).filter(ip => ip);
  if (ips.length === 0) {
    return { valid: false, message: "Enter at least one IP address" };
  }
  for (const ip of ips) {
    const octets = ip.split(".");
    if (octets.length !== 4) {
      return { valid: false, message: `Invalid IP "${ip}" — must have 4 octets` };
    }
    for (const octet of octets) {
      if (!/^\d+$/.test(octet)) {
        return { valid: false, message: `"${octet}" is not a valid number in "${ip}"` };
      }
      const num = Number(octet);
      if (num < 0 || num > 255) {
        return { valid: false, message: `Octet ${num} in "${ip}" exceeds 0-255` };
      }
    }
  }
  return { valid: true, message: "" };
};

  const handleCancelChange = () => {
  window.location.href = "/ModifyUser";
}
  // Circles api //
 
  const fetchCircles = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/circles`);
      const data = await response.json();
      if (response.ok) {
        setCircles(data);
      } else {
        setCircles(data.data);
      }
    } catch (error) {
      setCircles([]);
      console.error('Error fetching circles:', error);
    }
  };
 
  const handleOkPopup = () => {
    if (modifyedit == 200) {
      history('/ModifyUser')
    }
    else {
      setShowPopup1(false);
    }
  }
 
 
  const resetData = () => {
 
    setValue({
      hrmsId: "",
      status: "",
      firstName: "",
      lastName: "",
      username: "",
      mobileNumber: "",
      dob: "",
      roleId: "",
      address: "",
      circleId: "",
      ssaId: "",
      userIpAddress: "",
 
 
    })
 
  }
 
 
 
  return (
 
    <div className="container ">
      <div className="head mt-3">
          <h3>Modify User </h3>
        </div>
      <div
        className="card  "
        style={{ background: "lightgray"}}
      >
        
        <form
          onSubmit={handlemodify1}
        >
          <div className="row m-2">
            <label className="form-label col-4">
              HRMS Id<span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="tel"
                name="hrmsId"
                disabled={showPopup || showPopup1}
                placeholder="Enter Hrms Id"
                onChange={handleInputChange}
                readOnly
                required
                value={modata.userdata.hrmsId}
                Only allows numeric input
              />
 
            </label>
 
            <label className="col-4 form-label">
              Status <span style={{ color: "#fc692a" }}>*</span>
              <select
                className="form-select"
                name="status"
                readOnly
                disabled
                onChange={handleStatusChange}
                value={modata.userdata.status}
        
            
              >
                <option value="">Select Status</option>
                <option value="1">Active</option>
                <option value="2">In-Active</option>
              </select>
 
            </label>
            <label className="col-4 from-label">
              First Name <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="text"
                name="firstName"
                required
                disabled={showPopup || showPopup1}
                placeholder="Enter First Name"
                onChange={handleInputChange}
                pattern="[A-Za-z]+"
                title="Please enter only alphabetic characters"
                value={modata.userdata.firstName
}
              />
 
            </label>
 
          </div>
 
          <div className="row m-2">
 
            <label className="col-4 from-label">
              Last Name <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="text"
                name="lastName"
                disabled={showPopup || showPopup1}
                required
                placeholder="Enter Last Name"
                onChange={handleInputChange}
                pattern="[A-Za-z]+"
                title="Please enter only alphabetic characters"
                value={modata.userdata.lastName}
              />
 
            </label>
            <label className="col-4 from-label">
              User Name <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="text"
                disabled
                name="username"
                required
                placeholder="Enter User Name"
                onChange={handleChange1}
                value={modata.userdata.username}
                minLength={6}
              />
              {error && (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {error}
                </p>
              )}
 
            </label>
            {show && <span> {error}</span>}
            <label className="col-4 form-label">
              Mobile Number <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="tel"
                name="mobileNumber"
                placeholder="Enter Mobile Number"
                maxLength={10}
                disabled={showPopup || showPopup1}
                required
                onChange={handleInputChange}
                value={modata.userdata.mobileNumber}
                minLength={10}
 
              />
 
            </label>
          </div>
          <div className="row m-2">
 
            <label className="form-label col-4" htmlFor="">
              Dob <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="date"
                name="dob"
                disabled={showPopup || showPopup1}
                required
                readOnly
                onChange={handleInputChange}
                value={modata.userdata.dob}
                max={formattedEighteenYearsAgo}
              />
 
            </label>
 
            <label className="form-label col-4" htmlFor="">
              Role Id <span style={{ color: "#fc692a" }}>*</span>
              {/* <select
                      className="form-select"
                      name="roleId"
                      value={modata.roleId}
                      readOnly
                      onChange={handleRoleChange}
                    >
                  <option  value={modata.roleId}>  {modata.roleId} </option>{" "}
            
                          {roles.roleId}
                        
                    </select> */}
              <input
                className="form-input"
                name="roleId"
                onChange={handleRoleChange}
                value={modata.userdata.roleId}
                disabled={showPopup || showPopup1}
                readOnly
              // placeholder="Enter Address here..."
              />
            </label>
 
            <label className="form-label col-4" htmlFor="">
              Address <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                name="address"
                onChange={handleInputChange}
                value={modata.userdata.address}
                required
                disabled={showPopup || showPopup1}
                placeholder="Enter Address here..."
              />
            </label>
          </div>
 
          <div className="row m-2 d-flex ">
 
            <label className="form-label col-4 ">
              {" "}
              IP<span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input col-4"
                type="text"
                name="userIpAddress"
                required
                disabled={showPopup || showPopup1}
                onChange={handleInputChange}
                value={modata.userdata.userIpAddress}
                placeholder="Enter IP(s) e.g. 192.168.0.1 or 10.0.0.1, 10.0.0.2"
              />
              {ipError && (
                <p style={{ color: "#fc692a", fontSize: "0.8rem", marginTop: "4px" }}>
                  {ipError}
                </p>
              )}
            </label>

            <label
              htmlFor="circleDropdown"
              className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
            >
              Circle Name<span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                
                onChange={handleCircleChange}
                name="userCircle"
                value={modata.userCircle}
                readOnly
                disabled
 
              >
               
              </input>
 
            </label>
            <label
              className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
              htmlFor="nameDropdown"
            >
              Ssa<span style={{ color: "#fc692a" }}>*</span>
                 <input
                className="form-input"
                
                onChange={handleCircleChange}
                name="userCircle"
                value={modata.userSSA}
                readOnly
                disabled
 
              >
               
              </input>
             
 
            </label>
          </div>
 
 
          <div
            className="row me-5  d-flex justify-content-flex-end"
            style={{ display: "flex", justifyContent: "flex-end" }}
          >
            <button
              style={{ backgroundColor: "#fc692a" }}
              className="buton btn text-white my-2 me-2 col-1"
              type="submit"
              disabled={showPopup || showPopup1}
            >
              Submit
            </button>
            <button
              style={{ backgroundColor: "#fc692a" }}
              className="buton btn text-white my-2 me-5  col-1"
              type="button"
             onClick={handleCancelChange}
             disabled={showPopup || showPopup1}
            >
              Cancel
            </button>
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
                               <div className="timer m-1">
  {timerActive ? (
    <>
      Time Remaining: {Math.floor(seconds / 60)}:
      {seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
    </>
  ) : seconds === 0 ? (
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
  ) : (
    <>Time Remaining: --:--</>
  )}
</div>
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
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                <p>{modify1}</p>
                <button
                  className='border-0 rounded text-white m-3 '
                  type="button"
                  onClick={handleOkPopup}>OK</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
 
 
 
 
export default ModifyUseredit
