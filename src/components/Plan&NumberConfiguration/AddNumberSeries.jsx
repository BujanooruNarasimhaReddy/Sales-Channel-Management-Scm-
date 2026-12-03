
import React from 'react'
import { useState , useEffect } from 'react';
// import Baseurl, { baseurlotp, localotp, Userurl } from '../Baseurl';
 import {getUserurl , getbaseurlotp } from "../../ConfigLoader";

const AddNumberSeries =() => {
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
         

  const hrmsid = localStorage.getItem('hrmsid');
  const hrmsId = hrmsid.replace(/"/g, '');
  const username = localStorage.getItem('username');
  const username1 = username.replace(/"/g, '');
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
      const zoneid = localStorage.getItem("zoneid");
  let zone_id = "";

  if (zoneid) {
    zone_id = zoneid.replace(/"/g, "");
  }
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
 
  const [errors, setErrors] = useState('');
 
  const [selectedCircle, setSelectedCircle] = useState([]);

  const [inputs, setInputs] = useState({
 
  circleId:"",
  // seqNo:"",
  numberSeries:"", 
  numberSeriesId:"", 
  inId:1,
    username: username1,
    
  });
 
    useEffect(() => {
  setInputs(prev => ({
    ...prev,
    numberSeriesId: prev.numberSeries
  }));
}, [inputs.numberSeries]);

  const [showPopup, setShowPopup] = useState(false);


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
  }, [RoleId, zone_id, hrmsid , baseurlotp , Userurl]);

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
  }
};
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
    setOtp("");
    setOtppop("");
    setmessage("");
  }
  const handleCancelPopup = () => {
    setmessage('');
    setOtp('');
    setShowPopup(false);
    // window.location.reload();
  }
 
  // Circles api //
 
  const fetchCircles = async () => {
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsId}`);
      const datacir = await response.json();
      setCircles(datacir.data);
      console.log(datacir.data);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  const handleCircleChange = (event) => {
    const selectedCircleId = event.target.value;
 
    // Update circleId and selectedCircle states
    setSelectedCircle(selectedCircleId);
    const { name, value} = event.target;
    var processedValue = value;
    // Update inputs state
    setInputs((prevInputs) => ({
        ...prevInputs,
        circleId:selectedCircleId,
    }));
    setErrors({ ...errors, [name]: processedValue.trimStart() ? '' : `${name} is required` });
};
 
const handleSubmit = (e) => {
  e.preventDefault();
  setTimerActive(true);
  setSeconds(60);
   setOtp("");
    setOtppop("");
    setmessage("");
  console.log("pavan")
  const isEmpty = Object.values(inputs).some(
  (value) => typeof value === "string" && value.trim() === ""
);

if (isEmpty) {
  const newErrors = {};
  for (const key in inputs) {
    if (typeof inputs[key] === "string" && inputs[key].trim() === "") {
      newErrors[key] =
        `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
    }
  }
  setErrors(newErrors);
}

  if (
  
  
    inputs.circleId !== '' &&
    inputs.numberSeries !== ''
    

  ) {
  
    fetchSendOtp();
    
  }
 
};
const handleChange = (event) => {
  const { name, value , type} = event.target;
  var processedValue = value;
  if (type === 'tel') {
    processedValue = value.replace(/\D/g, '');
    processedValue = processedValue.slice(0, 15);
  }
  if (name === 'inId') {
    processedValue = value.replace(/\D/g, '');
    processedValue = processedValue.slice(0, 5);
  }
  if (name === 'numberSeries') {
    processedValue = value.replace(/\D/g, '');
    processedValue = processedValue.slice(0, 5);
  }
  setInputs({
    ...inputs,
    [name]: processedValue,
  });
  setErrors({ ...errors, [name]: processedValue.trimStart() ? '' : `${name} is required` });
}
 
//   Send Otp api //
 
const fetchSendOtp = async () => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "AddnumberSeries"})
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
      setShowPopup1(true)
      handleApplyChange();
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
 
const handleClosePopup = (e) => {
  e.preventDefault();
  if(otp !== '') {

    fetchValidateOtp();
    setmessage('');   
  }
else {
  setmessage('otp is required');
  setOtpMessage("");
}
};
const handleOkPopup = () => {
 window.location.href='/AddNumberSeries'

};
 
// ADD NUMBER SERIES API //
 
const handleApplyChange = async () => {
  console.log(inputs);
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inputs)
  
  };
  console.log(OPTIONS);
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/addnumberseries?username=${username1}`, OPTIONS);
    const data = await response.json();
    console.log(data);
    setAddMnp(data.message);
    console.log(data.message);
    if (data.status == 200) {
      setAddMnp(data.message);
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
 
 
const handleOtpChange = (e) => {
  const { name, value, type } = e.target;
  let processedValue = value;
  if (type === "tel") {
    processedValue = value.replace(/\D/g, "");
  setOtp(processedValue);
}
}
  return (
    <div className='container'>
         <div className="head mt-3 ">
        <h5>Add Number series</h5>
        
            </div>
      <div className='card ' style={{ background: 'lightgray' }}>
   
            <form onSubmit={handleSubmit}>
            <div className='row m-2 mt-4'>
            <label className='form-label col-4' htmlFor="">
                Enter Number Series
                <input className='form-input'
                 onChange={handleChange}
          disabled={showPopup || showPopup1}
                 name='numberSeries' 
                 value={inputs.numberSeries}
                 maxLength={5} 
                 
                 type="text" placeholder='Enter Number Series' />
                {errors.numberSeries ? <p style={{ color: "#fc692a" }}>
                {"NumberSeries is required"}</p> : ''}
              </label>
             
               <label
                htmlFor="circleDropdown"
                className="col-4 form-label"
              >
            Circle Name<span style={{ color: '#fc692a' }}>*</span>
                <select
                  className="form-select"
                  id="circleDropdown"
                  disabled={showPopup || showPopup1}
                  onChange={handleCircleChange}
                  name="circleId"
                  value={inputs.circleId}
                >
                <option value="">Select Circle</option>
                                             {Array.isArray(circles) && circles.map((circle) => (
  <option key={circle.circleId} value={circle.circleId}>
    {circle.circleName}
  </option>
))}
                </select>
                {errors.circleId ? <p style={{ color: "#fc692a" }}>
                {"CircleId is required"}</p> : ''}
              </label>
            </div>
           
     
         <div className='ms-2' >
         <button
            // onClick={completeformSetup}
            style={{ backgroundColor: "#fc692a", }}
            className=" buton  btn text-white m-3 me-5"
            type="submit"
            
          >
            Submit
          </button>
       
         </div>
            </form>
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
    </div>
    </div>
  )
}
 
export default AddNumberSeries
 
