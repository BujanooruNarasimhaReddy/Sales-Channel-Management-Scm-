import React from 'react'
import { useState , useEffect } from 'react';
// import Baseurl, { baseurlotp, Userurl } from '../Baseurl';
   import {getUserurl , getbaseurlotp  } from "../../ConfigLoader";
import { useNavigate , useLocation } from 'react-router-dom';
const ModifyMnpedit =() => {

  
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
                    
                   

    const location = useLocation();
    const { apiData } = location.state;
    const mod = apiData.data
    const history = useNavigate();
  const hrmsid = localStorage.getItem('hrmsid');
  const hrmsId = hrmsid.replace(/"/g, '');
  const username = localStorage.getItem('username');
  const username1 = username.replace(/"/g, '');
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const [circles, setCircles] = useState([]);
  const [circleId, setCircleId] = useState([]);
  const [message,setmessage] = useState('');
  const [otp, setOtp] = useState('');
  const [AddMnp , setAddMnp] = useState("");
  const [otppop, setOtppop] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [otpmessage, setOtpMessage] = useState('');
  const mobileNumber =usermsdin.replace(/"/g, '');
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
  const [modData, setValue] = useState(mod);
  const [errors, setErrors] = useState('');
  const [Operation , setOperation] = useState("");
  const [selectedCircle, setSelectedCircle] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopupd, setShowPopupd] = useState(false);
  
  const zoneid = localStorage.getItem("zoneid");
  let zone_id = "";

  if (zoneid) {
    zone_id = zoneid.replace(/"/g, "");
  }
    const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');
  console.log("pavan"+RoleId);
  useEffect(() => {
    // Defensive: Only fetch if required values are present
    if (RoleId && zone_id && hrmsid) {
      if (RoleId === "1"   ) {
         fetchCircless();
       
      } else {
        fetchCircles();
      }
    } else {
      setCircles([]);
    }
  }, [RoleId, zone_id, hrmsid , baseurlotp]);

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
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60); // 3 minutes in seconds
 
  const start = Date.now();
useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        const millis = Date.now() - start;
        setSeconds(prevSeconds => prevSeconds -  `${Math.floor(millis / 1000)}` );
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);
 
  const ResendOtp = () => {
    setTimerActive(true);
    setSeconds(60);
    fetchSendOtp();
   setOtpMessage(false);


  }
  const handleCancelPopup = () => {

    setmessage('');
    setOtp('');
    setShowPopup(false);
    setTimerActive("");
    // window.location.reload();
  }
 
  // Circles api //
 
  const fetchCircles = async () => {
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsId}`);
    
      const datacir = await response.json();
      setCircles(datacir.data);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  const handleCircleChange = (event) => {
    const selectedCircleId = event.target.value;
 
    // Update circleId and selectedCircle states
    setSelectedCircle(selectedCircleId);
    const { name, value , type} = event.target;
    var processedValue = value;
    // Update inputs state
    setValue((prevInputs) => ({
        ...prevInputs,
        circleId:selectedCircleId,
    }));
    setErrors({ ...errors, [name]: processedValue.trimStart() ? '' : `${name} is required` });
};
 
const handleSubmit = (e) => {
  e.preventDefault();
  console.log("pavan");
setOperation("ModifyMnp")
  let newErrors = {};

  // Check for empty fields
  Object.keys(modData).forEach((key) => {
    if (typeof modData[key] === "string" && modData[key].trim() === "") {
      newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
    }
  });

  // Ensure mobile number is exactly 10 digits
  if (!modData.msisdn || modData.msisdn.length !== 10) {
    newErrors.msisdn = "Please enter a valid mobile number";
  }

  // If there are errors, update state and prevent submission
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  console.log("cmae");

  // Proceed with OTP sending
  if (modData.circleId !== "") {
    console.log("radha");
    fetchSendOtp();
    setShowPopup(false);
    setTimerActive(true);
    setOtpMessage(false);
    setSeconds(60);
    setmessage("");
    setOtp("");
  }
};



useEffect(() => {
  setValue(prevState => ({
    ...prevState,
    username: username1
  }));
}, [username1]);
 
const msisdnChange = (event) => {
  const { name, value, type } = event.target;
  let processedValue = value.replace(/\D/g, "").slice(0, 10); // Allow only numbers & limit to 10 digits
setValue((prev) => ({
    ...prev,
    [name]: processedValue,
  }));

  // Show error if the field is empty or not 10 digits
  setErrors((prev) => ({
    ...prev,
    [name]: processedValue.length === 10 ? "" : "Please enter a valid mobile number",
  }));
};


const recipientChange = (event) => {
  const { name, value, type } = event.target;

  let processedValue = value;

  if (type === 'tel') {
    // Remove non-numeric characters
    processedValue = value.replace(/\D/g, '');
    // Limit to 15 characters
    processedValue = processedValue.slice(0, 5);
  }
  //  else {
  //   // Check if value is a string before calling trimStart()
  //   processedValue = typeof value === 'string' ? value.trimStart() : value;
  // }

  setValue({
    ...modData,
    [name]: processedValue,
  });

  // Update errors state accordingly
  setErrors({
    ...errors,
    [name]: processedValue ? '' : `${name} is required`,
  });
};

 
//   Send Otp api //
 
const fetchSendOtp = async () => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ msisdn: cleanedPhoneNumber, operation: '10069', topic: Operation })
  };
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
    const data = await response.json();
    console.log(data);
    if (data.status === 200) {
      setShowPopup(true);
      setTimerActive(true);
    } else {
      setShowPopup1(true);
      setOtp('');
      setShowPopup(false);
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
    const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}
      &operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
    const data = await response.json();
    console.log(data);
    setOtpMessage(data.message)
    if (data.status == 200) {
      handleApplyChange1();
      setShowPopup(false);
      setOtp('');
      setOtppop(true);
    }
    else {
      setShowPopup1(false)
      setOtp('');
      setOtppop(true);
      setOtpMessage(data.message)
    }
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
};
const handleApplyChange1 = async () => {
  console.log(modData);
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(modData)
  
  };
  console.log(OPTIONS);
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/modifyMnpData`, OPTIONS);
    const data = await response.json();
    console.log(data);
    setAddMnp(data.message);
    console.log(data.message);
    if (data.status == 200) {
      setShowPopup1(true);
    }
    else if (data.status == 400) {
      setAddMnp(data.message);
      setShowPopup1(true);
    } else if (data.status == 404) {
      setAddMnp(data.message);
      setShowPopup1(true);
    }
    else{
      setAddMnp(data.message);
    }
  } catch (error) {
    console.error("Error fetching MNP:", error);
  }
};
 
const handleClosePopup = (e) => {
  e.preventDefault();
  // Restrict: OTP must be 6 digits
  if (!otp || otp.length !== 6 || !/^[0-9]{6}$/.test(otp)) {
    setmessage('OTP must be a 6-digit number');
    setOtpMessage('');
    setOtppop(true);
    return;
  }
  // Validate for ModifyMnp
  if (Operation === "ModifyMnp") {
    fetchValidateOtp();
    setmessage('');
    return;
  }
  // Validate for DeleteMnp
  if (Operation === "DeleteMnp") {
    fetchValidateOtp1();
    setmessage('');
    return;
  }
  // If topic not set
  setmessage('Please select a valid operation before submitting OTP.');
  setOtppop(true);


};

const handleOkPopup = () => {
  setShowPopup(false);

  history('/ModifyMnp')
};
 
const handleOtpChange = (e) => {
  const { name, value, type } = e.target;
  let processedValue = value;
  if (type === "tel") {
    processedValue = value.replace(/\D/g, "");
  setOtp(processedValue);
}
}
const Deleteapi = (e) => {
  e.preventDefault();
setOperation("DeleteMnp")
  console.log("pavan");

  let newErrors = {};

  // Check for empty fields
  Object.keys(modData).forEach((key) => {
    if (typeof modData[key] === "string" && modData[key].trim() === "") {
      newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
    }
  });

  // Ensure mobile number is exactly 10 digits
  if (!modData.msisdn || modData.msisdn.length !== 10) {
    newErrors.msisdn = "Please enter a valid mobile number";
  }

  // If there are errors, update state and prevent submission
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  console.log("cmae");

  // Proceed with OTP sending
  if (modData.recipientNo !== "" && modData.circleId !== "") {
    console.log("radheysyam");
    setShowPopup(true);
    fetchSendOtp1();
    setShowPopup(false);
    setTimerActive(true);
    setOtpMessage(false);
    setSeconds(60);
    setmessage("");
    setOtp("");
  }
};

const fetchSendOtp1 = async () => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "DeleteMnp"})
  };
  try {
       const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
    const data = await response.json();
    console.log(data)
    if (data.status == 200) {
      setShowPopup(true);
      setTimerActive(true);  
    }
    else {
      showPopup1(true);
      setOtp('');
      setShowPopup(false);
    }
 
  } catch (error) {
    console.error("Error Fetching wallet Adjustment:", error);
  }
};
const fetchValidateOtp1 = async () => {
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
        setShowPopup(false);
      handleApplyChange();
      setOtp('');
      setOtppop(true);
    }
    else {
      setShowPopup1(false)
      setOtp('');
      setOtppop(true);
      setOtpMessage(data.message);
    }
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
};
const handleApplyChange = async () => {
  console.log(modData);

  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(modData)
  
  };
  console.log(OPTIONS);
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/deleteMnp?msisdn=${modData.msisdn}&username=${username1}`, OPTIONS);
    const data = await response.json();
    console.log(data);
    setAddMnp(data.message);
    console.log("delete");
    console.log(data.message);
    if (data.status == 200) {
      setShowPopup1(true);
    }
    else if (data.status == 400) {
      setShowPopup1(true);
    } else if (data.status == 404) {
      setShowPopup1(true);
    }
    else{
      setAddMnp(data.message);
    }
  } catch (error) {
    console.error("Error fetching MNP:", error);
  }
};

  return (
    <>

<div className="head  mt-3 ">
        <h3>Modify MNP</h3>
            </div>
   
    <div className=' card  me-3' style={{ backgroundColor:'lightgray'}}>
        <form onSubmit={handleSubmit}>
         <div className='row m-2'>
         <label className='form-label col-4' htmlFor="">
            Enter Msisdn
            <input className='form-input'
            type='tel'
            onChange={msisdnChange}
             disabled={showPopup || showPopup1 || showPopupd }
            maxLength={10}
            name='msisdn' value={modData.msisdn} placeholder='Enter Msisdn' />
              {errors.msisdn ? <p style={{ color: "#fc692a" }}>{errors.msisdn}</p> : ''}
          </label>
          <label
                htmlFor="circleDropdown"
                className="col-4 form-label"
              >
            Circle Name<span style={{ color: '#fc692a' }}>*</span>
                <select
                  className="form-select"
                  id="circleDropdown"
                  onChange={handleCircleChange}
                  name="circleId"
                  disabled={showPopup || showPopup1 || showPopupd }
                  value={modData.circleId}
                >
                  <option value="">Select Circle </option> Default option
                                       {Array.isArray(circles) && circles.map((circle) => (
  <option key={circle.circleId} value={circle.circleId}>
    {circle.circleName}
  </option>
))}

                </select>
                {errors.circle_id ? <p style={{ color: "#fc692a" }}>
                  {errors.circle_id}</p> : ''}
              </label>
     
         </div>
        {showPopup && (
        <div className="popup ">
          <div className="popup-content p-2">
            <label
              className='form-label d-flex align-items-center ms-3'>Enter Otp Received for the {maskedNumber}</label>
            <input className='form-input  w-100 '
              type="tel" placeholder="Enter Otp Number"
              required
              maxLength={8}
              name="otp"
              onChange={handleOtpChange}
              value={otp}
            />
  <span  style={{ color: "#fc692a", textAlign: 'center' }}>{message}</span>
            <div className='d-flex justify-content-between align-items-center mt-1'>
              {timerActive ? (
                <div className="timer m-1 ">
                  Time Remaining: {Math.floor(seconds / 60)}:{seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
                </div>
              ) : (
                <span style={{ textDecoration: 'underline', color: 'blue', cursor: 'pointer' }} onClick={ResendOtp}>
                  Resend OTP
                </span>
              )}
              {otppop ? <span style={{ color: "#fc692a", textAlign: 'center' }}>{otpmessage}</span> : ''}
            </div>
 
            <div className='d-flex justify-content-end mt-2'>
              <button
                className='border-0 rounded text-white m-1'
                onClick={handleClosePopup}
              >
                Submit
              </button>
              <button
                className='border-0 rounded text-white m-1'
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
            <p>{AddMnp}</p>
            <button
              className='border-0 rounded text-white m-3 '
              onClick={handleOkPopup}>OK</button>
          </div>
        </div>
      )}
         <div className='me-5' style={{display:'flex', justifyContent:'center'}}>
         <button
          //  onClick={handleSubmit1}
            style={{ backgroundColor: "#fc692a", }}
            className=" buton  btn text-white m-3 "
            type="submit"
          >
            Submit
          </button>
          <button
  style={{ backgroundColor: "#fc692a" }}
  className="buton btn text-white m-3 me-2"
  type="button"
  onClick={Deleteapi}
>
  Delete
</button>
<button
               className=" buton  btn text-white m-3 me-5"
                onClick={handleOkPopup}
                style={{ backgroundColor: "#fc692a", }}
                >
                Cancel
              </button>
 
         </div>
        </form>
    </div>
    </>
  )
}
 
export default  ModifyMnpedit;

 
