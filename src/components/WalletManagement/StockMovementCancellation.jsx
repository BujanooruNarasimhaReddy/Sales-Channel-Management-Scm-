import React, { useState, useEffect } from 'react';
// import Baseurl, { baseurlotp, South, stockUrl } from '../Baseurl';
import { use } from 'react';
 import {getStockUrl , getbaseurlotp } from "../../ConfigLoader"
const StockMovementCancellation = () => {
  // Helper to get circle name from id
    const [baseurlotp, setbaseurlotp] = useState("");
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
      const [stockUrl, setStockUrl] = useState("");
      useEffect(() => {
    const fetchStockUrl = async () => {
      try {
        const url = await getStockUrl();
        setStockUrl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
 
    fetchStockUrl();
  }, []);


const getCircleName = (id) => {
  if (!Array.isArray(circles)) return id;
  const circle = circles.find(c => String(c.circle_id) === String(id));
  if (!circle) {
    // console.log('No circle found for id:', id, 'in circles:', circles);
    return id;
  }
  if (!circle.circle_name) {
    console.log('Circle object missing circle_name:', circle);
    return JSON.stringify(circle);
  }
  return circle.circle_name;
};

    const [loading, setloading] = useState(false);

const circleId = sessionStorage.getItem("circleId");
 const circle = circleId ? circleId.replace(/"/g, ''): '';
  const hrmsid1 = localStorage.getItem("hrmsid");
  const hrmsid = hrmsid1 ? hrmsid1.replace(/"/g, '') : '';
  const Circle = localStorage.getItem('hrmsid');
  const CircleId = Circle ? Circle.replace(/"/g, '') : '';
  const username1 = localStorage.getItem("username");
  const username = username1 ? username1.replace(/"/g, '') : '';
  const [srcNumber , setSrcNumber] = useState("");
  const [srcBalancebefore , setsrcBalancebefore] = useState("");
  const [srcAfterBalance , setsrcAfterBalance] = useState("");
    const [destNumber , setdestNumber] = useState("");
  const [destBalancebefore , setdestBalancebefore] = useState("");
  const [destAfterBalance , setdestAfterBalance] = useState("");
  const [message, setmessage] = useState('');
  const [transctionid, setTransctionid] = useState('');
  const [transctionid1, setTransctionid1] = useState([]);
   const [circlesdata, setCirclesdata] = useState([]);
  const [stockcancellation, setStockcancellation] = useState('');
  const [showPopup1, setShowPopup1] = useState(false);
  const [showPopuperr, setshowPopuperr] = useState(false);
  
  const [showPopup, setShowPopup] = useState(false);
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [otpmessage, setOtpMessage] = useState('');
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const mobileNumber =usermsdin.replace(/"/g, '');
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
 
  // Timer State ///
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
   const [errors, setErrors] = useState('');
  const [selectedwallet, setSelectedWallet] = useState("")
    const [wallet_type, setwallet_type] = useState("");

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
 
  const ResendOtp = (event) => {
    event.preventDefault("")
    setOtppop(false);
    setTimerActive(true);
    setmessage(false);
    setOtp("");
    
    setSeconds(60); 
    // handleSubmit(event);
    setOtpMessage(false);
  };
  const handleOtpChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
    }
    setOtp(processedValue);
  };
 
 sessionStorage.getItem("circleId");


const handleformSubmit = async (e) => {
  e.preventDefault();
  const OPTIONS = {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
  };

 try {
  const response = await fetch(
    `${stockUrl}/stock-api/stockMovementTransactions?transaction_id=${transctionid}&wallet_type=${selectedwallet}&userName=${username}`,
    OPTIONS
  );

  const data = await response.json();
  setStockcancellation(data.message); 
  // Defensive check before accessing array element
  if (Array.isArray(data.data) && data.data.length > 0) {
    const circleId = data.data[0].circle_id;
    console.log("Circle ID:", circleId);
 console.log("data"+data.data[0].src_msisdn);

   if (response.ok && data.statusCode === 2000) {
  setStockcancellation(data.message); // ✅ Only set when successful
       
      console.log("data"+data);

  setTransctionid1(data.data);
  sessionStorage.setItem("circleId", String(data.data[0].circle_id));


} else {
  console.error("Error:", data.message);
  setStockcancellation(data.message); // 
  setTransctionid1(data.data);
  setshowPopuperr(true);
  setShowPopup1(false)
  setshowPopuperr(true);
}

  } else {
    console.warn("No transaction data found.");
    setTransctionid1([]);
    setShowPopup1(false);
    setshowPopuperr(true);
  }
} catch (error) {
  console.error("Fetch error:", error);
  setShowPopup1(false);
 setshowPopuperr(true);
}

};

 
// Stock Movement Cancel api //
 
const SubmitApi = async (circleId) => {
  console.log("Transaction ID:", transctionid);
  setloading(true);

  const OPTIONS = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      guiUser: username,
      transaction_id: transctionid,
      walletType: wallet_type,
      circleId: circle,
    }),
  };

 try {
  const response = await fetch(`${stockUrl}/stock-api/stockMovementCancel`, OPTIONS);
  const data = await response.json();
  console.log("API Response:", data);
if (data && data.data) {
  const record = data.data;
  console.log(record.srcMsisdn);

  setSrcNumber(record.srcMsisdn);
  setdestNumber(record.destMsisdn);
  setsrcBalancebefore(record.srcBalanceBefore);
  setsrcAfterBalance(record.srcBalanceAfter);
  setdestBalancebefore(record.destBalanceBefore);
  setdestAfterBalance(record.destBalanceAfter);
}

if (response.ok && data.statusCode === 2000) {
  setStockcancellation(data.message || "SUCCESS");
  setShowPopup1(true);
  setshowPopuperr(false);
} else {
  setStockcancellation(data.message || "FAILED");
  setShowPopup1(false);
  setshowPopuperr(true);
}
} catch (error) {
  console.error("Error in SubmitApi:", error);
  setShowPopup1(false);
  setshowPopuperr(true);
} finally {
  setloading(false);
}

};

 useEffect(() =>{
  fetchcircles();
 },[])
 const [circles, setCircles] = useState([]);
  const fetchcircles = async () => {
   try {
          const response = await fetch(`${baseurlotp}/masterdata-db-api/circles`);
          const data1 = await response.json();
          console.log("CirclesDealer", JSON.stringify(data1.data));
          setCircles(data1.data);
          console.log("SSA OBJ", JSON.stringify(data1.data));
          // console.log(RoleId);
        } catch (error) {
          console.error("Error fetching circles:", error);
        }
      };
  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
   body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Stockmomentcancellation"})
  };
  try {
       const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      console.log(data);
      if (data.status === 200) {
        setShowPopup(true);
        setTimerActive(true);
      } else {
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
      setOtpMessage(data.message);
      if (data.status === 200) {
        setShowPopup(false);
        setloading(true);
        SubmitApi();
     
      } else {
        setOtp('');
        setOtppop(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
 
 
  const handleStock =  () => {
  fetchSendOtp();
  setShowPopup(true);
  console.log("govardhan");
  };
 
  const handletransctionid = (e) => {
    setTransctionid(e.target.value);
  };
 
  const handleClick = () => {
    window.location.reload('');
  };
 
  const handleOkPopup = () => {
    window.location.reload('');
  };
  const handleClosePopup = () => {
    console.log(otp)
    if (otp !== '') {
      fetchValidateOtp();
      setmessage('');
    } else {
      setmessage('otp is required');
      setOtpMessage("");
    }
  };
 
  const handleCancelPopup = () => {
    setOtp('');
    setShowPopup(true);
    setmessage('');
    window.location.reload();
  };
 const handlechangecancel = () => {
  window.location.reload('')
 }

const handlewalletChange = (event) => {
  const selectedwallet = event.target.value;
  setwallet_type(selectedwallet);
  setSelectedWallet(selectedwallet); // if needed elsewhere

  const { name, value } = event.target;
  setErrors((prev) => ({
    ...prev,
    [name]: value.trimStart() ? "" : `${name} is required`,
  }));
};
  return (
    <>

<div className='heading-wallet mt-3'>
        <h4 style={{ }}>Stock Movement Cancellation</h4>
      </div>
    <div className='card  me-3' style={{ background: 'lightgray' }}>
     
      <form onSubmit={handleformSubmit}>
        <div className='form-group m-3 '>
          <label className='form-label col-4 '>Transaction Id
            <span style={{ color: '#fc692a' }}> *</span>
            <input
              className='form-input'
              type="tel"
              disabled = {showPopup || showPopup1}
              required
              minLength={6}
              maxLength={12}
              placeholder='Enter Transaction Id'
              value={transctionid}
              onChange={handletransctionid}
            />
          </label>
   <label className='form-label col-4 '>Wallet Type <span style={{ color: '#fc692a' }}>*</span>
            <select className='form-select' name='wallet_type'
              value={wallet_type} onChange={handlewalletChange}
              disabled={showPopup || showPopup1}>
              <option value="">--Select--</option>
              <option value="1">Channel Pay</option>
              <option value="2">CBP</option>
            </select>
            {errors.wallet_type ? <p style={{ color: "#fc692a" }}>
            {"Wallet Type is required"}</p> : ''}
          </label>
          <button
            className='border-0 col-1  rounded py-1  text-white  m-3'
            type="submit"
                 disabled = {showPopup || showPopup1}
          >
            Search
          </button>
          <button
            className='border-0 col-1  rounded py-1  text-white  m-3'
            type="submit" onClick={handlechangecancel}
                 disabled = {showPopup || showPopup1}
          >
            Cancel
          </button>
        </div>
        {transctionid1 !== null ? (
          <div className='table-responsive m-3 '>
            {transctionid1.length > 0 && (
              <>
                <table className='table table-bordered'  style={{overflow:'hidden'}}>
                  <thead className='bordered-row'>
                    <tr>
                      <th>Transaction Id</th>
                      <th>Circle</th>
                       <th>SSA</th>
                     
                      <th>Source Dealer Msisdn</th>
                      <th>Destination Dealer Msisdn</th>
                      <th>Amount </th>
                      {/* <th>Tax Type</th> */}
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(transctionid1) && transctionid1.length > 0 ? (
                      transctionid1.map((item, index) => (
                        <tr key={index}>
                          <td>{item.transaction_id}</td>
                            <td>{getCircleName(item.circle_name)}</td>
                          <td>{item.ssa_name}</td>
                          <td>{item.src_msisdn}</td>
                          <td>{item.dest_msisdn}</td>
                          <td>{item.amount}</td>
                          {/* <td>{item.txnType}</td> */}
                          <td>{item.cdt}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8">No data available</td>
                      </tr>
                    )}
                  </tbody>
                </table>
                <div className='row me-5 d-flex justify-content-flex-end' style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    style={{ backgroundColor: '#fc692a' }}
                    className="button btn text-white my-2 me-2 col-3"
                    type="button"
                    onClick={handleStock}
                              disabled = {showPopup || showPopup1}
                  >
                    Confirm Stock Cancellation
                  </button>
 
                
                  <button
                    style={{ backgroundColor: '#fc692a' }}
                    className="buton btn text-white my-2 me-3  col-1"
                    type="button"
                    onClick={handleClick}
                              disabled = {showPopup || showPopup1}
                  >
                    Reset
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className='table-responsive m-3'>
            <table className='table table-bordered'>
              <thead className='bordered-row '>
                <tr className=''>
                  <th>User Name</th>
                  <th>Msisdn</th>
                  <th>Date&Time</th>
                  <th>Wallet Type</th>
                  <th>Dealer Id</th>
                  <th>Operation Type</th>
                  <th>Transaction Id</th>
                  <th>IP Address</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="9">No data available</td>
                </tr>
              </tbody>
            </table>
 
          </div>
        )}
 
      </form>
      {showPopup && (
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
          {loading && (
                    <div className="loading-overlay">
                      <div className="loading-popup">
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Please wait..</span>
                      </div>
                    </div>
 
                  )}
        {showPopup1 && (
                    <div className="popup ">
                      <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                        <p>{stockcancellation} <br/>
                           <b>Source  ({srcNumber})</b><br/>
                           Balance before: {srcBalancebefore} , After balance: {srcAfterBalance}<br/>
                            <b>Destination({destNumber})</b> <br/>
                           Balance before: {destBalancebefore} , After balance: {destAfterBalance}</p>
                        <button
                          className='border-0 rounded text-white m-3  '
                          onClick={handleOkPopup}>OK</button>
                      </div>
                    </div>
                  )}
                      {showPopuperr && (
                    <div className="popup ">
                      <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                        <p>{stockcancellation}</p>
                        <button
                          className='border-0 rounded text-white m-3  '
                          onClick={handleOkPopup}>OK</button>
                      </div>
                    </div>
                  )}
    </div>
    </>
  );
};
 
export default StockMovementCancellation;
 
 