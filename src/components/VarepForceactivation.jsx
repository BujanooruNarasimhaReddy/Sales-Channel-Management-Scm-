import React from 'react';
import { getbaseurlotp, getTransactionurl } from '../ConfigLoader';
import { useState , useEffect } from 'react';

const  VarepForceactivation = () => {
    const [baseurlotp, setbaseurlotp] = useState("");
    const [Transactionurl, setTransactionurl] = useState("");

    useEffect(() => {
      getbaseurlotp().then(setbaseurlotp).catch((e) => console.error("Error fetching base URL:", e));
    }, []);

    useEffect(() => {
      getTransactionurl().then(setTransactionurl).catch((e) => console.error("Error fetching base URL:", e));
    }, []);

    const usermsdin = localStorage.getItem("mssdin");
  const cleanedPhoneNumber = usermsdin.replace(/"/g, "");
    const mobileNumber = usermsdin.replace(/"/g, "");
    const username1 = localStorage.getItem("username");
    const username = username1.replace(/"/g, "");
    const [transactionReports, setTransactionReports] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const [otpmessage, setOtpMessage] = useState("");
    const last4Digits = mobileNumber.slice(-4);
    const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
    const [otp, setOtp] = useState("");
    const [msisdn , setMsisdn] = useState("");
    const [otppop, setOtppop] = useState(false);
    const [showPopup1, setShowPopup1] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    // Timer State ///
 
    const [message , setmessage] = useState("");
    const [timerActive, setTimerActive] = useState(false);
    const [seconds, setSeconds] = useState(60); // 3 minutes in seconds
  const [forceVarep , setforceVarep] = useState("");
    var timerId = "" ;
    useEffect(() => {
      if (timerActive && seconds > 0) {
         timerId = setInterval(() => {
          setSeconds((prevSeconds) => prevSeconds - 1);
        }, 1000);
        return () => clearInterval(timerId);
      } else {
        setTimerActive(false);
      }
    }, [timerActive, seconds]);
   
  
    const ResendOtp = (event) => {
      event.preventDefault("")
      setOtppop(false);
      setTimerActive(true);
      setmessage(false);
      setSeconds(60); 
      handleSubmit(event);
      setOtpMessage(false);
    };
   
      
    
    const handleOtpChange = (e) => {
      const { name, value, type } = e.target;
      let processedValue = value;
      if (type === "tel") {
        processedValue = value.replace(/\D/g, "");
        setOtp(processedValue);
      }
    };
   
  

   const handleSubmit = async (event)  =>{
    setTimerActive(true);
    setSeconds(60);
        setOtp("");
       
    event.preventDefault();
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    try {
      const response = await fetch(
        `${baseurlotp}/ctopup/otpGenerate?msisdn=${cleanedPhoneNumber}&operation=Force_Varep`,
        OPTIONS
      );
      const data = await response.json();
      console.log(data);
      setOtpMessage(data.message);
 
      if (data.status == 200) {
        setShowPopup(true);
        setTimerActive(true);
      
      
      }   else {
        setOtp("");
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
 
  };
  const handleClosePopup1 =  ()  =>{
    window.location.reload("")
       };
 
   const handleCancel =  ()  =>{
window.location.reload("")
   };
   const handleMsisdn1 =  (e)  =>{
    const { name, value, type } = e.target;
    let processedValue = value;

    // Apply maxlength validation for "tel" type input
    if (type === "tel") {
      processedValue = value.replace(/\D/g, ""); // Remove non-digit characters
      processedValue = processedValue.slice(0, 15); // Limit to 15 characters
    }
    setMsisdn(processedValue);
       };
       const handleSubmit1 = async () => {
        const OPTIONS = {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        };
        try {
            const response = await fetch(
                `${Transactionurl}/ctopup-transaction-api/varepForceActivate?msisdn=${msisdn}&username=${username}`,
                OPTIONS
              );
              
          const data = await response.json();
            console.log(data);
          console.log(data.message);
          setforceVarep(data.message);
           if (data.status == 200){
            setShowPopup1(true);
        
           }
           else{
            setShowPopup1(true);
           }
          console.log(data);
        } catch (error) {
            console.error("Error fetching Force Varep:", error);
        }
      };
      
      
         
    
       const handleCancelPopup =  ()  =>{
        window.location.reload("");

       };
   
       const handleClosePopup = (e) => {
        e.preventDefault();
        if (otp !== "") {
          fetchValidateOtp();
          setmessage("");
    
        }  
           
        else {
          setOtpMessage("");
          setmessage("otp is required");
        }
      };
      const fetchValidateOtp = async () => {
        const OPTIONS = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        };
        try {
          const response = await fetch(
            `${baseurlotp}/ctopup/validateOtp?otp=${otp}&operation=Force_Varep&msisdn=${cleanedPhoneNumber}`,
            OPTIONS
          );
    
          const data = await response.json();
          console.log(data);
          setOtpMessage(data.message);
    
          if (data.status == 200) {
            handleSubmit1();
            setShowPopup(false);
            // setShowPopup1(true);
             console.log("pass");
            setOtpMessage(false);
    
          }     else {
            console.log("fail");
            setShowPopup(true);
            setOtp("");
            setOtppop(true);
            // setShowPopup1(true);
            setOtpMessage(data.message);
          }
        } catch (error) {
          console.error("Error fetching circles:", error);
        }
      };

  return (
    <form onSubmit={handleSubmit}>
    <div className='card mt-3 me-3' style={{ backgroundColor: 'lightgray', border: '1px solid #fc692a' }}>
        <h4 style={{ backgroundColor: '#fc692a', color: '#fff', textAlign: 'center', padding: '5px' }}>Varep Reports</h4>
       

       <div className='row m-2'>
<label className='form-label col-4'>
Mssidn<span style={{ color: '#fc692a' }}>*</span>
<input
  className='form-input '
  type="tel"
  name='msisdn'
  disabled={showPopup}
  minLength={10}
maxLength={10}
  required
  placeholder="Enter Agent Ctopup Number"
  value={msisdn}
   onChange={handleMsisdn1}
/>
</label>
    
            
     
       <div className='row m-2'>

       <button className='border-0 col-1 rounded py-1 text-white  my-3' type="submit">Search</button>
            <button className='border-0 col-1 rounded py-1 text-white ms-3 my-3'  type="submit" onClick={handleCancel}>Cancel</button>
       </div>
           
        </div>

      
          
        {showPopup && (
            <div className="popup">
              <div className="popup-content p-2">
                <label className="form-label d-flex align-items-center ms-3">
                  Enter Otp Received for the {maskedNumber}
                </label>
                <input
                  className="form-input   w-100"
                  type="tel"
                  placeholder="Enter Otp Number"
                  required
                  name="otp"
                  maxLength={8}
                  onChange={handleOtpChange}
                  value={otp}
                
                />
                <span style={{ color: "#fc692a", textAlign: "center" }}>
                  {message}
                </span>
                <div className="d-flex justify-content-between align-items-center mt-1">
                  {timerActive ? (
                    <div className="timer m-1 ">
                      Time Remaining: {Math.floor(seconds / 60)}:
                      {seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
                    </div>
                  ) : (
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
                  )}
                  {otppop ? (
                    <span style={{ color: "#fc692a", textAlign: "center" }}>
                      {otpmessage}
                    </span>
                  ) : (
                    ""
                  )}
                </div>

                <div className="d-flex justify-content-end mt-2">
                  <button
                    className="border-0 rounded text-white m-1"
                    onClick={handleClosePopup}
                  >
                    Submit
                  </button>
                  <button
                    className="border-0 rounded text-white m-1"
                    onClick={handleCancelPopup}
                  >
                    Cancel
                  </button>
                </div>
               

              </div>
            </div>
          )}

    </div>
    {showPopup1 && (
                <div className="popup ">
                  <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                    <p>{forceVarep}</p>
                    <button
                      className='border-0 rounded text-white m-3 '
                      onClick={handleClosePopup1}>OK</button>
                  </div>
                </div>
              )}
</form>
  )
}

export default VarepForceactivation