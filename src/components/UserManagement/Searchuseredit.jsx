import React, { useState, useEffect } from 'react';
// import Baseurl, { baseurlotp, Userurl } from '../Baseurl';
import {getUserurl , getbaseurlotp } from "../../ConfigLoader"
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
const Searchuseredit = () => {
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
 
 
  // Modify User Status api //
 
  const handlemodify1 = async (event) => {
    event.preventDefault();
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
      body: JSON.stringify({ ...modata, userdata: { ...modata.userdata, updatedBy: updatedBy } }),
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
  }, []);
 
 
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
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 15);
    }
    if (name === "firstName" ) {
      // Replace non-alphanumeric characters with an empty string
      processedValue = value.replace(/[^a-zA-Z]/g, "");
  
      // Limit the processed value to a maximum length of 6 characters
      // processedValue = processedValue.slice(0, 10);
  }
  if (name === "lastName" ) {
    // Replace non-alphanumeric characters with an empty string
    processedValue = value.replace(/[^a-zA-Z]/g, "");
  
    // Limit the processed value to a maximum length of 6 characters
    // processedValue = processedValue.slice(0, 10);
  }
    setValue({
      ...modata,
      [name]: processedValue.trimStart(),
    });
 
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
          <h3> User Profile </h3>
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
              HRMS Id
              <input
                className="form-input"
                type="tel"
                name="hrmsId"
                disabled
                placeholder="Enter Hrms Id"
                onChange={handleInputChange}
                readOnly
                required
                value={modata.userdata.hrmsId}
              
              />
 
            </label>
 
            <label className="col-4 form-label">
              Status 
                 <input
                className="form-input"
                type='text'
                name="status"
                readOnly
                disabled
                onChange={handleStatusChange}
                value={modata.userStatus}
              
              />
             
 
            </label>
            <label className="col-4 from-label">
              First Name 
              <input
                className="form-input"
                type="text"
                name="firstName"
                required
                disabled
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
              Last Name
              <input
                className="form-input"
                type="text"
                name="lastName"
                disabled
                required
                placeholder="Enter Last Name"
                onChange={handleInputChange}
                pattern="[A-Za-z]+"
                title="Please enter only alphabetic characters"
                value={modata.userdata.lastName}
              />
 
            </label>
            <label className="col-4 from-label">
              User Name 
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
              Mobile Number 
              <input
                className="form-input"
                type="tel"
                name="mobileNumber"
                placeholder="Enter Mobile Number"
                maxLength={10}
                disabled
                required
                onChange={handleInputChange}
                value={modata.userdata.mobileNumber}
                minLength={10}
 
              />
 
            </label>
          </div>
          <div className="row m-2">
 
            <label className="form-label col-4" htmlFor="">
              Dob 
              <input
                className="form-input"
                type="date"
                name="dob"
                disabled
                required
                onChange={handleInputChange}
                value={modata.userdata.dob}
                max={formattedEighteenYearsAgo}
              />
 
            </label>
 
            <label className="form-label col-4" htmlFor="">
              Role Id 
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
                disabled
                readOnly
              // placeholder="Enter Address here..."
              />
            </label>
 
            <label className="form-label col-4" htmlFor="">
              Address
              <input
                className="form-input"
                name="address"
                onChange={handleInputChange}
                value={modata.userdata.address}
                required
                disabled
                placeholder="Enter Address here..."
              />
            </label>
          </div>
 
          <div className="row m-2 d-flex ">
 
            <label className="form-label col-4 ">
              {" "}
              IP
              <input
                className="form-input col-4"
                type="text"
                name="userIpAddress"
                pattern="^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))(,\s*(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){0,2}$"
                title="Please enter a valid IP address (e.g., 192.168.0.1)"
                required
                 disabled
                onChange={handleInputChange}
                value={modata.userdata.userIpAddress}
                placeholder="Enter Ip"
              ></input>
 
            </label>
 
            <label
              htmlFor="circleDropdown"
              className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
            >
              Circle Name
                     <input
                className="form-input"
                type='text'
                onChange={handleCircleChange}
                name="userCircle"
                value={modata.userCircle}
                readOnly
                disabled
              
              />
              
 
            </label>
            <label
              className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
              htmlFor="nameDropdown"
            >
              Ssa
                      <input
                className="form-input"
                type='text'
                 name="userSSA"
                required
                value={modata.userSSA}
                disabled
                onChange={handleSsaChange}
                readOnly
              />
           
 
            </label>
          </div>
 
  <div className="row m-2">
 
            <label className="form-label col-4" htmlFor="">
              Login Time 
              <input
                className="form-input"
                type="text"
                name="loginTime"
                disabled
                required
                onChange={handleInputChange}
                value={modata.userlogindata.loginTime}
               
              />
 
            </label>
 
            <label className="form-label col-4" htmlFor="">
              Logout Time 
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
                name="logoutTime"
                onChange={handleRoleChange}
                value={modata.userlogindata.logoutTime}
                disabled
                readOnly
              // placeholder="Enter Address here..."
              />
            </label>
 
            <label className="form-label col-4" htmlFor="">
              Updated Time 
              <input
                className="form-input"
                name="mdt"
                onChange={handleInputChange}
                value={modata.userdata.mdt}
                required
                disabled
                placeholder="Enter mdt here..."
              />
            </label>
          </div>
           <div className="row m-2">
 
            {/* <label className="form-label col-4" htmlFor="">
             Date of Deletion 
              <input
                className="form-input"
                type="text"
                name="dateOfDeletion"
                disabled
                required
                onChange={handleInputChange}
                value={modata.userdata.dateOfDeletion}
               
              />
 
            </label> */}
             <label className="form-label col-4" htmlFor="">
             Created Date
              <input
                className="form-input"
                type="text"
                name="cdt"
                disabled
                required
                onChange={handleInputChange}
                value={modata.userdata.cdt}
               
              />
 
            </label>
 
            <label className="form-label col-4" htmlFor="">
             Expiry Date 
              <input
                className="form-input"
                type="text"
                name="expiredate"
                disabled
                required
                onChange={handleInputChange}
                value={modata.userdata.expiredate}
               
              />
 
            </label>
               <label className="form-label col-4" htmlFor="">
            Password Change date
              <input
                className="form-input"
                type="text"
                name="passwordChangeDate"
                disabled
                required
                onChange={handleInputChange}
                value={modata.userdata.passwordChangeDate
}
               
              />
 
            </label>
               <label className="form-label col-4" htmlFor="">
             Created by 
              <input
                className="form-input"
                type="text"
                name="createdBy"
                disabled
                required
                onChange={handleInputChange}
                value={modata.userdata.createdBy}
               
              />
 
            </label>
               {/* <label className="form-label col-4" htmlFor="">
             Updated by
              <input
                className="form-input"
                type="text"
                name="updatedBy"
                disabled
                required
                onChange={handleInputChange}
                value={modata.userdata.updatedBy}
               
              />
 
            </label>
           */}
          </div>
        </form>
       
      </div>
    </div>
  )
}
 
 
 
 
export default Searchuseredit
