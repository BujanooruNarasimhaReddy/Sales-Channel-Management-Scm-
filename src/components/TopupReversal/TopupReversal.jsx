import React, { useState , useEffect } from 'react';
 import {getUserurl , getbaseurlotp , getTransactionurl} from "../../ConfigLoader";
import { use } from 'react';

const TopupReversal = () => {
  const [destMsisdn, setdestMsisdn] = useState("");
  const [Message, setMessage] = useState("");
    const [Msisdn, Setmsisdn] = useState("");
    const [Before, SetBefore] = useState("");
      const [After, SetAfter] = useState("");
  const [showPopup1, setShowPopup1] = useState(false);
   const [showPopuperr, setShowPopuperr] = useState(false);
  
  const [transactionDetails, setTransactionDetails] = useState(null);
  const [selectedTid, setSelectedTid] = useState("");
    const [Transactionurl, setTransactionurl] = useState("");
    const [baseurlotp, setbaseurlotp] = useState("");
  useEffect(() => {
    const fetchtransactionurl = async () => {
      try {
        const url = await getTransactionurl();
        setTransactionurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
 
    fetchtransactionurl();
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
  
  const usercreated_by = localStorage.getItem('username');
  let created_by = "";
  if(usercreated_by) {
  created_by = usercreated_by.replace(/"/g, '');
  }
   const CircleId = localStorage.getItem('circleId');
  let Circleid = "";
  if(CircleId) {
  Circleid = CircleId.replace(/"/g, '');
  }
 
  // localStorage.setItem('topup_reversal', JSON.stringify(data.data.dealerId));
  const DealerId = localStorage.getItem('DealerId');
  let Dealer_Id = " ";
  if(DealerId){
   Dealer_Id = DealerId.replace(/"/g, '');
  }
    console.log(Dealer_Id);
  const handleOkPopup = () => {
   setdestMsisdn("");
setShowPopuperr(false);
     setShowPopup1(false);
  };
  const handleStock =  () => {
   setOtppop(false);
    setTimerActive(true);
    setmessage(false);
    setOtp("");
    fetchSendOtp();
    setSeconds(60); 
    // handleSubmit(event);
    setOtpMessage(false);
    setShowPopup(true);
    console.log("govardhan");
    };
    const callHandleSubmit = () => {
      HandleSubmit({ preventDefault: () => {} });
    };

    const handleTopSubmit = async () => {
  
      const OPTIONS = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
         tId: selectedTid,          
          gui_username: created_by,
          
        })
      };
  
      try {
        const response = await fetch(`${Transactionurl}/ctopup-transaction-api/topupReversal`, OPTIONS);
        const data = await response.json();
    console.log(data.data.destMsisdn+"msisdn");
     setMessage(data.data.message);
          Setmsisdn(data.data.srcMsisdn);
         SetAfter(data.data.afterBalance);
          SetBefore(data.data.beforeBalance);
        if (data.data.statusCode === 2000) {
        
          setTransactionDetails(data.data);
          localStorage.setItem('DealerId', data.data.DealerId);
         setShowPopuperr(false);
          setShowPopup1(true);
        } else {
          setTransactionDetails("");
          setMessage(data.data.message);
          setShowPopuperr(true);
          setShowPopup1(false);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setMessage('An error occurred while fetching the data. Please try again later.');
        setShowPopup1(false);
        setShowPopuperr(true)
      }
    };
  

  

  const handleClick = () => {
    setdestMsisdn("");
    setTransactionDetails(null);
  };
  const HandleSubmit = async (e) => {
    e.preventDefault();
    const OPTIONS = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    };
  
    try {
      const response = await fetch(`${Transactionurl}/ctopup-transaction-api/getReversalListGui?msisdnOrTid=${destMsisdn}&circleId=${Circleid}`, OPTIONS);

      const data = await response.json();
  
      if (response.ok) {
        console.log(data);
        setTransactionDetails(data.data);

      setShowPopup1(false);
      } else {
         setShowPopup1(false);
         setShowPopuperr(true);
        console.log("pppppp");
        // setShowPopup1(true);
        setTransactionDetails("");
        setMessage(data.message);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setMessage('An error occurred while fetching the data. Please try again later.');
      setShowPopup1(false);
      setShowPopuperr(true);
    }
  };
  

  const handleTransctionid = (e) => {
    setdestMsisdn(e.target.value);
  };
// OTP CODE 

const [showPopup, setShowPopup] = useState(false);
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [otpmessage, setOtpMessage] = useState('');
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const mobileNumber =usermsdin.replace(/"/g, '');
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
  const [message, setmessage] = useState('');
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
 
  const ResendOtp = (event) => {
    event.preventDefault("")
    setOtppop(false);
    setTimerActive(true);
    setmessage(false);
    setOtp("");
    fetchSendOtp();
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
 
  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Topupreversal"}) 
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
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

  
 
  // 2nd step Validate OTP //
 
  const fetchValidateOtp = async (e) => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    try {
     
       const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
    

      const data = await response.json();
      console.log(data);
      setOtpMessage(data.message);
  console.log("pppappapap")
      if (data.status == 200) {
        console.log("pppappapap")
          handleTopSubmit(e);
        setShowPopup(false);
        setOtpMessage(false);

      }     else {
        setOtp("");
        setOtppop(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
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


  return (
    <div>
      <div className='heading-wallet mt-3'>
          <h4>Top-up Reversal</h4>
        </div>
      <div className='card  me-3' style={{ background: 'lightgray'}}>
        
        <form onSubmit={HandleSubmit}>
          <div className='form-group m-3'>
            <label className='form-label col-4'>
               Msisdn / Transaction Id
              <span style={{ color: '#fc692a' }}>*</span>
              <input
                className='form-input'
                type="tel"
                required
                maxLength={13}
                disabled = {showPopup || showPopup1}
                placeholder='Enter Destination Msisdn'
                name='destMsisdn'
                value={destMsisdn}
                onChange={handleTransctionid}
              />
            </label>
            <button
              className='border-0 col-1 rounded py-1 text-white m-3'
              type="submit"
                  disabled = {showPopup || showPopup1}
            >
              Search
            </button>
            <button
              className='border-0 col-1 rounded py-1 text-white m-3'
              type="button"
              onClick={handleClick}
                  disabled = {showPopup || showPopup1}
            >
              Cancel
            </button>
          </div>
          {transactionDetails ? (
            <div className="table-responsive custom-scroll m-3">
              <table className="table table-bordered">
                <thead className="bordered-row">
                <tr>
                  <th>Transaction Id</th>
                  <th>Amount</th>
                    <th>Date Of Transaction</th>
                  <th>Dealer After Amount</th>
                  <th>Dealer Before Amount</th>
                  <th>Dest Msisdn</th>
                  <th>Src Msisdn</th>
                  <th>Transaction Type</th>
                  <th>Reversal</th>
                </tr>
              </thead>
          <tbody>
  {Array.isArray(transactionDetails) &&
    transactionDetails.map((transaction, index) => (
      <tr key={index}>
        <td>{transaction.tid}</td>
        <td>{transaction.amount}</td>
         <td>{transaction.dateOfTransaction}</td>
        <td>{transaction.dealerAfterAmount}</td>
        <td>{transaction.dealerBeforeAmount}</td>
        <td>{transaction.destMsisdn}</td>
        <td>{transaction.srcMsisdn}</td>
        <td>{transaction.transactionType}</td>
        <td>
          <button
            style={{ backgroundColor: '#fc692a' }}
            className="button btn text-white my-2 me-2"
            type="button"
         onClick={() => {
  setSelectedTid(transaction.tid);
  handleStock();
}}
            disabled={showPopup || showPopup1}
          >
            submit
          </button>
        </td>
      </tr>
    ))}
</tbody>

            </table>
            <div className='row  d-flex justify-content-flex-end' style={{ display: 'flex', justifyContent: 'flex-end' }}>
          
              <button
                style={{ backgroundColor: '#fc692a' }}
                className="buton btn text-white my-2 col-1"
                type="button"
                onClick={handleClick}
                    disabled = {showPopup || showPopup1}
              >
                Reset
              </button>
            </div>
          </div>
        ) : (
          <div className='table-responsive m-3'>
            {/* <table className='table table-bordered'>
              <thead className='bordered-row'>
                <tr>
                  <th>DealerId</th>
                  <th>Dest Circle</th>
                  <th>Dest_Msisdn</th>
                  <th>Src Circle</th>
                  <th>Src_Msisdn</th>
                  <th>Tid</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="6">No data available</td>
                </tr>
              </tbody>
            </table> */}
          </div>
        )}

        </form>
       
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
        {showPopup1 && (
          <div className="popup">
            <div className="popup-content d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              <p>{Message} and the CTOPUP number is {Msisdn}  wallet balance before  :{Before}  wallet balance after : {After}
 </p>
              <button
                className='border-0 rounded text-white m-3'
                onClick={handleOkPopup}>OK</button>
            </div>
          </div>
        )}
          {showPopuperr && (
          <div className="popup">
            <div className="popup-content d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              <p>{Message} </p>
              <button
                className='border-0 rounded text-white m-3'
                onClick={handleOkPopup}>OK</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopupReversal;
