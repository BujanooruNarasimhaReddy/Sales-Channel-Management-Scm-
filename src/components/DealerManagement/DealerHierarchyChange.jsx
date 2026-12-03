import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/css/bootstrap.css';
import '../DealerManagement/DealerHierarchyChange.css'
// import Baseurl, { baseurlotp, DealerUrl } from '../Baseurl';
import {getDealerUrl , getbaseurlotp } from "../../ConfigLoader"

const DealerHierarchyChange = () => {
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
  const [mssidn, setMssidn] = useState('');
  const [circle, setCircle] = useState('');
  const [ssa, setSsa] = useState('');
  const [notif , setNotif] = useState("");
  const [showPopupNotif , setshowPopupNotif] = useState(false);

  const [type, setType] = useState('');
  const [category, setCategory] = useState('');
  const [mssidnDest, setmssidnDest] = useState('');
  const [circleDest, setcircleDest] = useState('');
  const [ssaDest, setssaDest] = useState('');
  const [categoryDest, setcategoryDest] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [otpmessage, setOtpMessage] = useState('');
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [message, setmessage] = useState('');
  const usermsdin = localStorage.getItem('mssdin');
  const [DealerHierarchy, setDealerHierarchy] = useState('');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const [dealerdatasrc, setDealerdatasrc] = useState({});
  const [dealerdatadest, setDealerdatadest] = useState({});

  const mobileNumber = usermsdin.replace(/"/g, '');

  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");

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
    setOtp("");
    setOtppop("");
    setOtpMessage(false);
  }

  const handleOtpChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  }
  const handlecirclechange = (e) => {
    setCircle(e.target.value)
  }

  const handlessachange = (e) => {
    setSsa(e.target.value)
  }
  const handlecategorychange = (e) => {
    setCategory(e.target.value)
  }

  const handlecircleDestchange = (e) => {
    setcircleDest(e.target.value)
  }
  const handlessaDestchange = (e) => {
    setssaDest(e.target.value)
  }

  const handlecategoryDestchange = (e) => {
    setcategoryDest(e.target.value)

  }

  const handleCancelChange = () => {
    window.location.reload();
  }
  const handleClosePopup = () => {
    if (otp !== '') {
      fetchValidateOtp();
      setmessage('');
    }
    else {
      setmessage('otp is required');
      setOtpMessage("");
    }
  };

  const handleCancelPopup = () => {
   window.location.href = '/DealerHierarchyChange'
  }

  const handleOkPopup = () => {
   window.location.href = '/DealerHierarchyChange'

  }

  const handleOkNotifPopup = () => {
window.location.href = '/DealerHierarchyChange'

  }


  // 1st step Send OTP //

  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "DealerHierarchyChange"})
  };
  try {
       const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      console.log(data)
      if (data.status == 200) {
        setShowPopup(true);
        setTimerActive(true);
        // fetchValidateOtp();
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

        setShowPopup(false);
        Hierarchy();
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


  const handlemssidnchange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value.trim();
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 10);
      setMssidn(processedValue);
      setDealerdatadest({});
      console.log(mssidn);
    }   

   
   
  
    

  }



  const handlemsd = async () => {
    const OPTIONS = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    };
    if (mssidn.toString().length === 10) { 
      try {
        const response = await fetch(`${DealerUrl}/ctopup-dealer-api/dealerWithMobile?msisdn=${mssidn}&guiUsername=${username}`, OPTIONS);
        const result = await response.json();
        setDealerdatasrc(result.data || {});
        
        setNotif(result.message);
if (result.status == 200){
  setshowPopupNotif(false);
}
else{
  setshowPopupNotif(true); 
  setDealerdatadest({});
}
      } catch (error) {
        console.error('Error fetching data:', error);
     
   
      }
    }
   
  }



  const handlemsd1 = async () => {

    const OPTIONS = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    };
    if (mssidnDest.toString().length === 10) {  // Change from dealermssidn.length to mssidn.length
      try {
        const response = await fetch(`${DealerUrl}/ctopup-dealer-api/dealerWithMobile?msisdn=${mssidnDest}&guiUsername=${username}`, OPTIONS);
        const result = await response.json();
        setDealerdatadest(result.data || {});
        
        setNotif(result.message);
        if (result.status == 200){
         
          setshowPopupNotif(false);
        }
        else{
          console.log("noooo") 
          setshowPopupNotif(true);
          setDealerdatadest({});
        }
        // console.log(result);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }

  }

  /// destination mssidin api //

  const handlemssidnDestchange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value.trim();
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 10);
      setmssidnDest(processedValue);
      console.log(mssidnDest);
    }

  }

  ///   source and destination final api // 


  const handleFormSubmit = async (e) => {
    e.preventDefault();

    setTimerActive(true);
    setSeconds(60);
 
    setOtp("");
    setOtppop("");
    setOtpMessage(false);
    // console.log(dealerdata.circle,dealerdata1.circle,dealerdata.ssa,dealerdata1.ssa,dealerdata.category,dealerdata1.category)
if (mssidn !== mssidnDest) {
  if (dealerdatasrc.dealer_type !== "FRANCHISE" && dealerdatadest.dealer_type !== "RETAILER" ) {
    if (dealerdatasrc.circle === dealerdatadest.circle && dealerdatasrc.ssa === dealerdatadest.ssa ) {
      fetchSendOtp();
    } else {
      setDealerHierarchy("Circle or Ssa or Category  mismatch");
      setShowPopup1(true);
    }
  }
  else {
    setDealerHierarchy("Source cannot be a franchise & Destination cannot be a retailer");
    setShowPopup1(true);
  }

}
else {
  setDealerHierarchy("Source Mssidn and Destination Mssidn cannot be same");
  setShowPopup1(true);
}

  }



  const Hierarchy = async (event) => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    };
    if (dealerdatasrc.dealer_type !== "FRANCHISE" && dealerdatadest.dealer_type !== "RETAILER")
      if (dealerdatasrc.circle === dealerdatadest.circle && dealerdatasrc.ssa === dealerdatadest.ssa ) {
     
        try {
          const response = await fetch(`${DealerUrl}/ctopup-dealer-api/changeDealerHierarchy?srcMsisdn=${mssidn}&parentMsisdn=${mssidnDest}&guiUsername=${username}&type=${type}`, OPTIONS);
          var data = await response.json();
          setDealerdatasrc(data.status);
          setDealerHierarchy(data.message);

          if (data.status === 200) {
            setShowPopup1(data.message);
          } else if (data.status === 404) {
            setShowPopup1(data.message);
          }

        } catch (error) {
          console.error('Error fetching data:', error);
        }
      }
  }



  useEffect(() => {
    handlemsd();
  }, [mssidn])
  useEffect(() => {
    handlemsd1();
  }, [mssidnDest])

  return (
    <>

<div className='heading-h3 mt-3 '>
          <h5 style={{ color: "black" }}>Change Dealer Hierarchy</h5>
        </div>
      <form onSubmit={handleFormSubmit} className='card  me-3 mb-3'>
      <h5 className='mb-0 mt-2' style={{ color: 'black' , textAlign: 'center' }}>Source Details</h5>
        <div className='card m-3 mt-2 mb-2' style={{ backgroundColor:'lightgray' }} >
        
          <div className='row m-1 mt-3'>
            <label className='form-label col-4'>Source MSISDN
              <input className='form-input'
                type="tel"
                name="mssidn"
                value={mssidn}
           
                required
                disabled = {showPopup || showPopup1 || showPopupNotif}
                minLength={10}
                maxLength={10}
                placeholder="Enter Source MSISDN"
                onChange={handlemssidnchange}
              >
              </input>
            </label>
            <label className='form-label col-4'>Circle Name
              <input className='form-input'
                type="text"
                name="circle"
                required
                readOnly
               value={dealerdatasrc.circle || ''} 
                onChange={handlecirclechange}
                placeholder="Enter Circle">
              </input>
            </label>
            <label className='form-label col-4'>SSA
              <input className='form-input'
                type="text"
                name="ssa"
                required
                readOnly
                value={dealerdatasrc.ssa || ''}
                placeholder="Enter SSA"
                onChange={handlessachange}              >
              </input>
            </label>
          </div>

          <div className='row m-1'>
            <label className='form-label col-4 '>Category
              <input className='form-input'
                type="text"
                placeholder="Enter Category"
                name="category"
                required
                readOnly
                value={dealerdatasrc.category || ''}
                onChange={handlecategorychange}
              /></label>
              <label className='form-label col-4 '>Choose Type
                  <select className='form-select' name="type" value={type}
                  onChange={(e) => setType(e.target.value)}
                            disabled = {showPopup || showPopup1 || showPopupNotif}
                  required
                  >
                     <option value="">Select Type</option>
                    <option value="1">Without Chain</option>
                      <option value="2">With Chain</option>
                      
                  </select>
                  </label>
          </div>
        </div>
        <h5 className='mb-0 mt-1 ' style={{color: 'black' , textAlign: 'center' }}>Destination Details</h5>
        <div className='card m-3 mt-2' style={{backgroundColor:'lightgray'  }} >
       
          <div className='row m-1 mt-3'>
            <label className='form-label col-4 '
            >Destination MSISDN
              <input className='form-input '
                type="tel"
                placeholder="Enter Destination MSISDN"
                name="mssidnDest"
                value={mssidnDest}
                required
                disabled = {showPopup || showPopup1 || showPopupNotif}
                onChange={handlemssidnDestchange}
                minLength={10}
                maxLength={10}
              />
            </label>
            <label className='form-label col-4'>Circle Name
              <input className='form-input '
                type="text"
                placeholder="Enter Circle"
                name="circleDest"
                required
                readOnly
                value={dealerdatadest.circle || ''}
                onChange={handlecircleDestchange}
              />
            </label>
            <label className='form-label col-4 '>SSA
              <input className='form-input'
                type="text"
                name="ssaDest"
                required
                readOnly
                placeholder="Enter Ssa"
                value={dealerdatadest.ssa || ''}
                onChange={handlessaDestchange}
              >
              </input>
            </label>

          </div>
          <div className='row m-1'>
            <label className='form-label col-4'>Category
              <input className='form-input '
                type="text"
                required
                readOnly
                name="categoryDest"
                placeholder="Enter Category"
                value={dealerdatadest.category || ''}
                onChange={handlecategoryDestchange}
              /></label>

            <button type="submit"
              className='prcbtn m-3'
              disabled = {showPopup || showPopup1 || showPopupNotif}
            >Proceed</button>
            <button type="button"
              className='prcbtn m-3'
              disabled = {showPopup || showPopup1 || showPopupNotif}
               onClick={handleCancelChange} 
                 >Cancel</button>
          </div>
        </div>
      </form>

      {showPopup && (
        <div className="popup mt-5" >
          <div className="popup-content p-2  "  >
            <label
              className='form-label d-flex align-items-center ms-3'>Enter Otp Received for the {maskedNumber}</label>
            <input className='form-input  w-100 '
              type="tel" placeholder="Enter Otp Number"
              required
              name="otp"
              maxLength={8}
              onChange={handleOtpChange}
              value={otp}
            />
            <span style={{ color: "#FE7235", textAlign: 'center' }}>{message}</span>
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
        <div className="popup mt-5">
          <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #FE7235' }}>
            <p>{DealerHierarchy}</p>
            <button
              className='border-0 rounded text-white m-3 '
              onClick={handleOkPopup}>OK</button>
          </div>
        </div>
      )}
        {showPopupNotif && (
        <div className="popup ">
          <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #FE7235' }}>
            <p>{notif}</p>
            <button
              className='border-0 rounded text-white m-3 '
              onClick={handleOkNotifPopup}>OK</button>
          </div>
        </div>
      )}
    </>
  )
}
export default DealerHierarchyChange