import React, { useState, useEffect, useRef } from 'react'
import { getUserurl, getbaseurlotp } from "../../ConfigLoader"
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { logoutAndRedirect } from "../../utils/logout";
const ChangePassword = () => {
  const [loading, setloading] = useState(false);
  const [showoldPassword, setShowoldPassword] = useState(false);
  const [shownewPassword, setShownewPassword] = useState(false);
  const [showcnfrmPassword, setShowcnfrmPassword] = useState(false);
  const [Userurl, setUserurl] = useState("");
  const [baseurlotp, setbaseurlotp] = useState("");

  const cleanStorage = (key) => {
    const val = localStorage.getItem(key);
    return val ? val.replace(/"/g, '') : '';
  };

  useEffect(() => {
    let cancelled = false;
    const fetchConfig = async () => {
      try {
        const [userUrl, otpUrl] = await Promise.all([getUserurl(), getbaseurlotp()]);
        if (!cancelled) {
          setUserurl(userUrl);
          setbaseurlotp(otpUrl);
        }
      } catch (error) {
        console.error("Error fetching base URLs:", error);
      }
    };
    fetchConfig();
    return () => { cancelled = true; };
  }, []);

  const username1 = cleanStorage('username');
  const hrmsId1 = cleanStorage('hrmsid');
  const cleanedPhoneNumber = cleanStorage('mssdin');
  const mobileNumber = cleanedPhoneNumber;
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length || 1, "*");

  const [otpmessage, setOtpMessage] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [message, setmessage] = useState('');
  const [changepassword, setChangepassword] = useState('');
  const [showPopup1, setShowPopup1] = useState('');
  const [showPopup2, setShowPopup2] = useState('');
  const [password, setPassword] = useState(false);
  const [confirm, setConfirm] = useState('');

  // Timer State
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const timerRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    if (timerActive && seconds > 0) {
      startRef.current = Date.now();
      timerRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setTimerActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timerRef.current);
    }
  }, [timerActive]);

  const ResendOtp = () => {
    setTimerActive(true);
    setSeconds(60);
    fetchSendOtp();
    setOtpMessage('');
    setOtp("");
    setmessage('');
  }

  const [input, setInput] = useState({
    hrmsId: hrmsId1,
    username: username1,
    oldPassword: "",
    newPassword: "",
    operation: "change_password",
    ConfirmPassword: "",
  })
 
  const handleClosePopup = () => {
    if (otp && otp !== '') {
      fetchValidateOtp();
      setmessage('');
    } else {
      setOtpMessage("");
      setmessage('otp is required');
    }
  }
  const handleCancelPopup = () => {
    setShowPopup1(false);
    setShowPopup(false);
    setInput({
      oldPassword: "",
      newPassword: "",
      ConfirmPassword: "",
      
    })
    setValidationErrors("");
  }
 
 
  const handleOtpChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
    setOtp(processedValue);
  }
}
 
const [validationErrors, setValidationErrors] = useState({
  newPassword: '',
  ConfirmPassword: '',
});
  const handleChange2 = (e) => {
    const { name, value, type } = e.target;
 
 
    if (type === "password" && name === "newPassword") {
      // Password validation
      const regexCapital = /[A-Z]/;
      const regexNumber = /\d/;
      const regexSpecial = /[!@#$%^&*(),.?":{}|<>]/;
      const regexMinLength = /^.{8,}$/;
 
      const hasCapital = regexCapital.test(value);
      const hasNumber = regexNumber.test(value);
      const hasSpecial = regexSpecial.test(value);
      const hasMinLength = regexMinLength.test(value);
 
      setValidationErrors((prev) => ({
        ...prev,
        newPassword:
          (!hasCapital ? 'Contains both lower (a-z) and upper case letters (A-Z) ' : '') +
          (!hasNumber ? ' one number (0-9)  ' : '') +
          (!hasSpecial ? ' one  symbol ($%&^*@#) ' : '') +
          (!hasMinLength ? 'Contains at least 8 characters ' : ''),

 
      }));
    }
    if (type === "password" && name === "ConfirmPassword") {
      // Password validation
      const regexCapital = /[A-Z]/;
      const regexNumber = /\d/;
      const regexSpecial = /[!@#$%^&*(),.?":{}|<>]/;
      const regexMinLength = /^.{8,}$/;
 
      const hasCapital = regexCapital.test(value);
      const hasNumber = regexNumber.test(value);
      const hasSpecial = regexSpecial.test(value);
      const hasMinLength = regexMinLength.test(value);
 
      setValidationErrors((prev) => ({
        ...prev,
        ConfirmPassword:
        (!hasCapital ? 'Contains both lower (a-z) and upper case letters (A-Z) ' : '') +
        (!hasNumber ? ' one number (0-9)  ' : '') +
        (!hasSpecial ? ' one  symbol ($%&^*@#) ' : '') +
        (!hasMinLength ? 'Contains at least 8 characters ' : ''),
      }));
    }
    let processedValue = value;
    if (type === "password") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 10);
    }
    setInput((prev) => {
      return { ...prev, [name]: value.trimStart() };
    })
 
   
  };
  console.log(input);
 
 
 
  const handleOkPopup = () => {
    setShowPopup1(false);
    setShowPopup(false);
    setInput({
 

      oldPassword: "",
      newPassword: "",
    
      ConfirmPassword: "",
   
    })
  }

   const Logout = async () => {
    logoutAndRedirect(Userurl, username1);
  };

    const handleOkPopup1 = () => {
Logout();
  }
 
  const handleMobileNumberSubmit = (e) => {
    console.log(validationErrors.newPassword);
    e.preventDefault();
    setTimerActive(true);
    setSeconds(60);
   
    setOtpMessage("");
    setmessage("");
    setOtp("");
    if (
    input.oldPassword !== input.newPassword  
      
    ) {
      if  
      (input.newPassword === input.ConfirmPassword)
    {
      if( validationErrors.newPassword === ''){
         setloading(true);
      fetchSendOtp();
    
      setPassword(false);
      }
    }
    else {
      setConfirm('NewPassword and ConfirmPassword should be same');
      setPassword(true);
    }
    }
    else {
      setConfirm("NewPassword should not be same as Old Password");
      setPassword(true);
    }
  
  }
 
 
  // Send Otp  API   //
 
  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ msisdn: cleanedPhoneNumber, operation: '10069', topic: "ChangePassword" })
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      setloading(false);
      if (data.status == 200) {
        setShowPopup(true);
        setTimerActive(true);
      } else {
        setOtp('');
        setShowPopup(false);
        setOtpMessage(data.message || 'Failed to send OTP');
        alert(data.message || 'Failed to send OTP');
      }
    } catch (error) {
      setloading(false);
      console.error("Error sending OTP:", error);
      alert('Network error: Could not send OTP. Please try again.');
    }
  };

  const fetchValidateOtp = async () => {
    setloading(true);
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    }
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
      const data = await response.json();
      setloading(false);
      setOtpMessage(data.message);
      if (data.status === 200) {
        fetchChangePassword();
        setShowPopup(false);
        setOtpMessage('');
      } else {
        setOtp('');
        setOtppop(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      setloading(false);
      console.error("Error validating OTP:", error);
      alert('Network error: Could not validate OTP.');
    }
  };
 
 
  // Change Password  API //
 
  const fetchChangePassword = async () => {
 
    const data1 ={
      hrmsId: hrmsId1,
      username: username1,
      oldPassword: input.oldPassword,
      newPassword: input.newPassword,
      operation: input.operation,

    }
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data1),
    };
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/changePassword`, OPTIONS);
      const data = await response.json();
      console.log(data);
        setloading(false);
      setChangepassword(data.message)
      if (data.status == 200) {
        setShowPopup2(true);
          setShowPopup1(false);
      } else if (data.status == 404) {
        setShowPopup1(true);
         setShowPopup2(false);
        setChangepassword(data.message)
 
 
      }
      else if (data.status == 401) {
        setShowPopup1(true);
        setChangepassword(data.message)
 
 
      }
      else if (data.status == 400) {
        setShowPopup1(true);
        setChangepassword(data.message)
 
 
      }
 
 
    } catch (error) {
      console.error("Error fetching circles:", error);
      setShowPopup1(true);
   
    }
  };
 
 
  return (

    <>
<center>
    <h4 className='mt-5 ' >Change Password </h4>
    <div className='card w-50 me-3 ' style={{ background: 'lightgray' }} >
     
      {/* <h5  style={{textAlign:'center',marginTop:'20px',fontWeight:'900'}}>Reset Login Id</h5> */}
      <form onSubmit={handleMobileNumberSubmit}> 
<div className="d-flex justify-content-center flex-column m-2">

  {/* OLD PASSWORD */}
  <label className="form-label mt-3">Old Password <span style={{ color: '#fc692a' }}> *</span></label>
  <div style={{ position: "relative" }}>
    <input
      className="form-control"
      type={showoldPassword ? "text" : "password"}
      placeholder="Enter Old Password"
      name="oldPassword"
      value={input.oldPassword}
      onChange={handleChange2}
    />
    <span
      onClick={() => setShowoldPassword(!showoldPassword)}
      style={{
        position: "absolute",
        right: "145px",
        top: "50%",
        transform: "translateY(-50%)",
        cursor: "pointer",
      }}
    >
      {showoldPassword ? <FaEyeSlash /> : <FaEye />}
    </span>
  </div>

  {/* NEW PASSWORD */}
  <label className="form-label mt-3">New Password <span style={{ color: '#fc692a' }}> *</span></label>
  <div style={{ position: "relative" }}>
    <input
      className="form-control"
      type={shownewPassword ? "text" : "password"}  // ✅ FIXED
      placeholder="Enter New Password"
      name="newPassword"
      value={input.newPassword}
      onChange={handleChange2}
    />
    <span
      onClick={() => setShownewPassword(!shownewPassword)}
      style={{
        position: "absolute",
        right: "145px",
        top: "50%",
        transform: "translateY(-50%)",
        cursor: "pointer",
      }}
    >
      {shownewPassword ? <FaEyeSlash /> : <FaEye />}
    </span>
  </div>
  {validationErrors.newPassword && (
    <span style={{ color: '#fc692a' }}>{validationErrors.newPassword}</span>
  )}

  {/* CONFIRM PASSWORD */}
  <label className="form-label mt-3">Confirm Password <span style={{ color: '#fc692a' }}> *</span></label>
  <div style={{ position: "relative" }}>
    <input
      className="form-control"
      type={showcnfrmPassword ? "text" : "password"}
      placeholder="Enter Confirm Password"
      name="ConfirmPassword"
      value={input.ConfirmPassword}
      onChange={handleChange2}
    />
    <span
      onClick={() => setShowcnfrmPassword(!showcnfrmPassword)}
      style={{
        position: "absolute",
        right: "145px",
        top: "50%",
        transform: "translateY(-50%)",
        cursor: "pointer",
      }}
    >
      {showcnfrmPassword ? <FaEyeSlash /> : <FaEye />}
    </span>
  </div>
  {validationErrors.ConfirmPassword && (
    <span style={{ color: '#fc692a' }}>{validationErrors.ConfirmPassword}</span>
  )}

</div>

 
 
      { password &&  <p className='mx-3'>Error: <span  style={{ color: "#fc692a", textAlign: 'center' }} className='mx-2' >{confirm}</span> </p>}
        <div className='row m-2'>
          <div className='col '>
            <button className='border-0 rounded px-3 py-1 text-white  m-2'
 
              type="submit" disabled ={showPopup || showPopup1}  >Submit</button>
 
            <button className='border-0 rounded px-3 py-1 text-white  m-2'
              onClick={handleCancelPopup}
              disabled ={showPopup || showPopup1}
              type="button">Cancel</button>
          </div>
        </div>
      </form>
      {showPopup && (
        <div className="popup ">
          <div className="popup-content p-2">
            <label className='form-label d-flex align-items-center ms-3'>Enter Otp Number for the {maskedNumber}  </label>
            <input className='form-input  w-100 '
              type="tel" placeholder="Enter Otp Number"
              required
              maxLength={8}
              name="otp"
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
 
      {showPopup2 && (
        <div className="popup ">
          <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
            <p>{changepassword}</p>
            <button
              className='border-0 rounded text-white m-3 '
              onClick={handleOkPopup1}>OK</button>
          </div>
        </div>
      )}
          {showPopup1 && (
        <div className="popup ">
          <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
            <p>{changepassword}</p>
            <button
              className='border-0 rounded text-white m-3 '
              onClick={handleOkPopup}>OK</button>
          </div>
        </div>
      )}
      {loading && (
                    <div className="loading-overlay">
                      <div className="loading-popup">
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Please wait..</span>
                      </div>
                    </div>
 
                  )}
    </div>
    </center>
    </>


  )
}
 
 
export default ChangePassword
 