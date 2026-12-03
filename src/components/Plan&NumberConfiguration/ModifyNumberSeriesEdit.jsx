import React from 'react'
import { useState , useEffect } from 'react';
// import Baseurl, { baseurlotp, localotp, Userurl } from '../Baseurl';
   import {getUserurl , getbaseurlotp , getPlansurl } from "../../ConfigLoader";
import { useNavigate , useLocation } from 'react-router-dom';
// import { useNavigate } from 'react-router-dom';
const ModifyNumberseriesEdit =() => {

  const [Plansurl , setPlansurl] = useState("");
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
          useEffect(() => {
            const fetchPlansUrl = async () => {
              try {
                const url = await getPlansurl();
                setPlansurl(url);
              } catch (error) {
                console.error("Error fetching base URL:", error);
              }
            }; 
            fetchPlansUrl();
          }, []);
  

    const location = useLocation();
    const { apiData } = location.state;
    const mod = apiData.data
    const history = useNavigate();
  const hrmsid = localStorage.getItem('hrmsid');
  const hrmsId = hrmsid.replace(/"/g, '');
  const username = localStorage.getItem('username');
  const username1 = username.replace(/"/g, '');
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const [circles, setCircles] = useState([]);
  const [circleId, setCircleId] = useState([]);
  const [message,setmessage] = useState('');
  const [otp, setOtp] = useState('');
  const [AddMnp , setAddMnp] = useState("");
    const [Operation , setOperation] = useState("");
  const [otppop, setOtppop] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [otpmessage, setOtpMessage] = useState('');
  const mobileNumber =usermsdin.replace(/"/g, '');
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
  const [modData, setValue] = useState(mod);
  const [errors, setErrors] = useState('');
 
  const [selectedCircle, setSelectedCircle] = useState([]);
//   const [inputs, setInputs] = useState({
//     msisdn:"",
//     recipient_no:'',
//     circle_id:'',
//     username: username1,
//   });
 
  
  const [showPopup, setShowPopup] = useState(false);

  const zoneid = localStorage.getItem("zoneid");
  let zone_id = "";

  if (zoneid) {
    zone_id = zoneid.replace(/"/g, "");
  }
    const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');
  console.log("pavan"+RoleId);
  useEffect(() => {
    // Defensive: Only fetch if required values are present
    if (RoleId && zone_id && hrmsid) {
      if (RoleId === "1"   ) {
         fetchCircless();
       
      } else {
        fetchCircles();
      }
    } else {
      setCircles([]);
    }
  }, [RoleId, zone_id, hrmsid , baseurlotp]);

  const fetchCircless = async () => {
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${zone_id}`);
    const data1 = await response.json();
    if (response.ok && data1.data) {
      setCircles(data1.data);
    } else {
      setCircles([]);
    }
    setSelectedCircle("");
  } catch (error) {
    setCircles([]);
    console.error("Error fetching circles:", error);
  }
};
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
         setmessage('');
    setOtp('');
    fetchSendOtp();
    setOtppop('');
  }
  const handleCancelPopup = () => {
    setmessage('');
    setOtp('');
    setShowPopup(false);
    // window.location.reload();
  }
 
  // Circles api //
 
  const fetchCircles = async () => {
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsId}`);
    
      const datacir = await response.json();
      setCircles(datacir.data);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  const handleCircleChange = (event) => {
    const selectedCircleId = event.target.value;
 
    // Update circleId and selectedCircle states
    setSelectedCircle(selectedCircleId);
    const { name, value } = event.target;
    var processedValue = value;
    // Update inputs state
    setValue((prevInputs) => ({
        ...prevInputs,
        circleId:selectedCircleId,
    }));
    setErrors({ ...errors, [name]: processedValue.trimStart() ? '' : `${name} is required` });
};
 
 
const handleSubmit = (e) => {

  
  e.preventDefault();
  setOperation("ModfifynumberSeries")
    setTimerActive(true);
    setSeconds(60);
      setmessage('');
    setOtp('');
       setOtppop('');
  console.log("pavan");
  const isEmpty = Object.values(modData).some((value) => typeof value === 'string' && value.trimStart() === "");
  if (isEmpty) {
    const newErrors = {};
    for (const key in modData) {
      if (typeof modData[key] === 'string' && modData[key].trimStart() === "") {
        newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      }
    }
 
    setErrors(newErrors);
  }
     console.log("cmae");
     if (
  
        modData.numberSeries !== '' &&
        modData.inId !== '' &&
      modData.circleId !== ''
      
    ){
  
    console.log("radha");
    fetchSendOtp("ModfifynumberSeries");
    }
};
 
const handleChange = (event) => {
  const { name, value , type} = event.target;
  var processedValue = value;
  if (type === 'tel') {
    processedValue = value.replace(/\D/g, '');
    processedValue = processedValue.slice(0, 15);
  }
  if (name === 'inId') {
    processedValue = value.replace(/\D/g, '');
    processedValue = processedValue.slice(0, 5);
  }
  setValue({
    ...modData,
    [name]: processedValue,
  });
  setErrors({ ...errors, [name]: processedValue.trimStart() ? '' : `${name} is required` });
}
 
 
//   Send Otp api //
 
const fetchSendOtp = async (Operation) => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ msisdn: cleanedPhoneNumber, operation: '10069', topic: Operation })
  };
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
    const data = await response.json();
    console.log(data);
    if (data.status === 200) {
      setShowPopup(true);
      setTimerActive(true);
      setSeconds(60);
      setmessage('');
      setOtp('');
      setOtppop('');
    } else {
      setShowPopup1(true);
      setOtp('');
      setShowPopup(false);
    }
  } catch (error) {
    console.error("Error Fetching wallet Adjustment:", error);
  }
};
 
// VALIDATE OTP api //
 
const fetchValidateOtp = async () => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  };
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=numberSeries&msisdn=${cleanedPhoneNumber}`, OPTIONS);
    const data = await response.json();
    console.log(data);
    setOtpMessage(data.message)
    if (data.status == 200) {

      handleApplyChange1();
      setShowPopup(false);
      setOtp('');
      setOtppop(true);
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
const handleApplyChange1 = async () => {
  console.log(modData);
 const OPTIONS = {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    numberSeries: modData.numberSeries,
    inId: modData.inId,
    circleId: modData.circleId,
    username: modData.guiUser,
  numberSeriesId:modData.numberSeries
  })
};
  console.log(OPTIONS);
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/editnumberseries?username=${username1}`, OPTIONS);
    const data = await response.json();
    console.log(data);
    setAddMnp(data.message);
    console.log(data.message);
    if (data.status == 200) {
      setAddMnp(data.message);
      setShowPopup1(true);
    }
    else if (data.status == 400) {
      setAddMnp(data.message);
      setShowPopup1(true);
    } else if (data.status == 404) {
      setAddMnp(data.message);
      setShowPopup1(true);
    }
    else{
      setAddMnp(data.message);
    }
  } catch (error) {
    console.error("Error fetching MNP:", error);
  }
};
useEffect(() => {
    setValue(prevState => ({
      ...prevState,
      guiUser: username1
    }));
  }, [username1]);
  

 
 
const handleOkPopup = () => {
  // window.location.assign('/ModifyNumberseries');
  history('/ModifyNumberseries');
  setShowPopup1(false);
};
 
 
// Modify NumberSeries api  //
 
 
const handleClosePopup = (e) => {
  e.preventDefault();
  if(otp !== '') {
  
    fetchValidateOtp1();
    setmessage('');   
  }
else {
  setmessage('otp is required');
  setOtpMessage("");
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
 
const Deleteapi = (e) => {
  e.preventDefault();
  setOperation("DeleteNumberseries")
  console.log("pavan");
  const isEmpty = Object.values(modData).some((value) => typeof value === 'string' && value.trimStart() === "");
  if (isEmpty) {
    const newErrors = {};
    for (const key in modData) {
      if (typeof modData[key] === 'string' && modData[key].trimStart() === "") {
        newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      }
    }
 
    setErrors(newErrors);
  }
     console.log("cmae");
     if (
  
      modData.msisdn !== "" &&
    
      modData.circleId !== ''
      
    ){
  console.log("delete")
      fetchSendOtp("DeleteNumberseries");
          setTimerActive(true);
    setSeconds(60);
    }
};
const fetchSendOtp1 = async () => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  };
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/otpGenerate?msisdn=${cleanedPhoneNumber}&operation=DeleteNumberseries`, OPTIONS);
    const data = await response.json();
    console.log(data)
    if (data.status == 200) {
      setShowPopup(true);

      setmessage('');
    setOtp('');
       setOtppop('');
      setTimerActive(true);      
    }
    else {
      showPopup1(true);
      setOtp('');
    
    }
 
  } catch (error) {
    console.error("Error Fetching wallet Adjustment:", error);
  }
};
const fetchValidateOtp1 = async () => {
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
      console.log(Operation)
 if (Operation == "DeleteNumberseries" ){
     handleApplyChange();
 }
 if (Operation == "ModfifynumberSeries" ){
handleApplyChange1()
 }
   
     setShowPopup(false);
      setOtp('');
      setOtppop(true);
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
const handleApplyChange = async () => {
  console.log(modData);
  const OPTIONS = {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
   
  
  };
  console.log(OPTIONS);
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/purgenumberseries?username=${username1}&series=${modData.numberSeries}`, OPTIONS);
    const data = await response.json();
    console.log(data);
    setAddMnp(data.message);
    console.log("delete");
    console.log(data.message);
    if (data.status == 200) {
      setAddMnp(data.message);
      setShowPopup1(true);
    }
    else if (data.status == 400) {
      setAddMnp(data.message);
      setShowPopup1(true);
    } else if (data.status == 404) {
      setAddMnp(data.message);
      setShowPopup1(true);
    }
    else{
      setAddMnp(data.message);
    }
  } catch (error) {
    console.error("Error fetching MNP:", error);
  }
};
  
  return (
    <div className='container mt-3'>
       <div className="head   ">
        <h3>Modify Number series</h3>
            </div>
      <div className='card  me-3' style={{ background: 'lightgray' }}>
     
            <form onSubmit={handleSubmit}>
            <div className='row m-2'>
            <label className='form-label col-4' htmlFor="">
                Enter Number Series
                <input className='form-input' onChange={handleChange}
                 name='numberSeries'
                 pattern="[0-9]*"
                 minLength={5}
                 disabled
                 required
                 maxLength={5}
                 
                 value={modData.numberSeries}
                 type="text" placeholder='Enter Number Series' />
                {errors.numberSeries ? <p style={{ color: "#fc692a" }}>{errors.numberSeries}</p> : ''}
              </label>
              
              <label
                htmlFor="circleDropdown"
                className="col-4 form-label"
              >
            Circle Name<span style={{ color: '#fc692a' }}>*</span>
                <select
                  className="form-select"
                  id="circleDropdown"
                  onChange={handleCircleChange}
                  name="circleId"
                  required
                  disabled={showPopup || showPopup1}
                  value={modData.circleId}
                >
               
                                 <option value="">Select Circle</option>
                            {Array.isArray(circles) && circles.map((circle) => (
  <option key={circle.circleId} value={circle.circleId}>
    {circle.circleName}
  </option>
))}
                </select>
                {/* {errors.circleId ? <p style={{ color: "#fc692a" }}>
                  {errors.circleId}</p> : ''} */}
                              {errors.circleId ? <p style={{ color: "#fc692a" }}>{errors.circleId}</p> : ''}
              </label>
            </div>
         
   
   
         <div style={{display:'flex', justifyContent:'center'}}>
         <button
            // onClick={completeformSetup}
            style={{ backgroundColor: "#fc692a", }}
            className=" buton  btn text-white m-3 me-2"
            type="submit"
            
          >
            Submit
          </button>
          <button
            // onClick={completeformSetup}
            style={{ backgroundColor: "#fc692a", }}
            className=" buton  btn text-white m-3 me-2"
            type="button"
            onClick={Deleteapi}
          >
            Delete
          </button>
          <button
               className=" buton  btn text-white m-3 me-5"
                onClick={handleOkPopup}
                style={{ backgroundColor: "#fc692a", }}
                >
                 
                Cancel
              </button>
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
        {showPopup1 && (
        <div className="popup ">
          <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
            <p>{AddMnp}</p>
            <button
              className='border-0 rounded text-white m-3 '
              onClick={handleOkPopup}>OK</button>
          </div>
        </div>
      )}

    </div>
    </div>
  )
}
 
export default ModifyNumberseriesEdit;
