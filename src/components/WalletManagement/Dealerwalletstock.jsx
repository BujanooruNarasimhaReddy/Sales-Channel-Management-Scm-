import React, { useState, useEffect } from 'react';
// import Baseurl, { baseurlotp, DealerUrl, WalletUrl } from '../Baseurl';
 import {getDealerUrl , getbaseurlotp , getWalletUrl } from "../../ConfigLoader"
const Dealerwalletstock = () => {
 
  const [DealerUrl, setDealerurl] = useState("");
    const [WalletUrl, setWalletUrl] = useState("");
    const [baseurlotp, setbaseurlotp] = useState("");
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
    useEffect(() => {
    const fetchWalletUrl = async () => {
      try {
        const url = await getWalletUrl();
        setWalletUrl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
 
    fetchWalletUrl();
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




  // const [isBlur , setIsBlur] = useState(false);
  const username = localStorage.getItem("username");
  const username1 = username.replace(/"/g, '');
 
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const [mobilenumber, setMobilenumber] = useState('');
const[wallettype,setWallettype] = useState('');
  const [show, setShow] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  const [error, setError] = useState(null);
  const [showPopup, setShowPopup] = useState('');
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState('');
  const [otpmessage, setOtpMessage] = useState('');
  const [errors, setErrors] = useState('');
const [message,setmessage] = useState('');
const [responseMobileNumber, setResponseMobileNumber] = useState(null);
 
 
const mobileNumber =usermsdin.replace(/"/g, '');
const last4Digits = mobileNumber.slice(-4);
const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
 
const [inputs,setInputs] = useState({
  wallet_type :'',
})
 
 
  // Timer State ///
 
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
 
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
      body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Dealerwalletstock"}) 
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
 
  // 2nd step Validate OTP //
 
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
        callStatusCheckApi();
        setShowPopup(false);
        setOtp('');
        setOtpMessage(false);
      }
      else {
        setOtp('');
        setOtppop(true);
        setOtpMessage(data.message)
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
      setOtpMessage("Not valid otp")
    }
  };
 
  const handleClosePopup = (e) => {
    e.preventDefault();
      if (otp !== '') {
        fetchValidateOtp();
        setmessage('');
   
      }
      else {
        setmessage('otp is required');
        setOtpMessage("");
      }
  }
// api wallet stock //
 
const callStatusCheckApi = async () => {
  const OPTIONS = {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  };
   try {
    const response = await fetch(`${WalletUrl}/wallet-api/walletCheck?msisdn=${mobilenumber}&username=${username1}&wallet_type=${wallettype}`, OPTIONS);
    const data = await response.json();
    console.log(data);
    console.log("API Request Params:", {
      msisdn: mobilenumber,
      username: username1,
      wallet_type: wallettype,
    });
    setApiResponse(data.message);  
    setError(data.message);
    setResponseMobileNumber(mobilenumber);
    if (response.status === 200) {
      setShow(true);
      setShowPopup(false);
      setMobilenumber('');
      setWallettype('');
    } else  {
      setShow(true);
      setShowPopup(false);
      setMobilenumber('');
      setWallettype('');
    }
  } catch (error) {
    console.error("Error fetching circles:", error);  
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
  const handleMobileNumberChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 10);
    }
    setMobilenumber(processedValue);
    setApiResponse("");
    setShow("");
  }
  
  const handleCancelChange = (e) => {
    e.preventDefault();
    setShow(false);
    window.location.reload();
 
  }
 
 
  const handleOtpsuccessChange = (e) => {
    setTimerActive(true);
    setSeconds(60)
    setApiResponse("");
    e.preventDefault();
    setErrors((prevErrors) => ({
      ...prevErrors,
      wallet_type: wallettype.trim() ? "" : "Wallet Type is required",
    }));
  
    // Check if both fields are selected
    if (mobilenumber && wallettype.trim()) {
      fetchSendOtp();
      setShowPopup(true);
      setInputs('');
    } else {
     
    }
  };
  
 
  const handlewalletChange = (e) => {
    const { name, value } = e.target;
    setWallettype(value);
  
    setInputs((prevInputs) => ({
      ...prevInputs,
      wallet_type: value,
    }));
  
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value.trim() ? "" : `${name} is required`,
    }));
  };
  
 
 
 
  const handleCancelPopup = () => {
    setOtp('');
    setShowPopup(true);
   setmessage('');  
   window.location.reload();
 
  }
 
 
  return (
    <>
    <div className='heading-wallet mt-3'>
        <h4>Dealer Current Stock</h4>
      </div>
<div className='card  me-3' style={{ background: 'lightgray'}}>  

      <form onSubmit={handleOtpsuccessChange}>
        <div className='row m-2'>
          <label className='form-label col-4'>
            Agent Ctopup Number<span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input '
              type="tel"
              name='mobilenumber'
              required
              disabled={showPopup}
              minLength={10}
              maxLength={10}
              onChange={handleMobileNumberChange}
              value={mobilenumber}
              placeholder="Enter Ctopup Number"
            />
          </label>
          <label className='form-label col-4 '>Wallet Type <span style={{ color: '#fc692a' }}>*</span>
          <select
  className='form-select'
  name='wallet_type'
  value={wallettype}
  onChange={handlewalletChange}
  disabled={showPopup}
>
  <option value="">--Select--</option>
  <option value="Ctopup">Channel Pay</option>
  <option value="Cbp">CBP</option>
</select>
            {errors.wallet_type ? <p style={{ color: "#fc692a" }}>{errors.wallet_type}</p> : ''}
          </label>
        </div>
        {show && (
  <div className='row m-2'>
    <div> <label>Msisdn : {responseMobileNumber}</label></div>
    <div className='col'>
      <label>{error || apiResponse}</label>
     
      {apiResponse.status === 200 && (
        <label className='ms-2'>For the Dealer Mobile Number: {responseMobileNumber}</label>
      )}
    </div>
  </div>
)}
        {showPopup && (
          <div className="popup ">
            <div className="popup-content p-2">
              <label
                className='form-label d-flex align-items-center ms-3'>Enter Otp Received for the {maskedNumber}</label>
              <input className='form-input    w-100'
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
 
        <div className='row m-2'>
          <div className='col'>
            <button className='border-0 rounded px-3 py-1 text-white m-1'
              type='submit'  disabled={showPopup}    >Check</button>
            <button className='border-0 rounded px-3 py-1 text-white m-1'
              onClick={handleCancelChange} type='submit'>Cancel</button>
          </div>
 
        </div>
      </form>
    </div>
    </>
  );
};
 
export default Dealerwalletstock;