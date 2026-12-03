import React, { useState, useEffect } from 'react'
import "../WalletManagement/Dealerstatus.css";
// import Baseurl, { baseurlotp, Userurl } from '../Baseurl';
import {getUserurl , getbaseurlotp } from "../../ConfigLoader"
const ModifyUserStatus = () => {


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

          const [showStatuses1, setshowStatuses1] = useState(false);
    const [showStatuses3, setshowStatuses3] = useState(false);
      const [showStatuses2, setshowStatuses2] = useState(false);
           const [showStatuses4, setshowStatuses4] = useState(true);
  const [statusMessage, setStatusMessage] = useState('');
          const [showStatuses5, setshowStatuses5] = useState(false);
  useEffect(() => {
    if (statusMessage === "Active") {
      setshowStatuses1(true);
      setshowStatuses2(false);
      setshowStatuses3(false);
      setshowStatuses5(false);
      setshowStatuses4(false);
    } else if (statusMessage === "InActive") {
      setshowStatuses1(false);
      setshowStatuses2(true);
      setshowStatuses3(false);
      setshowStatuses5(false);
      setshowStatuses4(false);
    } else if (statusMessage === "Deleted") {
      setshowStatuses1(false);
      setshowStatuses2(false);
      setshowStatuses3(true);
      setshowStatuses4(false);
      setshowStatuses5(false);
    }
      else if (statusMessage === "Blocked") {
      setshowStatuses1(false);
      setshowStatuses2(false);
      setshowStatuses3(false);
      setshowStatuses4(false);
      setshowStatuses5(true);
    }
     else if (statusMessage === "") {
      setshowStatuses1(false);
      setshowStatuses2(false);
      setshowStatuses3(false);
      setshowStatuses4(true);
    }
    
  }, [statusMessage]);


  const username1 = localStorage.getItem("username");
  const username = username1.replace(/"/g, '');
console.log(username);
  const usermsdin = localStorage.getItem('mssdin');
  const usermssdin = usermsdin.replace(/"/g, '');
  const [userName, setUserName] = useState('');
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [dealerstatus, setDealerstatus] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [Status, setStatus] = useState('');
  const [show, setShow] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
 const [otpmessage,setOtpMessage] = useState('');
 const[message,setmessage] = useState('');
 const [isBlur , setIsBlur] = useState(false);

 const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
 const mobileNumber =usermsdin.replace(/"/g, '');
 const last4Digits = mobileNumber.slice(-4);
 const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");

// Timer State /// 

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
  setmessage("");
  setOtp("");
  setOtppop("");
  setOtpMessage(false);
}

  //   Send OTP Verficiation //

  const fetchSendOtp = async () => {

    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Modifyuserstatus"}) 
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
        setOtp('');
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };


  // Validation  OTP  //

  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }
    try {
     const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS); 
      const data = await response.json();
    setOtpMessage(data.message);
      if (data.status === 200) {
        fetchOtpVerfication();
        setShowPopup(false);
        setOtpMessage(false);
      }
      else {
        setOtp('');
        setOtppop(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
      setOtpMessage("Not valid otp")
    }
  };

  // Dealer Status Api  //
  const fetchOtpVerfication = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    };
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/userStatusChangewithHrmsIdandUsername?hrmsId=${inputs.hrms_id}&username=${userName}&guiUsername=${username}&status=${Status}`, OPTIONS);
      const data = await response.json();
      setDealerstatus(data.message);
      if (data.status == 200) {
        setShowPopup1(true);
      } 
     
      else{
        setShowPopup1(true);
      }
    } catch (error) {
      console.error("Error fetching Status:", error);
      setShowPopup1(true);
    }
  };

  const handleStatusChange = (e) => {
    const selectedOption = e.target.value;
    setStatus(selectedOption);
    console.log('Selected value:', selectedOption);
  }


  const handleMobileNumberChange = (e) => {
    const { value } = e.target;
    setUserName(value);
    
  }

  useEffect(() => {
    if (userName.length >= 6) { // Ensure userName is not empty
      callstatuscheckapi();
    }
  }, [userName]); // Trigger the effect when userName changes

  const callstatuscheckapi = async () => {
    const OPTIONS = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    };
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/userStatusCheck?username=${userName}`, OPTIONS);
      const data = await response.json();
      setApiResponse(data.message);
 setStatusMessage(data.message);
      if(data.status === 200){
        setShow(true);
      }
      else{
        setShow(true);
      }
      console.log("STATUS CHECK API final RESP :" + apiResponse);
    } catch (error) {
      console.error("Error fetching circles:", error)
    }
  }
  const handleMobileNumberSubmit = (e) => {
    e.preventDefault();
    setTimerActive(true);
    setSeconds(60); 
    fetchSendOtp();  
    setmessage("");
    setOtp("");
    setOtppop("");
    setOtpMessage(false);
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    if(otp !== '') {
      fetchValidateOtp();
      setmessage('');
      
    }
  else {
    setmessage('otp is required');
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

  const handlecancelReload = () => {
    setInputs({
          hrms_id:"",
    
        })
        setStatus('');
  setUserName('');
  setShowPopup1(false);
  setShow(false);
  setShowPopup(false);
  }
  const handleOkPopup = () => {
  
        setInputs({
          hrms_id:"",
    
        })
        setStatus('');
  setUserName('');
  setShowPopup1(false);
  setShow(false);
  setShowPopup(false);
  }

 const handleCancelPopup = () => {
 setOtp('');
 setShowPopup(false);
setmessage(''); 
     setInputs({
          hrms_id:"",
    
        })
        setStatus('');
  setUserName('');
  setShowPopup1(false);
  setShow(false);
  setShowPopup(false);
 }

 const blurClass = (isBlur || showPopup) ? 'blur-form' : '';
 const formStyles = {
   filter: (isBlur || showPopup) ? 'blur(px)' : 'none', // Apply the blur effect conditionally
   pointerEvents: (isBlur || showPopup) ? 'none' : 'auto', // Disable pointer events conditionally
 };
const [inputs,setInputs] = useState({
  hrms_id:'',
  // username:''
})
const handlehrmsid = (event) => {
  const { name, value, type } = event.target;
  let processedValue = value;
  if (type === "tel") {
      processedValue = value.replace(/[^\d.]/g, "");
      processedValue = processedValue.slice(0, 15);
  }
  setInputs({
      ...inputs,
      [name]: processedValue.trimStart(),
  });
};

  return (
    <>
    <div className='heading-wallet mt-3'>
          <h4 >Change User Status</h4>
        </div>
      <form onSubmit={handleMobileNumberSubmit}   className='card  me-3' style={{ background: 'lightgray' }} >
        
        <div className='row m-2'>
          <label className='form-label col-4 '>User Name 
          <span style={{ color: '#fc692a' }}> *</span>
            <input className='form-input '
              type="text"
              disabled={showPopup || showPopup1}
              placeholder="Enter User Name"
              required
              name="userName"
              onChange={handleMobileNumberChange}
              value={userName}
             
            ></input>
          </label>
         <label className='form-label mt-2  col-4'>HRMS Id <span style={{ color: '#fc692a' }}>*</span>
<input className='form-input '
                      type="tel"
                       placeholder="Enter Hrms Id"
                       maxLength={10}
                      required
                      disabled={showPopup}
                      name="hrms_id"
                    onChange={handlehrmsid}
                      value={inputs.hrms_id}
                  
></input>
</label>
{showStatuses1 &&(
          <label className='form-label col-4 '>Status
          <span style={{ color: '#fc692a' }}> *</span>
            <select className='form-select'
              onChange={handleStatusChange}
              value={Status}
              name="Status"
              required
              disabled={showPopup || showPopup1}  >
              <option value="">--Select Status--</option>
              
              <option value="2">Inactive</option>
              <option value="4">Deleted</option>
            </select>
          </label>
)}
{showStatuses2 &&(
          <label className='form-label col-4 '>Status
          <span style={{ color: '#fc692a' }}> *</span>
            <select className='form-select'
              onChange={handleStatusChange}
              value={Status}
              name="Status"
              required
              disabled={showPopup || showPopup1}  >
              <option value="">--Select Status--</option>
              <option value="1">Active</option>
         
              <option value="4">Deleted</option>
            </select>
          </label>
)}
{showStatuses3 &&(
          <label className='form-label col-4 '>Status
          <span style={{ color: '#fc692a' }}> *</span>
            <select className='form-select'
              onChange={handleStatusChange}
              value={Status}
              name="Status"
              required
              disabled={showPopup || showPopup1}  >
              <option value="">--Select Status--</option>
              <option value="1">Active</option>
              <option value="2">Inactive</option>
             
            </select>
          </label>
)}
{showStatuses5 &&(
          <label className='form-label col-4 '>Status
          <span style={{ color: '#fc692a' }}> *</span>
            <select className='form-select'
              onChange={handleStatusChange}
              value={Status}
              name="Status"
              required
              disabled={showPopup || showPopup1}  >
              <option value="">--Select Status--</option>
                      <option value="1">Active</option>
              <option value="2">Inactive</option>
              <option value="4">Deleted</option>
             
            </select>
          </label>
)}
{showStatuses4 &&(
          <label className='form-label col-4 '>Status
          <span style={{ color: '#fc692a' }}> *</span>
            <select className='form-select'
              onChange={handleStatusChange}
              value={Status}
              name="Status"
              required
              disabled={showPopup || showPopup1}  >
              <option value="">--Select Status--</option>
         
             
            </select>
          </label>
)}


        </div>
        {show &&
          <div className='row m-2'>
            <div className='col'>
              <label>User Present Status : {apiResponse}</label>
            </div>
          </div>
        }

        <div className='row m-2'>
          <div className='col'>
            <button
              className='border-0 rounded px-3 py-1 text-white  mx-1' type='submit'      disabled={showPopup || showPopup1} >Process Status Change</button>
            <button onClick={handlecancelReload} className='border-0 rounded px-3 py-1 text-white  mx-1'
              type='button'>Cancel</button>
          </div>
        </div>
      </form>
      {showPopup && (
        <div className="popup ">
          <div className="popup-content p-2">
            <label className='form-label d-flex align-items-center ms-3'>Enter Otp Number {maskedNumber}    </label>
            <input className='form-input  w-100 '
              type="tel" placeholder="Enter Otp Number"
              required
              name="otp"
              maxLength={8}
              onChange={handleOtpChange}
              value={otp}
            />
             <span  style={{ color: "#fc692a", textAlign: 'center' }}>{message}</span>
     <div className='d-flex justify-content-between align-items-center mt-1'>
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
            <p>{dealerstatus}</p>
            <button
              className='border-0 rounded text-white m-3 '
              onClick={handleOkPopup}>OK</button>
          </div>
        </div>
      )}

    </>
  )



}
export default ModifyUserStatus