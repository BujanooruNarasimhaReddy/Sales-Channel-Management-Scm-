import React, { useState, useEffect , useRef } from 'react';
// import Baseurl, { baseurlotp, DealerUrl } from '../Baseurl';
 import {getDealerUrl , getbaseurlotp } from "../../ConfigLoader"
const BulkPurge = () => {

     const [DealerUrl, setDealerurl] = useState("");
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


  const [bulkPurge, setBulkPurge] = useState("");
  const [count, setCount] = useState([]);
  const [showPopup1, setShowPopup1] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [otppop, setOtppop] = useState(false);
  const [showResPopup, setShowResPopup] = useState(false);
  const [showProcPopup, setShowProcPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [otp, setOtp] = useState('');
  const [otpmessage, setOtpMessage] = useState('');
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const fileInputRef = useRef(null); // Create a ref for the file input
  const username1 = localStorage.getItem("username");
  const username = username1.replace(/"/g, "");
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const mobileNumber = cleanedPhoneNumber;
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
 
  const start = Date.now();
  useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        const millis = Date.now() - start;
        setSeconds(prevSeconds => prevSeconds - Math.floor(millis / 1000));
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);
 
  const handleOtpChange = (e) => {
    const { value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  };
 
  const handleClosePopup = (event) => {
    if (event) {
      event.preventDefault();
    }
    if (otp !== '') {
      fetchValidateOtp();
      setMessage('');
    } else {
      setMessage('Otp Is Required');
      setOtpMessage("");
    }
  };
 
  const handleCancelPopup = () => {
    setSelectedFile(""); // Clear the state that tracks the file

    // Reset the file input value using the ref
    if (fileInputRef.current) {
      fileInputRef.current.value = ''; // This will clear the input value
    }
    setOtp('');
    setShowPopup(false);
    setMessage('');
    // window.location.reload();
  };
 
  const ResendOtp = () => {
    setTimerActive(true);
    setSeconds(60);
    fetchSendOtp();
    setOtp("");
    setOtppop(false);
    setOtpMessage('');
    setMessage("");
  };
 
  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Bulkpurge"})
  };
  try {
       const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      if (data.status === 200) {
        setOtp('');
        setShowPopup(true);
        setTimerActive(true);
        setSeconds(60);
      } else {
        setOtp('');
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
 
  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    };
    try {
            const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
      const data = await response.json();
      setOtpMessage(data.message);
      if (data.status === 200) {
        // You can call handleSubmit directly here if it does not rely on an event object
        handleSubmitInternal();
        setShowPopup(false);
        setOtpMessage('');
      } else {
        setOtp('');
        setOtppop(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
 
  const handleChange1 = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    const fileName = file.name;
    const fileExtension = fileName.split('.').pop().toLowerCase();
    if (fileExtension !== 'csv') {
      setErrors({ selectedFile: "Selected File should be in .CSV" });
    } else {
      setErrors({ selectedFile: "" });
    }
  };
 
  const handleCancelChange = () => {
    setSelectedFile(""); // Clear the state that tracks the file

    // Reset the file input value using the ref
    if (fileInputRef.current) {
      fileInputRef.current.value = ''; // This will clear the input value
    }
  };
 
  const handleOkPopup = () => {
    window.location.reload();
  };
 
  const handleOkPopup1 = () => {
    setShowPopup1(false);
    setShowResPopup(false);
    setSelectedFile(""); // Clear the state that tracks the file

    // Reset the file input value using the ref
    if (fileInputRef.current) {
      fileInputRef.current.value = ''; // This will clear the input value
    }
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    handleSubmitInternal();
  };
 
  const handleSubmitInternal = async () => {
    // ResendOtp(false);
    setShowProcPopup(true);
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('username', username);
 
    try {
      const response = await fetch(`${DealerUrl}/ctopup-dealer-api/bulkpurge`, {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      console.log("Bulk Purge "+ data);
      if (data.status === 200) {
        setBulkPurge(data.message);
        // setCount(JSON.stringify(data.data));
        const formattedCount = `
        Success Count: ${data.data["Success-Count"]},Fail Count: ${data.data["Failed-Count"]},
        Dealer Not Found: ${data.data["Dealer-Not-Found"]}
`;
      setCount(formattedCount.trim());
        setShowPopup1(true);
        setShowProcPopup(false);
      } else {
        setBulkPurge(data.message);
        setShowPopup1(true);
        setShowProcPopup(false);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };
 
  const handleMobileNumberSubmit = (e) => {
    e.preventDefault();
    fetchSendOtp();
    setShowPopup(true);
       setTimerActive(true);
    setSeconds(60);
    
    setOtp("");
    setOtppop(false);
    setOtpMessage('');
    setMessage("");
 
  };
 
  return (
    <div className="container">
       <div className="head mt-3">
          <h3 style={{ color: "#02066F" }}>Bulk Purge</h3>
        </div>
      <div className="card " style={{ background: 'lightgray'}}>
       
        <form onSubmit={handleMobileNumberSubmit}>
          <div className='row m-2 mt-3'>
            <div className='col-4'>
              <label className='form-label'>
                Upload File
                <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className='form-control mt-1'
                  type="file"
                  accept=".csv"
                   name="myFile" id="myFile"

             
                  ref={fileInputRef}  // Attach the ref here
                  disabled={showPopup || showPopup1 || showProcPopup || showResPopup}
                  required
                  onChange={handleChange1}
                />
                {errors.selectedFile && <p style={{ color: "#fc692a" }}>{errors.selectedFile}</p>}
              </label>
            </div>
               <bold className = "ms-3 mt-3"> Note:- Upload File Should be is CSV Format Only</bold> 
          </div>
          <div className='row m-2'>
            <div className='col-12'>
              <button
                style={{ backgroundColor: '#fc692a' }}
                className="btn text-white my-2 me-4 ms-3"
                type="submit"
                disabled={showPopup || showPopup1 || showProcPopup || showResPopup}
              >
                Upload
              </button>
              <button
                style={{ backgroundColor: '#fc692a' }}
                className="btn text-white my-2 me-4"
                type="button"
                onClick={handleCancelChange}
                disabled={showPopup || showPopup1 || showProcPopup || showResPopup}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
        {showPopup && (
          <div className="popup">
            <div className="popup-content p-2">
              <label className='form-label d-flex align-items-center ms-3'>Enter Otp Received for the {maskedNumber}</label>
              <input className='form-input w-100'
                type="tel"
                placeholder="Enter Otp Number"
                required
                name="otp"
                maxLength={8}
                onChange={handleOtpChange}
                value={otp}
              />
              <span style={{ color: "#fc692a", textAlign: 'center' }}>{message}</span>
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
          <div className="popup m-3">
            <div className="popup-content d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              <p>{bulkPurge}</p>
              <button
                className='border-0 rounded text-white m-3'
                onClick={handleOkPopup}
              >
                OK
              </button>
            </div>
          </div>
        )}
{showResPopup && (
  <div className="popup m-3">
    <div className="popup-content d-flex flex-column justify-content-center align-items-center"
      style={{
        boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
        border: '1px solid #fc692a',
  
      }}>
  <div className="count-data" style={{ textAlign: 'left', width: '100%' }}>
  {Array.isArray(count)
    ? count.map((item, index) => (
        <p key={index} style={{ margin: '5px 0', textAlign: 'center' }}>
          {item.trim()}
        </p>
      ))
    : typeof count === "string"
    ? count.split(',').map((item, index) => (
        <p key={index} style={{ margin: '5px 0', textAlign: 'center' }}>
          {item.trim()}
        </p>
      ))
    : (
        <p style={{ margin: '5px 0', textAlign: 'center' }}>
          Invalid count data
        </p>
      )}
</div>
      <button
        className='border-0 rounded text-white m-3'
        onClick={handleOkPopup1}
  
      >
        OK
      </button>
    </div>
  </div>
)}
 
 
        {showProcPopup && (
          <div className="popup m-5">
            <div className="popup-content d-flex justify-content-center align-items-center"
              style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
                border: '1px solid #fc692a' }}>
              <p>Processing ......</p>
              <button
                className='border-0 rounded text-white m-3'
              >
                Please wait
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
 
export default BulkPurge;
