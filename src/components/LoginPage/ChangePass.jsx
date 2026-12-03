import React, { useState, useEffect } from 'react';
import Baseurl, { baseurlotp, Userurl } from '../Baseurl';
import '../WalletManagement/Dealerstatus.css';
import image1 from '../images/pyrologo.png';
import Bimage from '../images/Bsnllogo.png'
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import {getUserurl , getbaseurlotp} from "../../ConfigLoader"
const ChangePass = () => {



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
  
  const LoggedinUsername = localStorage.getItem('LoggedinUsername')?.replace(/"/g, '');
  const oldPassword = localStorage.getItem('Password')?.replace(/"/g, '');
  const hrmsId = localStorage.getItem('hrmsid')?.replace(/"/g, '');
const [cleanedPhoneNumber] = useState(() => {
  const usermsdin = localStorage.getItem("mssdin");
  return usermsdin?.replace(/"/g, "");
});
console.log("Cleaned Phone:", cleanedPhoneNumber);
  const [input, setInput] = useState({
    hrmsId: hrmsId,
    username: LoggedinUsername,
    oldPassword: oldPassword,
    newPassword: '',
    ConfirmPassword: '',
    operation: 'change_password',
  });
  const ResendOtp = () => {
    setTimerActive(true);
    setSeconds(60);
    fetchSendOtp();
    setOtpMessage(false);
  }
  const [errors, setErrors] = useState({});
  const [passwordError, setPasswordError] = useState({});
  const [otp, setOtp] = useState('');
  const [otpMessage, setOtpMessage] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [changePasswordMessage, setChangePasswordMessage] = useState('');
  const [confirmMessage, setConfirmMessage] = useState('');
  const [password1, setPassword1] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);

  const maskedNumber = typeof cleanedPhoneNumber === 'string'
  ? cleanedPhoneNumber.slice(-4).padStart(cleanedPhoneNumber.length, "*")
  : "";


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

  const handleOtpChange = (e) => {
    setOtp(e.target.value.replace(/\D/g, ""));
  };

  const handleChange2 = (e) => {
    const { name, value } = e.target;
    let errorMessages = '';

    if (name === 'newPassword' || name === 'ConfirmPassword') {
      const regexCapital = /[A-Z]/;
      const regexNumber = /\d/;
      const regexSpecial = /[!@#$%^&*(),.?":{}|<>]/;
      const regexMinLength = /^.{8,}$/;

      const hasCapital = regexCapital.test(value);
      const hasNumber = regexNumber.test(value);
      const hasSpecial = regexSpecial.test(value);
      const hasMinLength = regexMinLength.test(value);

      errorMessages = [
        !hasCapital && 'Contains at least 1 upper case letters (A-Z)',
        !hasNumber && 'One number (0-9)',
        !hasSpecial && 'One symbol ($%&^*@#)',
        !hasMinLength && 'Contains at least 8 characters'
      ].filter(Boolean).join(' ');

      setPasswordError((prev) => ({ ...prev, [name]: errorMessages }));
    }

    setInput((prev) => ({ ...prev, [name]: value.trimStart() }));
  };

  const handleMobileNumberSubmit = (e) => {
    e.preventDefault();

    if (input.oldPassword !== input.newPassword) {
      if (input.newPassword === input.ConfirmPassword) {
        if (!passwordError.newPassword) {
          fetchSendOtp();
          setShowPopup(true);
          setPassword1(false);
        }
      } else {
        setConfirmMessage('New Password and Confirm Password should be the same');
        setPassword1(true);
      }
    } else {
      setConfirmMessage("New Password should not be the same as Old Password");
      setPassword1(true);
    }
  };

  const fetchSendOtp = async () => {
    const OPTIONS = { method: 'POST', headers: { 'Content-Type': 'application/json' } };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/otpGenerate?msisdn=${cleanedPhoneNumber}&operation=changepassword`, OPTIONS);
      const data = await response.json();
      if (data.status === 200) {
        setShowPopup(true);
        setTimerActive(true);
      } else {
        setOtp('');
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Error fetching OTP:", error);
    }
  };

  const fetchValidateOtp = async () => {
    const OPTIONS = { method: 'POST', headers: { 'Content-Type': 'application/json' } };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=changepassword&msisdn=${cleanedPhoneNumber}`, OPTIONS);
      const data = await response.json();
      setOtpMessage(data.message);
      if (data.status === 200) {
        fetchChangePassword();
        setShowPopup(false);
        
        setOtpMessage(data.message);
        setOtp("");
      } else {
            setOtppop(true);
        setOtp('');
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
    }
  };

  const fetchChangePassword = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    };
    console.log(input);
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/changePassword `, OPTIONS);
      const data = await response.json();
      setChangePasswordMessage(data.message);
      setShowPopup1(true);
    } catch (error) {
      console.error("Error changing password:", error);
      setShowPopup1(true);
    }
  };

  const handleClosePopup = () => {
    if (otp !== '') {
      fetchValidateOtp();
      setOtpMessage('');
    } else {
      setOtpMessage('OTP is required');
    }
  };

  const handleCancelPopup = () => {
    window.location.reload();
  };

  const handleOkPopup = () => {
    window.location.href = "/";
  };

  return (
<>
     {/* <img className='image p-4' src={image1} alt="Logo" /> */}
     
        {/* <img src={Bimage} className='BsnlLogo p-4 pt-0 pb-0 ' style={{float:"right"}} /> */}
  <div className="d-flex justify-content-center " style={{     
      minHeight: "110vh",
      height:"100vh",
      paddingBottom: "70px",
     
      display: "flex",
      background:"rgb(240 244 249)",
      alignItems: "center",
      overflow:"hidden",
      justifyContent: "center",
      // fontFamily: "Segoe UI, sans-serif"
      fontFamily: "Roboto",

    }}>
    
  <div style={{
          maxWidth: "900px",
              height: "450px",
          margin: "0 auto",          
           background:"white",
          padding: "20px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
        }}>
       
                  <h2 style={{ textAlign: "center", color: "#fc692a" }}>
            Update Password
</h2>
        <form className='d-flex' onSubmit={handleMobileNumberSubmit}>

   <div className="" style={{padding: "30px"}}>
                 <img className='image' src={image1} alt=" Pyro Logo" />
               
            <h1 className="mt-3" style={{ fontWeight: 200 }}>
  Find Your Password
</h1>

              <p className="mt-3">
                Enter Your Hrms Id and User name For Recovery
              </p>
              
              </div>

           <div className="mx-2 mt-4 d-flex flex-column justify-content-center" style={{padding: "30px"}}>
           <label className="form-label">
              New Password
              <span style={{ color: "#fc692a" }}>*</span>
              <div className="input-group">
                <input
                     className="form-input w-100 "
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter New Password"
                  name="newPassword"
                  required
                  value={input.newPassword}
                  onChange={handleChange2}
                />
                <FontAwesomeIcon
                  icon={showPassword ? faEye : faEyeSlash}
                  className="eye-icons"
                  onClick={() => setShowPassword(!showPassword)}
                />
              </div>
              {passwordError.newPassword && (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {passwordError.newPassword}
                </p>
              )}
            </label>
           
            <label className="form-label mt-">
              Confirm Password
              <span style={{ color: "#fc692a" }}>*</span>
              <div className="input-group">
                <input
                  className="form-input w-100"
                  type="password"
                  required
                  placeholder="Confirm Password"
                  name="ConfirmPassword"
                  value={input.ConfirmPassword}
                  onChange={handleChange2}
                />
              </div>
              {/* {passwordError.ConfirmPassword && (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {passwordError.ConfirmPassword}
                </p>
              )} */}
            </label>
            {password1 && <p className='mx-3'>Error: <span style={{ color: "#fc692a", textAlign: 'center' }} className='mx-2'>{confirmMessage}</span></p>}
     <div className='d-flex mt-3'>
         <button 
              className='border-0 rounded  text-white  me-2 w-25' 
              type='submit' style={{ background: '#fc692a' }}>Submit</button>
              
              <button className='border-0 rounded  text-white  w-25' style={{ background: '#fc692a' , height:"6vh" }}>
                <Link className="text-white " style={{ textDecoration: 'none' }} to="/">Cancel</Link>
              </button>
</div>
          </div>
         
            <div className=''>
          
            </div>
        
        </form>
 <center className='mt-5'>   <small> @Copyright 2025 Pyro 3.0 All Rights Reserved. </small></center>
          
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
            <span style={{ color: "#fc692a", textAlign: 'center' }}>{otpMessage}</span>
            <div className='d-flex justify-content-between align-items-center mt-1'>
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
 
              {otppop ? <span style={{ color: "#fc692a", textAlign: 'center' }}>{otpMessage}</span> : ''}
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
                <div className="popup1 ">
                  <div className="popup-content button  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              
                  <p>{changePasswordMessage}</p>
                    <button
                      className='border-0 rounded text-white m-3 '
                      onClick={handleOkPopup} type="button">OK</button>
 
                  </div>
                </div>
              )}

              
      </div>
      
    </div>
    </>
  );
};

export default ChangePass;