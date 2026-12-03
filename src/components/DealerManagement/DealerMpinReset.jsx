import React, { useState, useEffect } from 'react'
import "../WalletManagement/Dealerstatus.css";
// import Baseurl, { baseurlotp, DealerUrl } from '../Baseurl';
 import {getDealerUrl , getbaseurlotp } from "../../ConfigLoader"
const DealerMpinReset = () => { 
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
 
  const usermsdin = localStorage.getItem('mssdin');
  const [otppop, setOtppop] = useState(false);
  const [mobilenumber, setMobilenumber] = useState('');
  const [otp, setOtp] = useState('');
  const [showPopup1, setShowPopup1] = useState(false);
  const [dealermpin, setDealermpin] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [otpmessage, setOtpMessage] = useState('');
const [message,setmessage] = useState('');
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
    setOtpMessage(false);
  }
 
  // 1st step Send OTP //
 
  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },    
     body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "DealerMpinreset"}) 
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      console.log(data);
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
 
  // 2nd step Validate OTP //
 
  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    
    };
    try {
         const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=
        ${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);;
      const data = await response.json();
      console.log(data);
      setOtpMessage(data.message);
      if (data.status === 200) {
        fetchOtpVerfication();
        setShowPopup(false);
        setOtpMessage(false);
      }
      else {
        setOtp('');
        setOtppop(true);
        setOtpMessage(data.message)
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
 
    }
  };
 
  // 3rd step is Mpin Reset //
 
  const fetchOtpVerfication = async () => {
    const OPTIONS = {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
    };
    try {
      const response = await fetch(`${DealerUrl}/ctopup-dealer-api/resetMpin?msisdn=${mobilenumber}&username=${username}`, OPTIONS);
      const data = await response.json();
      console.log(data);
      setDealermpin(data.message);
  
      if (data.status == 200) {
        // Otpmessage();
        setShowPopup1(true);
 
      }
      else if (data.status == 404) {
        setShowPopup1(true);
      }
      else if (data.status == 400) {
        setShowPopup1(true);
      }
      
    } catch (error) {
      console.error("Error fetching circles:", error);
 
    }
  };

  // const [otpsucessmessage, setOtpsucessMessage] = useState('');
  //     const Otpmessage = async () => {
  //   const OPTIONS = {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //        body: JSON.stringify({ Mpin :"12344"})
  //   };
  //   try {
  //     const response = await fetch(`${baseurlotp}/masterdata-db-api/sendSms?msisdn=${cleanedPhoneNumber}&operation=10040`, OPTIONS);
  //     const data = await response.json();
  //     console.log(data);
  //     setOtpsucessMessage(data.message)
     
  //   } catch (error) {
  //     console.error("Error fetching circles:", error);
  //   }
  // };

  const handleClosePopup = () => {
    if (otp!== '' ) {
      fetchValidateOtp();
      setmessage('');
    }
   else {
    setmessage("otp is required");
    setOtpMessage("");
   }
 
  };
 
  const handleCancelPopup = (e) => {
    e.preventDefault();
    setOtp('');
    setShowPopup(true);
   setmessage('');
   window.location.reload();
  }
 
  const handleMobileNumberChange = (e) => {
    const { value, type } = e.target;
    let processedValue = value.replace(/\s/g, ""); // Prevents spaces from being entered
  
    if (type === "tel") {
      processedValue = processedValue.replace(/\D/g, ""); // Removes non-numeric characters
      processedValue = processedValue.slice(0, 10); // Limits input to 10 digits
    }
  
    setMobilenumber(processedValue);
  };
  
  
  
  const handleOtpChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
    setOtp(processedValue);
  }
}
  const handleCancelChange = () => {
    window.location.reload();
  }
  const handleOkPopup = () => {
    window.location.reload();
  }
  const handleMpinChange = (e) => {
    e.preventDefault();
    fetchSendOtp();
    setShowPopup(true);
  }
 
  /// For spaces ///
  const preventSpace = (e) => {
    if (e.key === " ") {
      e.preventDefault(); // Prevent space key from doing anything
    }
  };
  
  return (
    <>
      <div className='heading-wallet mt-3'>
          <h4>Reset Mpin Number</h4>
        </div>
      <div className='card  me-3'
        style={{ background: 'lightgray' }} >
      
        <form onSubmit={handleMpinChange}>
          <div className='row m-2'>
            <label className='form-label col-4'>Dealer Ctopup Msisdn <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input '
                type="tel"
                placeholder="Enter Moblie Number "
                name="mobilenumber"
                required
                disabled={showPopup || showPopup1}
                onChange={handleMobileNumberChange}
                value={mobilenumber}
                onKeyDown={preventSpace}
                minLength={10}
                maxLength={10}
              />
            </label>
          </div>
          <div className='row m-2'>
            <div className='col '>
              <button
                className='border-0 rounded px-3 py-1 text-white  m-2'
                type='submit'        disabled={showPopup || showPopup1}   >Submit</button>
              <button className='border-0 rounded px-3 py-1 text-white  m-2'
                type='button'   disabled={showPopup}    onClick={handleCancelChange}    >Cancel</button>
            </div>
          </div>
        </form>
        {showPopup && (
          <div className="popup ">
            <div className="popup-content p-2">
              <label
                className='form-label d-flex align-items-center ms-3'>Enter Otp Received for the {maskedNumber}</label>
              <input className='form-input  w-100'
                type="tel" placeholder="Enter Otp Number"
                required
                maxLength={8}
                name="otp"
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
                  type="button"
                  onClick={handleClosePopup}
                >
                  Submit
                </button>
                <button
                  className='border-0 rounded text-white m-1'
                  onClick={handleCancelPopup}
                  type="button"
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
              <p>{dealermpin}</p>
              <button
                className='border-0 rounded text-white m-3 '
                onClick={handleOkPopup}>OK</button>
            </div>
          </div>
        )}
      </div>
 
 
    </>
  )
}
 
export default DealerMpinReset