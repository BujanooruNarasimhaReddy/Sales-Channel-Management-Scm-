import React, { useState, useEffect } from 'react';
// import Baseurl, { baseurlotp, stockUrl, WalletUrl } from '../Baseurl';
import { getbaseurlotp , getStockUrl } from "../../ConfigLoader"
import { fas } from '@fortawesome/free-solid-svg-icons';

const Walletadjustment = () => {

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

  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const username = localStorage.getItem('username');
  const username1 = username.replace(/"/g, '');
const [operation , setOperation] = useState("");
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [walletAdjustment, setWalletAdjustment] = useState('');
    const [walletType, setwalletType] = useState('');

  const [adjustmenType, setadjustmenType] = useState('');
  const [amount, setamount] = useState('');
    const [prevamount, setprevamount] = useState('');
      const [afteramount, setafteramount] = useState(''); 
const [message,setmessage] = useState('');
  const [showPopup1, setShowPopup1] = useState(false);
    const [showPopup2, setShowPopup2] = useState(false);
  const [errors, setErrors] = useState('');
  const [selectedAdjust, setSelectedAdjust] = useState("")
  const [selectedwallet, setSelectedWallet] = useState("")
  const [otpmessage, setOtpMessage] = useState('');
  const [otpsucessmessage, setOtpsucessMessage] = useState('');
  const mobileNumber =usermsdin.replace(/"/g, '');
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");


  const [showPopup, setShowPopup] = useState(false);
  const [inputs, setInputs] = useState({
    dlr_msisdn: '',
    adjustment_type: '',
    adjustment_amount: '',
    wallet_type: '',
    remarks: '',
  });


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
    setOtp("");
    setOtppop("");
    setmessage("");
    setOtpMessage(false);
  }
  const handleCancelPopup = () => {
    setmessage(''); 
    setOtp('');
    setShowPopup(false);

  //     dlr_msisdn: '',
  //     adjustment_type: '',
  //     adjustment_amount: '',
  //     wallet_type: '',
  
  //     remarks: '',
  //   });
  // window.location.href("/Walletadjustment")
  }
const handlereloadhange = () => {
  setInputs({
    dlr_msisdn: '',
    adjustment_type: '',
    adjustment_amount: '',
    wallet_type: '',

    remarks: '',
  });
  
}

  const handleChange = (event) => {
    const { name, value, type } = event.target;
    var processedValue = value;
    if (type === 'tel') {
      processedValue = value.replace(/\D/g, '');
      processedValue = processedValue.slice(0, 15);
    }
    else{
          processedValue = processedValue.slice(0, 200);
    }
    setInputs({
      ...inputs,
      [name]: processedValue.trimStart(),
    });

    // Clear errors for the corresponding input
    setErrors({ ...errors, [name]: processedValue.trimStart() ? '' : `${name} is required` });
  };
  const handleChange1 = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;
  
 if (type === 'tel') {
  // Allow digits and one decimal point
  processedValue = processedValue.replace(/[^0-9.]/g, '');

  // Prevent more than one decimal point
  const parts = processedValue.split('.');
  if (parts.length > 2) {
    // Remove extra dots
    processedValue = parts[0] + '.' + parts.slice(1).join('');
  }

  // Limit total length to 6 characters
  if (processedValue.length > 6) {
    processedValue = processedValue.slice(0, 6);
  }
}

  
    setInputs({
      ...inputs,
      [name]: processedValue.trimStart(),
    });
  
    setErrors({
      ...errors,
      [name]: processedValue.trimStart() ? '' : `${name} is required`
    });
  };
  
const [Adjusttype , setAdjustType] = useState("");
  const handleAdjustChange = (event) => {
    let selectedAdjust = event.target.value;
    setSelectedAdjust(selectedAdjust);
    // Set credit / debit type
  if (selectedAdjust === "1") {
    setAdjustType("credit");
  } else if (selectedAdjust === "2") {
    setAdjustType("debit");
  } else {
    setAdjustType("");
  }
    console.log(selectedAdjust)
    setInputs((inputs) => ({
      ...inputs,
      adjustment_type: selectedAdjust
    }));
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: value.trimStart() ? "" : `${name} is required` });
  }

  const [wallettype , setwallettype] = useState("");
  const handlewalletChange = (event) => {
    let selectedwallet = event.target.value;
    setSelectedWallet(selectedwallet);
    if (selectedwallet === "1"){
setwallettype("channelpay");
    }
    else if(selectedwallet === "2"){
setwallettype("cbp");
    }
    console.log(selectedwallet)
    setInputs((inputs) => ({
      ...inputs,
      wallet_type: selectedwallet
    }));
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: value.trimStart() ? "" : `${name} is required` });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimerActive(true);
    setSeconds(60);
    setOtp("");
    setOtppop("");
    setmessage("");
    setOtpMessage(false);
    console.log("pavan")
    const isEmpty = Object.values(inputs).some((value) => value.trimStart() === "");
    if (isEmpty) {
      const newErrors = {};
      for (const key in inputs) {
        if (inputs[key].trimStart() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
        }
      }
      setErrors(newErrors);
    }
    if (
      inputs.dlr_msisdn !== '' &&
      inputs.adjustment_type !== '' &&
      inputs.adjustment_amount !== '' &&
      inputs.wallet_type !== '' &&
      inputs.remarks !== ''
    ) {
      console.log("radha")
      fetchSendOtp();
      setShowPopup(true);
    }

  };

  //   Send Otp api // 

  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
   body: JSON.stringify({
  msisdn: cleanedPhoneNumber,
  operation: "10093",
  authorise: `Wallet adjustment ${wallettype}  ${Adjusttype}`,
  amount:inputs.adjustment_amount
})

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
      console.error("Error Fetching wallet Adjustment:", error);
    }
  };

 //Otp _validation 

  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    };
    try {
       const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10093&msisdn=${cleanedPhoneNumber}`, OPTIONS);
      const data = await response.json();
      console.log(data);
      setOtpMessage(data.message)
      if (data.status == 200) {
        
        handleApplyChange();
        setShowPopup(false);
        setOtp('');
        setOtppop(true);
        setOtpMessage(false);
        // setShowPopup1(true);
      }
      else {
        setShowPopup1(false)
        setOtp('');
        setOtppop(true);
        setOtpMessage(data.message)
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };

  // Otp Message

  //   const SmsSubmit = async () => {
  //   const OPTIONS = {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     //  body: JSON.stringify({ msisdn:inputs.dlr_msisdn, operation: '10014'}) 
  //   };
  //   try {
  //     const response = await fetch(`${Baseurl}/masterdata-db-api/sendSms`, OPTIONS);
  //     const data = await response.json();
  //     console.log(data);
  //     setOtpsucessMessage(data.message)
     
  //   } catch (error) {
  //     console.error("Error fetching circles:", error);
  //   }
  // };

  const handleClosePopup = (e) => {
    e.preventDefault();
    if(otp !== '') {
      fetchValidateOtp();
      setmessage('');   
    }
  else {
    setmessage('otp is required');
    setOtpMessage("");
  }
  };
    const [WalletAdjustrespo, setWalletAdjustrespo] = useState("");
  
  const handleOkPopup = () => {
    window.location.href = "/walletadjustment"
  };
  

  // Wallet adjustment api  // 

const handleApplyChange = async () => {
  console.log(inputs);
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...inputs, gui_user: username1 })
  };

  try {
    const response = await fetch(`${stockUrl}/stock-api/walletAdjustment`, OPTIONS);
    const data = await response.json();
    console.log(data.status);

    setWalletAdjustment(data.message);
    setWalletAdjustrespo(data.status);

    if (data.data) {
      setadjustmenType(data.data.adjustmenType);
      setwalletType(data.data.walletType);
      setamount(data.data.amount);
      setprevamount(data.data.balanceBefore);
      setafteramount(data.data.balanceAfter);
    }


    if (data.status === 200) {
      setShowPopup1(true);
      setShowPopup2(false);
    } else {
      setShowPopup1(false);
      setShowPopup2(true);

      if (data.status === 400) {
        console.log("400");
       
      }
    }
  } catch (error) {
    console.error("Error during wallet adjustment:", error);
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
  return (
    <>
    <div className='heading-wallet mt-3'>
    <h4>Wallet Adjustment</h4>
  </div>
    <div className='card  me-3' style={{ background: 'lightgray' }}>
    
      <form onSubmit={handleSubmit}>
        <div  className='row m-2'>
          <label className='form-label col-4 '>
            Agent Ctopup Number <span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input '
              type="tel"
              disabled={showPopup || showPopup1}
              name='dlr_msisdn'
              onChange={handleChange}
              value={inputs.dlr_msisdn}
              placeholder="Enter Agent Ctopup Number"
              minLength={10}
              maxLength={10}
            />
            {errors.dlr_msisdn ? <p style={{ color: "#fc692a" }}>
              {"Dealer Mssidn is required"}</p> : ''}
          </label>
            <label className='form-label col-4 '>Wallet Type <span style={{ color: '#fc692a' }}>*</span>
            <select className='form-select' name='wallet_type'
              value={inputs.wallet_type} onChange={handlewalletChange}
              disabled={showPopup || showPopup1}>
              <option value="">--Select--</option>
              <option value="1">Channel Pay</option>
              <option value="2">CBP</option>
            </select>
            {errors.wallet_type ? <p style={{ color: "#fc692a" }}>
            {"Wallet Type is required"}</p> : ''}
          </label>
          <label className='form-label col-4 '>
            Adjustment Type<span style={{ color: '#fc692a' }}>*</span>
            <select className='form-select' name='adjustment_type'
              onChange={handleAdjustChange} value={inputs.adjustment_type}
              disabled={showPopup || showPopup1} >
              <option value="">--Select--</option>
              <option value="1">Credit</option>
              <option value="2">Debit</option>
            </select>
            {errors.adjustment_type ? <p style={{ color: "#fc692a" }}>
            {"Adjustment Type is required"}</p> : ''}
          </label>
            <label className='form-label col-4 ' >
            Adjustment Amount <span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input  '
              onChange={handleChange1}
              name='adjustment_amount'
              disabled={showPopup || showPopup1}
              value={inputs.adjustment_amount}
              type="tel"
              // maxLength={4}
              placeholder="Enter the Adjustment Amount"
            
            />
            {errors.adjustment_amount ? <p style={{ color: "#fc692a" }}>
              {"Adjustment Amount is required"}</p> : ''}
          </label>
          <label className='form-label col-4 '>Remarks <span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input '
              type="text"
              name='remarks'
              disabled={showPopup || showPopup1}
              onChange={handleChange}
              value={inputs.remarks}
              placeholder="Enter Remarks"
            />
            {errors.remarks ? <p style={{ color: "#fc692a" }}>{errors.remarks}</p> : ''}
          </label>
        
        
        </div>
        <div className='row m-2'>
          <div className='col'>
            <button className='border-0 rounded px-3 py-1 text-white m-2 ' type='submit'  disabled={showPopup || showPopup1}  >Process</button>
            <button className='border-0 rounded px-3 py-1 text-white m-2 ' type='button'
              disabled={showPopup || showPopup1}
            onClick={handlereloadhange}>Cancel</button>
          </div>
        </div>
      </form>
      {showPopup && (
        <div className="popup ">
          <div className="popup-content p-2">
            <label
              className='form-label d-flex align-items-center ms-3'>Enter Otp Received for the {maskedNumber}</label>
            <input className='form-input  w-100 '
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
      {showPopup1 && (
        <div className="popup ">
          <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
            <p> {walletType}  Wallet Number {inputs.dlr_msisdn} has been successfully {adjustmenType} with ₹{amount}
               <br/>Previous Balance: {prevamount}, After Balance: {afteramount}</p>
            <button
              className='border-0 rounded text-white m-3 '
              onClick={handleOkPopup}>OK</button>
          </div>
        </div>
      )}
      {showPopup2 && (
        <div className="popup ">
          <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
            <p> {walletAdjustment}</p>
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

export default Walletadjustment;
 