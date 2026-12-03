
import React from 'react'
import { useState , useEffect } from 'react';
// import Baseurl, { baseurlotp, Userurl } from '../Baseurl';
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
   zoneId:"",
  circleId:"",
  seqNo:"",
  number_series:"",  
  inId:"",
    username: username1,
  });
 
  
  const [showPopup, setShowPopup] = useState(false);
  useEffect(() => {
    fetchCircles();
   
  }, []);
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60); // 3 minutes in seconds
 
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
    setShowPopup(true);
    window.location.reload();
  }
 
  // Circles api //
 
  const fetchCircles = async () => {
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsid=${hrmsId}`);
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
  console.log("pavan")
  const isEmpty = Object.values(inputs).some((value) => value.trimStart() === "");
  if (isEmpty) {
    const newErrors = {};
    for (const key in inputs) {
      if (inputs[key].trimStart() === "") {
        newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      }
    }
    setErrors(newErrors);
  }
  if (
  
    inputs.seqNo !== "" &&
    inputs.inId !== '' &&
    inputs.circleId !== '' &&
    inputs.number_series !== ''
    
 
  
  ) {
    console.log("radha")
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
  };
  try {
    const response = await fetch(`${baseurlotp}/ctopup/otpGenerate?msisdn=${cleanedPhoneNumber}&operation=mnpNumber`, OPTIONS);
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
    const response = await fetch(`${baseurlotp}/ctopup/validateOtp?otp=${otp}&operation=mnpNumber&msisdn=${cleanedPhoneNumber}`, OPTIONS);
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
    setShowPopup(false);
    fetchValidateOtp();
    setmessage('');   
  }
else {
  setmessage('otp is required');
  setOtpMessage("");
}
};
const handleOkPopup = () => {
  window.location.reload();
};
 
// Wallet adjustment api  //
 
const handleApplyChange = async () => {
  console.log(inputs);
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inputs)
  
  };
  console.log(OPTIONS);
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/saveNumberSeries`, OPTIONS);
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
    <div className='container mt-3'>
            <div className="head   ">
        <h3>Add Number series</h3>
            </div>
      <div className='card ' style={{ background: 'lightgray' }}>

            <form onSubmit={handleSubmit}>
            <div className='row m-2'>
            <label className='form-label col-4' htmlFor="">
                Enter Number Series
                <input className='form-input' onChange={handleChange}
                 disabled={showPopup}
                 name='number_series' value={inputs.number_series} 
                 type="text" placeholder='Enter Number Series' />
                {errors.number_series ? <p style={{ color: "#fc692a" }}>
               {"Number Series is required"}</p> : ''}
              </label>
              <label className='form-label col-4' htmlFor="">
                Enter INID
                <input className='form-input'
                 onChange={handleChange} name='inId'
                 disabled={showPopup}
                  value={inputs.inId} type="text" placeholder='Enter INID' />
                     {errors.inId ? <p style={{ color: "#fc692a" }}>{errors.inId}</p> : ''}
              </label>
              <label
                htmlFor="circleDropdown"
                className="col-sm col-md col-lg col-xl col-xxl form-label"
              >
            Circle Name<span style={{ color: '#fc692a' }}>*</span>
                <select
                  className="form-select"
                  id="circleDropdown"
                  onChange={handleCircleChange}
                  name="circleId"
                  value={inputs.circleId}
                  disabled={showPopup}
                >
                  <option value="">Select Circle </option> Default option
                  {circles.map((circle) => (
                    <option key={circle.circleId} value={circle.circleId}>
                      {circle.circleName}
                    </option>
                  ))}
                </select>
                {/* {errors.circleId ? <p style={{ color: "#fc692a" }}>
                  {errors.circleId}</p> : ''} */}
                              {errors.circleId ? <p style={{ color: "#fc692a" }}>{errors.circleId}</p> : ''}
              </label>
            </div>
            <div className='row m-2'>
            <label className='form-label col-4' htmlFor="">
                Enter Seq No
                <input className='form-input' onChange={handleChange} name='seqNo' value={inputs.seqNo} type="tel" placeholder='Enter Seq No' />
                {errors.seqNo ? <p style={{ color: "#fc692a" }}>{errors.seqNo}</p> : ''}
              </label>
              {/* <label className='form-label col-4' htmlFor="">
                Enter Circle Id
                <input className='form-input' type="text" onChange={handleCircleChange}  name='circleId' value={inputs.circleId} placeholder='Enter Circle Id' />
              </label> */}
              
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
         <div style={{display:'flex', justifyContent:'center'}}>
         <button
            // onClick={completeformSetup}
            style={{ backgroundColor: "#fc692a", }}
            className=" buton  btn text-white m-3 me-5"
            type="submit"
            
          >
            Submit
          </button>
          <button
            // onClick={completeformSetup}
            style={{ backgroundColor: "#fc692a", }}
            className=" buton  btn text-white m-3 me-5"
            type="button"
            
          >
            Delete
          </button>
         </div>
            </form>
    </div>
    </div>
  )
}
 
export default AddNumberSeries
 
