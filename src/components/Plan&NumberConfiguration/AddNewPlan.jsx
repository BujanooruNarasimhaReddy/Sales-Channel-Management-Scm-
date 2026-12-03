import React, { useState, useEffect } from "react";
// import Baseurl, { baseurlotp, Plansurl, Userurl } from "../Baseurl";
 import {getUserurl , getbaseurlotp , getPlansurl} from "../../ConfigLoader";
import MessagePopup from "../common/MessagePopup";
function AddNewPlan() {

  const [Plansurl , setPlansurl] = useState("");
     const [Userurl, setUserurl] = useState("");
        const [baseurlotp, setbaseurlotp] = useState("");
    
        useEffect(() => {
        const fetchbaseurlotp = async () => {
          try {
            const url = await getbaseurlotp();
            setbaseurlotp(url);
              const plansurl = await getPlansurl();
              setPlansurl(plansurl);
                const userurl = await getUserurl();
            setUserurl(userurl);
          } catch (error) {
            console.error("Error fetching base URL:", error);
          }
        };
     
        fetchbaseurlotp();
      }, [baseurlotp , Plansurl , Userurl]);
      

  const [circles, setCircles] = useState([]);
  const [errors, setErrors] = useState({});
  const [ message , setmessage] = useState("");
  const [formValid, setFormValid] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");

  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "");
  const[showPopup2,setShowPopup2] = useState(false);
    const [otp, setOtp] = useState('');
    const [otpmessage, setOtpMessage] = useState('');
      const [otppop, setOtppop] = useState(false);
        const usermsdin = localStorage.getItem('mssdin');
        const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
        const mobileNumber =usermsdin.replace(/"/g, '');
      const last4Digits = mobileNumber.slice(-4);
      const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
         const USername = localStorage.getItem('username');
  const username = USername.replace(/"/g, '');
      // Timer State ///
       
      const [timerActive, setTimerActive] = useState(false);
      const [seconds, setSeconds] = useState(60); 

        var timerId = "" ;
        useEffect(() => {
          if (timerActive && seconds > 0) {
             timerId = setInterval(() => {
              setSeconds((prevSeconds) => prevSeconds - 1);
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
   fetchSendOtp();
    setmessage("");
   setOtpMessage(false);
}
 const fetchSendOtp = async () => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Addnewplan"})
  };
  try {
       const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
    const data = await response.json();
    console.log(data)
 
    if (data.status == 200) {
      // setShowPopup1(true);
      setShowPopup2(true);
      setTimerActive(true);
      setSeconds(60);
    }
    else {
      setOtp("");
      // setShowPopup2(true);
    }
  } catch (error) {
    console.error("Error Fetching wallet Adjustment:", error);
  }
};
 
 

 
const fetchValidateOtp = async () => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  };
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}
      &operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
    const data = await response.json();
    console.log(data);
     setOtpMessage(data.message)
    if (data.status == 200) {
      // setShowPopup1(true);
     handleFinalSubmit();
       setShowPopup2(false);
      setOtp('');
      setOtpMessage(false);
    }
    else {
 
      setShowPopup2(true);
      // setShowPopup1(true);
      setOtp('');
      setOtppop(true);
      setOtpMessage(data.message)
    }
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
};

const handleCancelPopup = () => {
  setmessage('');
  setOtp('');
  setShowPopup2(false);
  // window.location.reload();
}

  const [inputs, setInputs] = useState({
    operator: "",
    denomination: "",
    talkvalue: "",
    country: "",
    startDate: "",
    endDate: "",
    type: "",
    description: "",
    tabName: "",
    circle: "",
    validity: "",
  
  });
const handleOtpChange = (e) => {
  const { name, value, type } = e.target;
  let processedValue = value;
  if (type === "tel") {
    processedValue = value.replace(/\D/g, "");
  setOtp(processedValue);
}
}
 const [selectedCircle, setSelectedCircle] = useState([]);
  const zoneid = localStorage.getItem("zoneid");
  let zone_id = "";

  if (zoneid) {
    zone_id = zoneid.replace(/"/g, "");
  }
    const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');
  console.log("pavan"+RoleId);
  useEffect(() => {
if ((RoleId === "1" || RoleId === "2") && zone_id && baseurlotp) {
      fetchCircless();
    } else if (hrmsId && Userurl) {
      fetchCircles();
    } else {
      setCircles([]);
    }
  }, [RoleId, zone_id,hrmsId , Userurl , baseurlotp]);
    const fetchCircles = async () => {
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsId}`);
    
      const datacir = await response.json();
      setCircles(datacir.data);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };

  const fetchCircless = async () => {
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${zone_id}`);
    const data1 = await response.json();
    if (response.ok && data1.data) {
      setCircles(data1.data);
    } else {
      setCircles([]);
    }
    setSelectedCircle("");
  } catch (error) {
    setCircles([]);
    console.error("Error fetching circles:", error);
  }};

  const handleChange = (event) => {
  const { name } = event.target;
  let value = event.target.value; 

  if (name === "denomination" || name === "validity") {
    value = value.replace(/\D/g, ""); 
     value = value.slice(0, 5);
  }
if (name === "talkvalue") {
  // Remove non-numeric characters except for the decimal point
  value = value.replace(/[^0-9.]/g, "");

  // Ensure only one decimal point is allowed
  const parts = value.split(".");
  if (parts.length > 2) {
    value = parts[0] + "." + parts[1]; // Keep only the first decimal point
  }

  // Restrict to a maximum of 5 characters (including decimal point if present)
  value = value.slice(0, 6);
}

    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]:
        value && typeof value === "string" && value.trim() !== ""
          ? ""
          : `${name} is required`,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  // Step 1: Basic field validation
  const newErrors = {};
  let isValid = true;

  for (const key in inputs) {
    const value = inputs[key];
    if (typeof value === "string" && value.trim() === "") {
      newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      isValid = false;
    }
  }

  setErrors(newErrors);
  setFormValid(isValid);

  if (!isValid) return; 

 
  fetchSendOtp();

  
  
};
const handleFinalSubmit = async (e) => {
const formatDate = (dateString) => {
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  };

  const from_date = formatDate(inputs.startDate);
  const to_date = formatDate(inputs.endDate);

  // Step 4: Prepare request options
  const OPTIONS = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...inputs,
      from_date,
      to_date,
    }),
  };

  // Step 5: Send API request
  try {
    const response = await fetch(`${Plansurl}/ctopup-product-api/addplan?username=${username}`, OPTIONS);
    const data1 = await response.json();

    setmessage(data1.body.message);
    if (data1.body.status == 201){
  setShowPopup(true);
    }
    else{
        setShowPopup(true);
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    setAlertPopupMsg("Network or server error!");
    setAlertPopupType("error");
    setShowAlertPopup(true);
  }

}

  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  const selectedDate = new Date(
    Math.min(currentDate.getFullYear(), 9999),
    currentDate.getMonth(),
    currentDate.getDate()
  );
  const formattedSelectedDate = `${selectedDate.getFullYear()}-${(
    selectedDate.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${selectedDate.getDate().toString().padStart(2, "0")}`;


    const handleClosePopup = () =>{
 window.location.href = "/AddPlanConfig";

    }

    const handleClosePopup1 = (e) => {
  e.preventDefault();
  if(otp !== '') {
    fetchValidateOtp();
    setmessage('');   
  }
else {
  setmessage('otp is required');
setOtppop("");
setOtpMessage("");
}
};

  return (
    <>
      <div className="head mt-3">
        <h3>Add New Plan Information</h3>
      </div>
      <div className="card" style={{ backgroundColor: "lightgray" }}>
        <form onSubmit={handleSubmit}>
          <div className="row m-2">
            <label className="form-label col-4">
              Operator
              <select className="form-select" name="operator" onChange={handleChange} value={inputs.operator}>
                <option value="">Select Operator</option>
                <option value="BSNL">BSNL</option>
              </select>
                 {errors.operator && <p style={{ color: "#fc692a" }}>{errors.operator}</p>}
            </label>

            <label className="form-label col-4">
              Select Circle
              <select
                className="form-select"
                name="circle"
                value={inputs.circle}
                onChange={handleChange}
              >
                <option value="">Select Circle</option>
                                         {Array.isArray(circles) && circles.map((circle) => (
  <option key={circle.circleId} value={circle.circleId}>
    {circle.circleName}
  </option>
))}

              </select>
              {errors.circle && <p style={{ color: "#fc692a" }}>{errors.circle}</p>}
            </label>

            <label className="form-label col-4">
              Type
              <select className="form-select" name="type" onChange={handleChange} value={inputs.type}>
                <option value="">Select Type</option>
                <option value="STV">STV</option>
                <option value="PLAN">PLAN</option>
                <option value="TOPUP">TOPUP</option>
                <option value="PV">PV</option>
                <option value="FRC">FRC</option>
                   
                
              </select>
               {errors.type && <p style={{ color: "#fc692a" }}>{errors.type}</p>}
            </label>
          </div>

          <div className="row m-2">
            <label className="form-label col-4">
              Tab Name
              <select className="form-select" name="tabName" onChange={handleChange} value={inputs.tabName}>
                <option value="">Select Tab Name</option>
                
                <option value="UNLIMITED">UNLIMITED</option>
                <option value="2G/3G">2G/3G</option>
                <option value="PLANVOUCHER">PLANVOUCHER</option>
                <option value="RECHARGE">RECHARGE</option>                
                <option value="RATECUTTER">RATECUTTER</option>
                <option value="ROAMING">ROAMING</option>
                <option value="TOPUP">TOPUP</option>
                <option value="FULL TALK TIME">FULL TALK TIME</option>
                <option value="FRC">FRC</option>
                <option value="INT_ROAMING">INT_ROAMING</option>   
                <option value="UNLIMITED">UNLIMITED</option>
                <option value="RECOMMENDED">RECOMMENDED</option>
              </select>
               {errors.tabName && <p style={{ color: "#fc692a" }}>{errors.tabName}</p>}
            </label>

            <label className="form-label col-4">
              Denomination
              <input
                className="form-input"
                name="denomination"
                type="text"
                value={inputs.denomination}
                onChange={handleChange}
                placeholder="Enter Denomination"
              />
                 {errors.denomination && <p style={{ color: "#fc692a" }}>{errors.denomination}</p>}
            </label>

            <label className="form-label col-4">
              Talk Value
              <input
                className="form-input"
                name="talkvalue"
                type="text"
                value={inputs.talkvalue}
                onChange={handleChange}
                placeholder="Enter Talk Value"
              />
               {errors.talkvalue && <p style={{ color: "#fc692a" }}>{errors.talkvalue}</p>}
            </label>
          </div>

          <div className="row m-2">
            <label className="form-label col-4">
              Validity
              <input
                className="form-input"
                name="validity"
                type="text"
                value={inputs.validity}
                onChange={handleChange}
                placeholder="Enter Validity"
              />
               {errors.validity && <p style={{ color: "#fc692a" }}>{errors.validity}</p>}
            </label>

            <label className="form-label col-4">
              Description
              <input
                className="form-input"
                name="description"
                type="text"
                value={inputs.description}
                onChange={handleChange}
                placeholder="Enter Description"
              />
               {errors.description && <p style={{ color: "#fc692a" }}>{errors.description}</p>}
            </label>

            <label className="form-label col-4">
              Country
              <select
                className="form-select"
                name="country"
                value={inputs.country}
                onChange={handleChange}
              >
                <option value="">Select Country</option>
                <option value="IND">INDIA</option>
              </select>
               {errors.country && <p style={{ color: "#fc692a" }}>{errors.country}</p>}
            </label>
          </div>

          <div className="row m-2">
            <label className="form-label col-4">
              From Date
              <input
                className="form-input"
                type="date"
                name="startDate"
                value={inputs.startDate}
                onChange={handleChange}
                max={formattedSelectedDate}
              />
               {errors.startDate && <p style={{ color: "#fc692a" }}>{errors.startDate}</p>}
            </label>

            <label className="form-label col-4">
              To Date
              <input
                className="form-input"
                type="date"
                name="endDate"
                value={inputs.endDate}
                onChange={handleChange}
                max={formattedSelectedDate}
              />
               {errors.endDate && <p style={{ color: "#fc692a" }}>{errors.endDate}</p>}
            </label>
          </div>

          <div className="my-2 me-5 mx-5 col d-flex justify-content-end">
            <button
              className="buton btn text-white m-3 me-2"
              style={{ backgroundColor: "#fc692a" }}
              type="submit"
            >
              Submit
            </button>
            <button
              className="buton btn text-white m-3"
              style={{ backgroundColor: "#fc692a" }}
              type="button"
           onClick={handleClosePopup}
            >
              Cancel
            </button>
          </div>
        </form>
            {showPopup && (
          <div className="popup ">
            <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              <p>{message}</p>
              <button
                className='border-0 rounded text-white m-3 '
                onClick={handleClosePopup}>OK</button>
            </div>
          </div>
        )}
                {showPopup2 && (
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
                    onClick={handleClosePopup1}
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
      <MessagePopup show={showAlertPopup} message={alertPopupMsg} type={alertPopupType} onClose={() => setShowAlertPopup(false)} />
      </div>
    </>
  );
}

export default AddNewPlan;
