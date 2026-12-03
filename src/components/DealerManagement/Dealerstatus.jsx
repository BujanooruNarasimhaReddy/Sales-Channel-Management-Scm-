import React, { useState, useEffect } from 'react'
import '../WalletManagement/Dealerstatus.css';
// import Baseurl, { baseurlotp, DealerUrl } from '../Baseurl';
 import {getDealerUrl , getbaseurlotp } from "../../ConfigLoader"
const Dealerstatus = () => {



      const [baseurlotp, setbaseurlotp] = useState("");
        const [DealerUrl, setDealerurl] = useState("");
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
    useEffect(() => {
      const fetchDealerUrl = async () => {
        try {
          const url = await getDealerUrl();
          setDealerurl(url);
        } catch (error) {
          console.error("Error fetching base URL:", error);
        }
      };
   
      fetchDealerUrl();
    }, []);
    
  const username1 = localStorage.getItem("username");
  const username = username1.replace(/"/g, '');
console.log(username);
  const usermsdin = localStorage.getItem('mssdin');
  const usermssdin = usermsdin.replace(/"/g, '');
  const [mobilenumber, setMobilenumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
    const [showStatuses3, setshowStatuses3] = useState(false);
      const [showStatuses2, setshowStatuses2] = useState(false);
           const [showStatuses4, setshowStatuses4] = useState(true);
      
        const [showStatuses1, setshowStatuses1] = useState(false);
  const [dealerstatus, setDealerstatus] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [Status, setStatus] = useState('');
  const [statuses, setStatuses] = useState('');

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
  setOtppop(false);
  setOtp("");
  setmessage("");
  fetchSendOtp();
  setOtpMessage(false);
}

  //   Send OTP Verficiation //

  const fetchSendOtp = async () => {

    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "DealerStatus"}) 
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
const [statusMessage, setStatusMessage] = useState('');
useEffect(() => {
  if (statusMessage === "Active") {
    setshowStatuses1(true);
    setshowStatuses2(false);
    setshowStatuses3(false);
    setshowStatuses4(false);
  } else if (statusMessage === "InActive") {
    setshowStatuses1(false);
    setshowStatuses2(true);
    setshowStatuses3(false);
    setshowStatuses4(false);
  } else if (statusMessage === "Blocked") {
    setshowStatuses1(false);
    setshowStatuses2(false);
    setshowStatuses3(true);
    setshowStatuses4(false);
  } else if (statusMessage === "") {
    setshowStatuses1(false);
    setshowStatuses2(false);
    setshowStatuses3(false);
    setshowStatuses4(true);
  }
}, [statusMessage]);
  // Dealer Status Api  //
  const fetchOtpVerfication = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    };
    try {
      const response = await fetch(`${DealerUrl}/ctopup-dealer-api/dealerStatusChange?msisdn=${mobilenumber}&username=${username}&status=${Status}`, OPTIONS);
      const data = await response.json();
      setDealerstatus(data.message);
      if (data.status == 200) {
        setShowPopup1(true);
            // SmsSubmit();
      } 
      else if (data.status == 404) {
        setShowPopup1(true);
        
      }
      else if (data.status == 400) {
        setShowPopup1(true);
           
      }
      else{
          setShowPopup1(true);
         
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
      setShowPopup1(true);
    }
  };

const handleStatusChange = (e) => {
  e.preventDefault();
  const selectedOption = e.target.value;

  setStatus(selectedOption);

  if (selectedOption === '1') {
    setStatuses('Active');
  } else if (selectedOption === '2') {
    setStatuses('In-Active');
  }

  console.log('Selected value:', selectedOption);
};


  useEffect(() => {
    if (mobilenumber.length === 10) {
      callstatuscheckapi();
    }
    else {
    }
  }, [mobilenumber]);

  const handleMobileNumberChange = (e) => {

    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 10);
    }
    setMobilenumber(processedValue);
  setShow(false);
  }

 const callstatuscheckapi = async () => {
  const OPTIONS = {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  };
  try {
    const response = await fetch(`${DealerUrl}/ctopup-dealer-api/dealerStatusCheck?msisdn=${mobilenumber}`, OPTIONS);
    const data = await response.json();
    setApiResponse(data.message);
    console.log(mobilenumber.length);

    if (data.status === 200 && mobilenumber.length === 10) {
      setShow(true);
      setStatusMessage(data.message); // ✅ trigger effect
    } else {
      setShow(false);
    }

    console.log("STATUS CHECK API final RESP :" + data.message);
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
};


 const [otpsucessmessage, setOtpsucessMessage] = useState('')

  //     const SmsSubmit = async () => {
  //   const OPTIONS = {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //      body: JSON.stringify({ msisdn:mobilenumber, operation: '10073' , to: statuses , from:apiResponse ,ref:mobileNumber}) 
  //   };
  //   try {
  //     const response = await fetch(`${Baseurl}/masterdata-db-api/sendSms`, OPTIONS);
  //     const data = await response.json();
  //     console.log(data);
  //     setOtpsucessMessage(data.message)
     
  //   } catch (error) {
  //     console.error("Error fetching circles:", error);
  //   }
  // };

  const handleMobileNumberSubmit = (e) => {
    e.preventDefault();
    fetchSendOtp();
    setTimerActive(true);
  setSeconds(60);
  setOtppop(false);
  setOtp("");
  setmessage("");
    setOtpMessage(false);
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    if(otp !== '') {
      fetchValidateOtp();
      setmessage('');
      
    }
  else {
    setmessage('Otp Is Required');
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
    // window.location.reload();
    setStatus("");
     setMobilenumber("");
     setShowPopup1(false);
     setShow(false);
  }
  const handleOkPopup = () => {
    // window.location.reload();
    setStatus("");
    setMobilenumber("");
       setShowPopup1(false);
       setShow(false);
  }

 const handleCancelPopup = () => {
 setOtp('');
 setShowPopup(false);
setmessage(''); 
// window.location.reload();
   setStatus("");
   setMobilenumber("");
      setShowPopup1(false);
      setShow(false);

 }

 const blurClass = (isBlur || showPopup) ? 'blur-form' : '';
 const formStyles = {
   filter: (isBlur || showPopup) ? 'blur(px)' : 'none', // Apply the blur effect conditionally
   pointerEvents: (isBlur || showPopup) ? 'none' : 'auto', // Disable pointer events conditionally
 };



  return (
   < >

 <div className='heading-wallet mt-3' >
          <h5 style={{ color: 'black' }}>CHANGE DEALER STATUS</h5>
        </div>

      <form onSubmit={handleMobileNumberSubmit}   className='card  me-3'  style={{ background: 'lightgray' }} >
       
        <div className='row m-2'>
          <label className='form-label col-4 '>Dealer Mobile Number
            <input className='form-input '
              type="tel"
              disabled={showPopup || showPopup1 }
              placeholder="Enter Dealer Number"
              required
              name="mobilenumber"
              onChange={handleMobileNumberChange}
              value={mobilenumber}
              minLength={10}
              maxLength={10}
            ></input>
          </label>
{showStatuses1 &&(
          <label className='form-label col-4 '>Status
            <select className='form-select'
              onChange={handleStatusChange}
              value={Status}
              name="Status"
              required
              disabled={showPopup || showPopup1}  >
              <option value="">--Select Status--</option>
             
              <option value="2">Inactive</option>
                <option value="3">Blocked</option>
            </select>
          </label>
)}
{showStatuses2 &&(
          <label className='form-label col-4 '>Status
            <select className='form-select'
              onChange={handleStatusChange}
              value={Status}
              name="Status"
              required
              disabled={showPopup || showPopup1}  >
              <option value="">--Select Status--</option>
              <option value="1">Active</option>
            
                <option value="3">Blocked</option>
            </select>
          </label>
)}
{showStatuses3 &&(
          <label className='form-label col-4 '>Status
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
{showStatuses4 &&(
          <label className='form-label col-4 '>Status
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
              <label>Dealer Present Status : {apiResponse}</label>
            </div>
          </div>
        }

        <div className='row m-2'>
          <div className='col'>
            <button
              className='border-0 rounded px-3 py-1 text-white  mx-1' type='submit'       disabled={showPopup || showPopup1 }  >Process Status Change</button>
            <button onClick={handlecancelReload} className='border-0 rounded px-3 py-1 text-white  mx-1'
              type='button'     disabled={showPopup || showPopup1 }>Cancel</button>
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
             <span  style={{ color: "#FE7235", textAlign: 'center' }}>{message}</span>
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
                {otppop ? <span style={{ color: "#FE7235", textAlign: 'center' }}>{otpmessage}</span> : ''}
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
          <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #FE7235' }}>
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
export default Dealerstatus