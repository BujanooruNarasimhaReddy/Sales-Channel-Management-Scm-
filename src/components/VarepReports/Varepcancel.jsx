import React, { useEffect, useState } from 'react';
 import {getUserurl , getbaseurlotp , getTransactionurl} from "../../ConfigLoader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
 
const Varepcancel = () => {
    const username1 = localStorage.getItem("username");
    const username = username1.replace(/"/g, '');
    const [msisdn, setMsisdn] = useState('');
    const [transactionId, settransactionId] = useState('');
    
    const [varep, setVarep] = useState([]);
    const [showPop, setShowpop] = useState(false);
    const [varep1, setVarep1] = useState("");
    
     const [showTid , setShowTid] = useState(false);
    const [showmsisdn , setShowmsisdn] = useState(false);
    const [Transaction_Id, setTransaction_Id] = useState("");
     const [validitybefore, setValiditybefore] = useState("");
      const [validityafter, setvalidityafter] = useState("");
        const [baseurlotp, setbaseurlotp] = useState("");
          const [Transactionurl, setTransactionurl] = useState("");
  useEffect(() => {
  const fetchUrls = async () => {
    try {
      const [otpUrl, txnUrl] = await Promise.all([
        getbaseurlotp(),
        getTransactionurl()
      ]);

      console.log("OTP URL:", otpUrl);
      console.log("Transaction URL:", txnUrl);

      setbaseurlotp(otpUrl);
      setTransactionurl(txnUrl);
    } catch (error) {
      console.error("Error fetching URLs:", error);
    }
  };

  fetchUrls();
}, []);

      const CircleId = localStorage.getItem('circleId');
  let Circleid = "";
  if(CircleId) {
  Circleid = CircleId.replace(/"/g, '');
  }
    const [varepqueppopup, setVarepqueppopup] = useState('')
    const [showpopup, setShowpopup] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 30;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
 
 
    
    let currentItems = [];
    if (Array.isArray(varep)) {
      currentItems = varep.slice(indexOfFirstItem, indexOfLastItem);
    }
    
    const totalPages = Math.ceil(varep.length / itemsPerPage);
    console.log(currentItems);
  
    const handlePageChange = (newPage) => {
        if (newPage < 1 || newPage > totalPages) {
            return;
        }
        setCurrentPage(newPage);
    };

    const formatRowDate = (value) => {
        if (value === null || value === undefined || value === "") return "";
        const parsed = new Date(value);
        if (!isNaN(parsed.getTime())) {
            const year = parsed.getFullYear();
            if (year >= 1990 && year <= 2100) return parsed.toISOString().slice(0, 10);
        }
        const m = String(value).match(/^(\d{2})-(\d{2})-(\d{4})/);
        if (m) return `${m[3]}-${m[1]}-${m[2]}`;
        return String(value);
    };
 
    const handleSearch = async (e) => {
        e.preventDefault();
        setShowpopup(false);
        setCurrentPage(1);

        if (!transactionId && !msisdn) {
            setVarep([]);
            setVarepqueppopup("Please enter a Transaction Id or a Msisdn to search.");
            setShowpopup(true);
            return;
        }
        if (!Transactionurl) {
            setVarep([]);
            setVarepqueppopup("Configuration not loaded yet. Please try again.");
            setShowpopup(true);
            return;
        }
        const params = new URLSearchParams();
        if (transactionId) params.set("transactionId", transactionId);
        if (msisdn) params.set("destMsisdn", msisdn);
        const OPTIONS = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        };
        try {
            const response = await fetch(`${Transactionurl}/ctopup-transaction-api/varep/queue/records?${params.toString()}`, OPTIONS);
            const raw = await response.text();
            let data1 = null;
            try { data1 = JSON.parse(raw); } catch (p) { console.error('Non-JSON response:', raw); }

            if (response.ok && data1 && data1.statusCode == 2000 && Array.isArray(data1.data) && data1.data.length > 0) {
                setVarep(data1.data);
            } else {
                setVarep([]);
                setVarepqueppopup((data1 && (data1.message || data1.status)) || `Request failed (${response.status} ${response.statusText})`);
                setShowpopup(true);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            setVarep([]);
            setVarepqueppopup(error.message || 'Unable to reach the server. Please try again.');
            setShowpopup(true);
        }
    };
    
  const [message, setmessage] = useState("");
    const [showOtpPopup, setShowOtpPopup] = useState(false);
    const usermsdin = localStorage.getItem("mssdin");
    const cleanedPhoneNumber = usermsdin.replace(/"/g, "");
    const mobileNumber = usermsdin.replace(/"/g, "");
  const [otpmessage, setOtpMessage] = useState("");
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
  const [otp, setOtp] = useState("");
  const [otppop, setOtppop] = useState(false);
   
  // Timer State ///
   
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60); // 3 minutes in seconds
   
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
   
   
  const ResendOtp = (e) => {
  e.preventDefault(); // Prevent default form submission behavior
  setOtppop(false);
  setTimerActive(true);
  setmessage("");
  setOtp("")
  setSeconds(60);
//   handleSubmit(event);
handleOtp(e); // Pass the event object to handleSubmit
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
  const handleCancelPopup = () => {
    setOtp("");
    setShowOtpPopup(false);
    setmessage("");    
  };
    const handleOtp = async (event) => {
      event.preventDefault();  
      setOtppop(false);
      setTimerActive(true);
      setmessage("");
      setOtp("")
      setSeconds(60);
      
        const OPTIONS = {
          method: "POST",
          headers: { "Content-Type": "application/json" },        
      body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Multi Recharge Cancel"}) 
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
          const data = await response.json();
          console.log(data);
          setOtpMessage(data.message);
     
          if (data.status == 200) {
            setTimerActive(true);
            setSeconds(60);
            setShowOtpPopup(true);
            setTimerActive(true);
          
          
          }   else {
            setTimerActive(false);
            setSeconds(false);
            setOtp("");
            setShowOtpPopup(false);
          }
        } catch (error) {
          console.error("Error fetching circles:", error);
        }
      };
      const fetchValidateOtp = async (e) => {
        //  e.preventDefault();
        const OPTIONS = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        };
        try {
         const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
          const data = await response.json();
          console.log(data);
          setOtpMessage(data.message);
     
          if (data.status == 200) {
            handleSubmit();
            setShowOtpPopup(false);
            
         
            setOtpMessage(false);
     
          }     else {
          
            setShowOtpPopup(true);
            setOtp("");
            setOtppop(true);
         
            setOtpMessage(data.message);
          }
        } catch (error) {
          console.error("Error fetching circles:", error);
        }
      };
      

 
    const handleSubmit = async () => {
      try {
          const response = await fetch(`${Transactionurl}/ctopup-transaction-api/varep/queue/cancel?varepId=${selectedVarepId}&username=${username}`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(),
          });
          const raw = await response.text();
          let data = null;
          try { data = JSON.parse(raw); } catch (p) { console.error('Non-JSON response:', raw); }

          if (response.ok && data && data.statusCode == 2000) {
              setShowpop(true);
              setVarep1(data.message);
              setTransaction_Id(data.data ? data.data.transactionId : "");
          } else {
              setShowpop(true);
              setVarep1((data && (data.message || data.status)) || `Request failed (${response.status} ${response.statusText})`);
          }
      } catch (error) {
          console.error('Error fetching data:', error);
          setShowpop(true);
          setVarep1(error.message || 'Unable to reach the server. Please try again.');
      }
  };
  
      
    const handleCancel = () => {
        // window.location.reload('');
           setVarep([]);
        setMsisdn("");
        setTransaction_Id("");
        settransactionId("");
        setSelectedVarepId(null);
        setCurrentPage(1);
        setShowpopup(false);
        setShowpop(false);
        
    }
const handleSearchType = (e) => {
const value = e.target.value;

if (value == 1) {
setShowTid(true);
setShowmsisdn(false);
}
else if (value == 2){
  setShowTid(false);
setShowmsisdn(true);
}


}
      const handleTid = (e) => {
        settransactionId(e.target.value);
    } 
    const handleMsisdn = (e) => {
        setMsisdn(e.target.value);
    }
    const handleOkPopup = () => {
        // window.location.reload('');
        setVarep([]);
        setShowpop(false)
        setShowpopup(false);
        setMsisdn("");
    }
  
    const [currentItemss, setCurrentItemss] = useState([
        // Initial state of your items, assuming isChecked is a property on each item
        { id: 1, isChecked: false },
        { id: 2, isChecked: false },
        // Add more items as needed
      ]);
  
      const [selectedVarepId, setSelectedVarepId] = useState(null);

      const handleRadioChange = (selectedIndex) => {
          const updatedItems = currentItems.map((item, index) => ({
              ...item,
              isChecked: index === selectedIndex,
          }));
          setVarep(updatedItems);
          setSelectedVarepId(currentItems[selectedIndex].varepId);
          console.log("Selected VarepId:",selectedVarepId);
      };
 
     const handleClosePopup = (e) => {
  e.preventDefault();
  if(otp !== '') {
    fetchValidateOtp();
    setmessage('');   
  }
else {
  setmessage('otp is required');
setOtppop("")
setOtpMessage("");
}
};

    return (
        <>
            <form className='mt-3' onSubmit={handleOtp}>
            <h4 >Multi Recharge Cancel</h4>
                <div className='card  me-3' style={{ backgroundColor: 'lightgray'}}>
                  
                    <div className='form-group my-3 d-flex justify-content-center align-items-center'>
                      <label className='form-label col-3'>
                        Search Type
                        <select className='form-select' name=""
                      //  disabled ={showOtpPopup || showpopup || showPop || varep}
                        onChange={handleSearchType}>
                          <option value="">Select Search Type</option>
                             <option value="1">Transaction Id</option>
                                <option value="2">Msisdn</option>
                        </select>
                      </label>
                      {showmsisdn &&(
 <label className='form-label col-3 m-3'>
                            Msisdn
                            <span style={{ color: '#fc692a' }}>*</span>
                            <input
                                className='form-input'
                                type="tel"
                                placeholder='Enter Msisdn'
                                required
                                disabled ={showOtpPopup || showpopup || showPop }
                                name="msisdn"
                                minLength={10}
                                maxLength={10}
                                pattern="[0-9]*"
                                onChange={handleMsisdn}
                                value={msisdn}
                            />
                        </label>
                      )}
                        {showTid &&(
 <label className='form-label col-3 m-3'>
                            Transaction Id
                            <span style={{ color: '#fc692a' }}>*</span>
                            <input
                                className='form-input'
                                type="tel"
                                placeholder='Enter Transaction Id'
                                required
                                disabled ={showOtpPopup || showpopup || showPop }
                                name="transactionId"
                                minLength={10}
                                maxLength={10}
                                pattern="[0-9]*"
                                onChange={handleTid}
                                value={transactionId}
                            />
                        </label>
                      )}
                       
                        <button className='border-0 col-1 rounded py-1 text-white mt-4'
                            disabled ={showOtpPopup || showpopup || showPop}
                        type="button" onClick={handleSearch} >Search</button>
                        <button className='border-0 col-1 rounded py-1 text-white mt-4 ms-3' 
                            disabled ={showOtpPopup || showpopup || showPop}
                        type="button" onClick={handleCancel} >Cancel</button>
                    </div>
                 
 
                    {varep !== null ? <>
                        {varep.length > 0 && (
                            <div className='table-responsive mx-2'>
                                <table className='table table-bordered'>
                                    <thead className='bordered-row'>
                                        <tr>
                                            <th>S.NO </th>                                         
                                            <th>Subscriber Msisdn</th>                                           
                                            <th>Amount</th>                                         
                                            <th>Recharge Date</th>                                          
                                            <th> Dest Msisdn</th>                                           
                                            <th>TID</th>                                        
                                            <th>Check Box</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentItems.map((item, index) => (
                                            <tr key={index}>
                                                 <td>{indexOfFirstItem + index + 1}</td>
                                             
                                             
                                                <td>{item.destMsisdn}</td>  
                                             
                                                <td>{item.amount}</td>  
                                               <td>{formatRowDate(item.createdTimestamp)}</td>
                                                <td>{item.destMsisdn}</td>
                                            
                                             
                                                <td>{item.transactionId}</td>
                                          
                                                <td><input
                type="radio"
                name={`checkbox-${item.Id}`}
                checked={item.isChecked}
    
              
              
                onChange={() => handleRadioChange(index)}
              />
            </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
 
 
 
                                <div className="pagination mt-3">
                               
  
                       
                         <div className='row m-1'>
            <div className='col ms-1'>
              <button
                className='border-0 rounded px-2 py-1 text-white m-1 mb-5'
                style={{ fontSize: '0.9rem' }}
                type="submit"
                disabled ={showOtpPopup || showpopup || showPop}
              >
                Submit
              </button>
              <button
                className='border-0 rounded px-2 py-1 text-white m-1 ms-3'
                style={{ fontSize: '0.9rem' }}
                disabled ={showOtpPopup || showpopup || showPop}
                type="button"
            onClick={handleCancelPopup}
           
              >
                Cancel
              </button>
            </div>
            <div className="pagination mt-3">
            <FontAwesomeIcon
                                        icon={faAngleLeft}
                                        className="arr"
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                    />
                                    <div className='mx-2'>
                                        <span className=""> Page {currentPage} of {totalPages} </span>
                                    </div>
                                    <FontAwesomeIcon
                                        icon={faAngleRight}
                                        className="arr"
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                    />
                                    </div>
          </div>      
                       
                                </div>
                            </div>)}
 
                    </> : (<>
                        <div className='table-responsive m-3'>
                            <table className='table table-bordered'>
                                <thead className='bordered-row'>
                                   <tr>
                                            <th>S.NO </th>                                         
                                            <th>Subscriber Msisdn</th>                                           
                                            <th>Amount</th>                                         
                                            <th>Recharge Date</th>                                          
                                            <th> Auto Activation Date</th>                                           
                                            <th>TID</th>                                        
                                            <th>Check Box</th>
                                        </tr>
                                </thead>
                                <tbody>
                                    <tr><td colSpan="7"> No Data Available</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </>)}
                </div>
 
          
            </form>
         {showOtpPopup && (
             <div className="popup " >
          <div className="popup-content p-2  "  >
            <label className='form-label d-flex align-items-center ms-3'>Enter Otp Received for the {maskedNumber}</label>
            <input className='form-input  w-100 '
              type="tel" placeholder="Enter Otp Number"
              required
              name="otp"
              maxLength={8}
              onChange={handleOtpChange}
              value={otp}
            />
            <span style={{ color: "#fc692a", textAlign: 'center' }}>{message}</span>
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
            {showPop && (
                <div className="popup ">
                  <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                    <p>{varep1} </p>
                    <button
                      className='border-0 rounded text-white m-3 '
                      onClick={handleOkPopup}>OK</button>
                  </div>
 
                </div>
              )}
            {showpopup && (
                        <div className="popup ">
                            <div
                                className="popup-content  d-flex justify-content-center align-items-center"
                                style={{
                                    boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                                    border: "1px solid #fc692a",
                                }}
                            >
                                <p>{varepqueppopup}</p>
                                <button
                                    className="border-0 rounded text-white m-3 "
                                    onClick={handleOkPopup}
                                >
                                    OK
                                </button>
                            </div>
                        </div>
                    )}
        </>
    );
};
 
export default Varepcancel;