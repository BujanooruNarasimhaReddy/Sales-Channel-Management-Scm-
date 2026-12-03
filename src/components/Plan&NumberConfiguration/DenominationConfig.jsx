import React, { useState, useEffect, useCallback } from 'react';
import Baseurl, { baseurlotp, Plansurl, Userurl } from '../Baseurl';
  import {getUserurl , getbaseurlotp , getPlansurl } from "../../ConfigLoader";

const DenominationConfig = () => {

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
          }, [Userurl]);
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
          }, [baseurlotp]);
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
             }, [Plansurl]);
           
  

  const username = localStorage.getItem("username");
  const username1 = username.replace(/"/g, '');
  const hrmsid1 = localStorage.getItem("hrmsid");
  const hrmsid = hrmsid1.replace(/"/g, '');
  const [errors, setErrors] = useState({});
  const [circles, setCircles] = useState([]);
  const [message, setmessage] = useState("");
  const [Denomination, setDenomination] = useState('');
  // const [showPopup, setShowPopup] = useState(false);
  const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');
  console.log("pavan"+RoleId);
const [showcircle , setshowcircle] = useState(false);
   const [showcircle2 , setshowcircle2] = useState(false);
useEffect(() => {
  if (RoleId === "1" || RoleId === "6") {
    setshowcircle(true);
    setshowcircle2(false);
  } else if  (RoleId === "2" || RoleId === "3")   {
    setshowcircle(false);
    setshowcircle2(true);
  }
}, [RoleId]);
 

  const [showPopup1, setShowPopup1] = useState(false);
  const [showPopup2, setShowPopup2] = useState(false);
  const [varep, setVarep] = useState(false);
  const [shownotPopup, setShownotPopup] = useState(false);
  const[status,setStatus]  = useState("");
  const [otp, setOtp] = useState("");
  const [otppop, setOtppop] = useState(false);
  const [otpmessage, setOtpMessage] = useState("");
  const usermsdin = localStorage.getItem("mssdin");
  const cleanedPhoneNumber = usermsdin.replace(/"/g, "");
   const [showTable1, setShowTable1] = useState(false);
  const [showTable2, setShowTable2] = useState(false);
  const [showTable3, setShowTable3] = useState(false);
  const [inputs, setInputs] = useState({
    // rechargePlanCode: '',
    rechargePlanName: '',
    planType: '',
    price: '',
    createdBy: username1,
    validity: '',
    description: '',
    bundleName: '',
    bucketId: '',
    faceValue: '',
    netValue: '',
    cardGroup: '',
    varepDenom: '',
    circleId: '',
    vasDenom: '',
    varepGroup:'',
  });
 
 
  const mobileNumber = usermsdin.replace(/"/g, "");
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
 
 
  // Timer State ///
 
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60); // 3 minutes in seconds
 
  var timerId = "" ;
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
    setOtppop("");
    setTimerActive(true);
    setSeconds(60);
    fetchSendOtp();
    setOtp("");
    setmessage("");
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
  // const handleOkPopup = () => {
  //   window.location.reload();
  // }
  const handleClosePopup = (e) => {
    e.preventDefault();
    if (otp !== "") {
      fetchValidateOtp();
      setmessage("");
    }
       
    else {
      setmessage("otp is required");
      setOtpMessage("");
    }
  };
 
  const handleChangees = (e) => {
    const { name, value } = e.target;

    let processedValue = value; // Use 'let' instead of 'const'
    if (name === "price" ) 
      {
 processedValue = value
  .replace(/[^\d.]/g, "")      // remove non-digits/non-decimals
  .replace(/(\..*)\./g, "$1")  // allow only one decimal point
  .replace(/^(\d*\.\d{0,2}).*$/, "$1");
      processedValue = processedValue.slice(0, 6); // Limit to 5 characters
    }
    if (name === "validity" ) {
      processedValue = value.replace(/\D/g, ""); // Remove non-numeric characters
      processedValue = processedValue.slice(0, 4); // Limit to 5 characters
    }
  if (name === "faceValue" || name === "netValue") {
  // Allow only numbers and a single decimal point
  if (value === "" || /^\d*\.?\d*$/.test(value)) {
    const [integerPart = "", decimalPart = ""] = value.split('.');

    // Check integer part length
    if (integerPart.length <= 5) {
      // Check decimal part length
      if (decimalPart.length <= 4) {
        processedValue = value;
      } else {
        // Truncate decimal part to 4 digits
        processedValue = `${integerPart}.${decimalPart.slice(0, 4)}`;
      }
    } else {
      processedValue = inputs[name];
    }
  } else {
    processedValue = inputs[name];
  }
}


    setInputs({
      ...inputs,
      [name]: processedValue
    });
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name.charAt(0).toUpperCase() + name.slice(1)} is required`,
    });
  };
  const handleCancelPopup = () => {
    setOtp("");

    setmessage("");
    setShowPopup2(false);
    window.location.reload();
  };
 
 
// 1st step Send OTP //
 
const fetchSendOtp = async () => {
  setOtp("");
  const OPTIONS = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Denominationconfiguration"}) 
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
    const data = await response.json();
    console.log(data);
    setOtpMessage(data.message);
    if (data.status == 200) {
      setShowPopup2(true);
      setTimerActive(true);

  
    }   else {
      setOtp("");
      setShowPopup2(false);
 
    }
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
};
 
// 2nd step Validate OTP //
  const [prepaidfrc, setPrepaidfrc] = useState("");
const fetchValidateOtp = async () => {
  const OPTIONS = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  };
  try {
 const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=
        ${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
 
    const data = await response.json();
    console.log(data);
    setOtpMessage(data.message);
console.log("pppappapap")
    if (data.status == 200) {

   if (RoleId == "6" && inputs.circleId === "0" ){
        handleSubmitall();
         setShowPopup2(false);
        setOtp("");
        setOtpMessage("");
      }
      else{
 if (inputs.circleId === "0" || inputs.circleId === 0) {
        await handleSubmitzone();
        setShowPopup2(false);
        setOtp("");
        setOtpMessage("");
      } else {
        await handleotp();
        setShowPopup2(false);
        setOtp("");
        setOtpMessage("");
      }
      }
   
 
    }     else {
      setOtp("");
      setOtppop(true);
      setOtpMessage(data.message);
    }
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
};
   const handleSubmitall = async () => {
       const requestOptions = {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(inputs),
       };
       try {
         // Remove space after baseurlotp
         const res = await fetch(`${Plansurl}/ctopup-product-api/saveMultipleDenominations?zoneId=0`, requestOptions);
         const response = await res.json();
         console.log(response + "1334567");
         setDenomination(response.message);
         if (res.status === 200) {
           setShowPopup1(true);
         } else {
           setShowPopup1(true);
         }
       } catch (error) {
         console.error("Error creating Prepaid FRC:", error);
       }
     }
        const handleSubmitzone = async () => {
       const requestOptions = {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(inputs),
       };
       try {
         // Remove space after baseurlotp
         const res = await fetch(`${Plansurl}/ctopup-product-api/saveMultipleDenominations?zoneId=${zoneId}`, requestOptions);
         const response = await res.json();
         console.log(response + "1334567");
         setDenomination(response.message);
         if (res.status === 200) {
           setShowPopup1(true);
         } else {
           setShowPopup1(true);
         }
       } catch (error) {
         console.error("Error creating Prepaid FRC:", error);
       }
     }
  const handleCancelChange = () => {

    setInputs({
      rechargePlanCode: '',
      rechargePlanName: '',
      planType: '',
      price: '',
      createdBy: username1,
      validity: '',
      description: '',
      bundleName: '',
      bucketId: '',
      faceValue: '',
      netValue: '',
      cardGroup: '',
      varepDenom: '',
      circleId: '',
      vasDenom: '',
      varepGroup:'',
    });
    window.location.reload("");
  }
 
  

  const [processedValue, setProcessedValue] = useState(""); // Define processedValue in component state
  const [processValue, setProcesseValue] = useState(""); 
  const handleChange1 = (event) => {
    const { name, value, type } = event.target;
  let processed = value
    if (type === "tel") {
      let processedValue = value.replace(/[^\d.]/g, '').replace(/^(\d*\.\d{0,2})\..*$/, '$1');
      processed = processedValue.slice(0, 15);
  
      console.log(name);
      console.log(processedValue);
  
      const parsedPlanType = parseInt(value); // Assuming you meant parseInt(value) instead of parseInt(name)
  
      setProcessedValue(processed.trimStart());
      setInputs(prevInputs => ({
        ...prevInputs,
        planType
: parsedPlanType,
      }));
    }
 
  if(name === "planType"){
    setProcesseValue(value);
  }
    setInputs({
      ...inputs,
      [name]: value.trimStart(),
    });
  
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name.charAt(0).toUpperCase() + name.slice(1)} is required`,
    });
  };
  
//  console.log(processValue);

// This will log the initial value of processedValue
  
  // You can also access processedValue elsewhere in your code, but make sure to do it after handleChange1 has been called.
  
 
  // Assuming apiResponse is fetched and stored in a variable
 
  
 
// Circles API //
 
const fetchCircles = async () => {
  const OPTIONS = {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  };
  try {
    const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsid}`, OPTIONS);
    const data = await response.json();
    if (response.ok && data.data) {
      setCircles(data.data);
    } else {
      setCircles([]);
    }
  } catch (error) {
    setCircles([]);
    console.error('Error fetching circles:', error);
  }
};
 const zoneid = localStorage.getItem("zoneid");
  let zoneId = "";

  if (zoneid) {
    zoneId = zoneid.replace(/"/g, "");
  }
const fetchCircless = useCallback(async () => {
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${zoneid}`);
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
}, [baseurlotp, zoneId]);

useEffect(() => {
  // Defensive: Only fetch if required values are present
  if (RoleId && zoneId && hrmsid) {
    if (RoleId === "1") {
       fetchCircless();
     
    } else {
      fetchCircles();
    }
  } else {
    setCircles([]);
  }
}, [RoleId, zoneId, hrmsid , baseurlotp , Userurl]);
 
 
 
  const handleVasDenom = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;
 
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 15);
    }
    setInputs({
      ...inputs,
      [name]: processedValue.trimStart(),
    });
 
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
  };
 
  const handleVarepDenom = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;
  
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 15);
    }
  
    // Check if processedValue is equal to '1' or '0'
    if (processedValue === '1') {
      setVarep(true);
    } else if (processedValue === '0') {
      setVarep(false);
    }
  
    setInputs({
      ...inputs,
      [name]: processedValue.trimStart(),
    });
  
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
  };
  const [selectedCircle, setSelectedCircle] = useState("");
 const handleCircleChange = (event) => {
    let selectedCircleId = event.target.value;
    setSelectedCircle(selectedCircleId);
 
    setInputs((inputs) => ({
      ...inputs,
      circleId: selectedCircleId
    }));
 
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: value.trim() ? "" : `${name} is required` });
  };
 
// DENOMINATION API //
const handleOkPopup1 = (event) => {
 
 
}
const handleSubmitChange = async (event) => {
  setOtppop(false);
  setTimerActive(true);
  setSeconds(60);
  setmessage("");
  setOtpMessage(false);

  
  event.preventDefault();
 
  const isEmpty = Object.values(inputs).some((value) => value === "");
  if (isEmpty) {
    const newErrors = {};
    for (const key in inputs) {
      const value = inputs[key];
      if (typeof value === 'string' && value.trimStart() === "") {
        newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      }
    }
    setErrors(newErrors);
  }
  
  if (inputs.varepDenom == 0) {
    // Check if necessary input fields are not empty
    if (inputs.rechargePlanName !== '' && inputs.planType
 !== '' && inputs.price !== '' && inputs.description !== '' && inputs.faceValue !== '' &&
      inputs.netValue !== '' && inputs.cardGroup !== '' && inputs.varepDenom !== '' &&
      inputs.circleId!== '' && inputs.vasDenom!== '') {
   fetchSendOtp();
     
   
    }
  }
  
else{
  setOtppop(false);
  setTimerActive(true);
  setSeconds(60);
  setmessage("");
  setOtpMessage(false);
  
  if ( inputs.rechargePlanName !== ''  &&  inputs.planType!== ''
   && inputs.price !== ''  && inputs.description !== '' &&
   inputs.bundleName !== '' && inputs.bucketId !== '' && inputs.faceValue !== '' && inputs.netValue !== ''
  && inputs.cardGroup !== '' && inputs.varepDenom !== '' && inputs.varepGroup !== '' &&
  inputs.circleId!== '' && inputs.vasDenom!== '') {

      fetchSendOtp();
    
  
  }
}
}
const handleOkPopup = (event) => {
 

  window.location.reload();
setShowPopup1(false);

// setInputs({

//   rechargePlanName: '',
//   planType: '',
//   price: '',
//   createdBy: username1,
//   validity: '',
//   description: '',
//   bundleName: '',
//   bucketId: '',
//   faceValue: '',
//   netValue: '',
//   cardGroup: '',
//   varepDenom: '',
//   circleId: '',
//   vasDenom: '',
//   varepGroup:''
// });

 

};
 
const handleotp = async () => {
 
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inputs),
  };
 
 
 
  console.log(JSON.stringify(inputs));
  try {
    const response = await fetch(`${Plansurl}/ctopup-product-api/saveDenomination`, OPTIONS);
    const data = await response.json();
    console.log(JSON.stringify(data));
    setStatus(data.status);
    if (data.status === 200 )  {
      setDenomination(data.message);
      setShowPopup1(true);
 
      setInputs('');
    }
 
    else {
      setDenomination(data.message);
      setShowPopup1(true);
  
 
    }
  } catch (error) {
    console.error('Error saving plan:', error);
  }
}
 
 
 
 
 
 
  return (
    <>
  <div className="head mt-3">
        <h3>Add Denomination Configuration</h3>
      </div>
    <div className='card  me-3 mb-3' style={{backgroundColor: 'lightgray' }}>
      
      <form onSubmit={handleSubmitChange}>
        <div className='row m-2'>
          {/* <label className='form-label col-4'>
 
            Recharge Plan Code     <span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input'
              type="text"
              placeholder='Enter Recharge Plan Code'
              name="rechargePlanCode"
              disabled = {showPopup2 || shownotPopup || showPopup1 }
              value={inputs.rechargePlanCode}
              onChange={handleChange1}
            />
        {errors.rechargePlanCode ? <p style={{ color: "#fc692a" }}>
        {"Recharge PlanCode is required"}</p> : ''}
          </label> */}
          <label className='form-label col-4'>
            Recharge Plan Name    <span style={{ color: '#fc692a' }}>*</span>
 
            <input
              className='form-input'
              type="text"
              placeholder='Enter Recharge Plan Name'
              name="rechargePlanName"
              disabled = {showPopup2 || shownotPopup || showPopup1 }
              value={inputs.rechargePlanName}
              onChange={handleChange1}
            />
                 {errors.rechargePlanName ? <p style={{ color: "#fc692a" }}>
                 {"Recharge PlanName is required"} </p> : ''}
          </label>
 
          <label className='form-label col-4 '>Plan Type <span style={{ color: '#fc692a' }}>*</span>
              <select
                className='form-select mt-1'
                name="planType"
                disabled = {showPopup2 || shownotPopup || showPopup1 }
                value={inputs.planType}
                onChange={handleChange1}
              >
                <option value="">--Select--</option>
                <option value="1"> TOPUP</option>
                <option value="2"> RECHARGE</option>
                {/* <option value="3">CHILLER TOPUP</option> */}
              </select>
              {errors.planType? <p style={{ color: "#fc692a" }}>
                        {"Plan Type is required"}
          </p> : ''}
            </label>
            <label className='form-label col-4'>
  Amount
  <span style={{ color: '#fc692a' }}>*</span>
  <input
    className='form-input'
    type="tel" // Changed type to text to allow for decimal point
    placeholder='Enter Amount'
    name="price"
    maxLength={6}
    disabled = {showPopup2 || shownotPopup || showPopup1 }
    value={inputs.price}
    onChange={handleChangees}
    // pattern="[0-9]*"
    pattern="[0-9]+(\.[0-9]+)?" // Added pattern attribute to allow decimal values
  />
     {errors.price ? <p style={{ color: "#fc692a" }}>
               {"Amount is required"}
          </p> : ''}
</label>
        </div>
        <div className='row m-2'>

          <label className='form-label col-4'>
            Validity    <span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input'
              type="tel"
              placeholder='Enter Validity'
              name="validity"
              disabled = {showPopup2 || shownotPopup || showPopup1 }
              // minLength={3}
              maxLength={4}
              value={inputs.validity}
              onChange={handleChangees}
              pattern="[0-9]*"
            />
    
    {errors.validity ? <p style={{ color: "#fc692a" }}>
          {errors.validity}</p> : ''}
          </label>
          <label className='form-label col-4'>
            Description    <span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input'
              type="text"
              placeholder='Enter Description'
              disabled = {showPopup2 || shownotPopup || showPopup1 }
              name="description"
           
              value={inputs.description}
              onChange={handleChange1}
            />
          {errors.description ? <p style={{ color: "#fc692a" }}>
          {errors.description}</p> : ''}
          </label>
          <label className='form-label col-4'>
            Face Value    <span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input'
              type="tel"
              placeholder='Enter Face Value'
              name="faceValue"
              disabled = {showPopup2 || shownotPopup || showPopup1 }
              // maxLength={6}
              value={inputs.faceValue}
              onChange={handleChangees}
            />
               {errors.faceValue ? <p style={{ color: "#fc692a" }}>
               {"Face Value is required"}
          </p> : ''}
          </label>
        </div>
        <div className='row m-2'>
     
          <label className='form-label col-4'>
            Net Value    <span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input'
              type="tel"
              placeholder='Enter Net Value'
              name="netValue"
              disabled = {showPopup2 || shownotPopup || showPopup1 }
              // maxLength={6}
              value={inputs.netValue}
              onChange={handleChangees}
            />
                        {errors.netValue ? <p style={{ color: "#fc692a" }}>
                        {"Net Value is required"}
          </p> : ''}
 
          </label>
          <label className='form-label col-4'>
            Card Group    <span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input'
              type="text"
              placeholder='Enter Card Group'
              name="cardGroup"
              disabled = {showPopup2 || shownotPopup || showPopup1 }
              // maxLength={6}
              value={inputs.cardGroup}
              onChange={handleChange1}
            />
                          {errors.cardGroup ? <p style={{ color: "#fc692a" }}>
                          {"Card Group is required"}
          </p> : ''}
          </label>
          {showcircle &&(  <label
            htmlFor="circleDropdown"
            className="col-sm col-md col-lg col-xl col-xxl form-label"
          >
            Circle Name<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="circleDropdown"
              onChange={handleCircleChange}
              disabled={showPopup2}
              name="circleId"
              value={inputs.circleId}
            >
              <option value="">Select Circle </option> 
              <option value="0">All Circle </option> 
            {Array.isArray(circles) && circles.map((circle) => (
  <option key={circle.circleId} value={circle.circleId}>
    {circle.circleName}
  </option>
))}
      
            </select>
            {errors.circleId ? <p style={{ color: "#fc692a" }}>
            {"CircleId is required"}
              </p> : ''}
          </label>)}

             
               {showcircle2 &&(  <label
            htmlFor="circleDropdown"
            className="col-sm col-md col-lg col-xl col-xxl form-label"
          >
            Circle Name<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="circleDropdown"
              onChange={handleCircleChange}
              disabled={showPopup2 }
              name="circleId"
              value={inputs.circleId}
            >
              <option value="">Select Circle </option> {/* Default option */}
            {Array.isArray(circles) && circles.map((circle) => (
  <option key={circle.circleId} value={circle.circleId}>
    {circle.circleName}
  </option>
))}
      
            </select>
            {errors.circleId ? <p style={{ color: "#fc692a" }}>
            {"CircleId is required"}
              </p> : ''}
          </label>)}


        </div>
        <div className='row m-2'>
     
          <label className='form-label col-4'>
            Vas Denom    <span style={{ color: '#fc692a' }}>*</span>
            <select
              className='form-select'
              value={inputs.vasDenom}
              disabled = {showPopup2 || shownotPopup || showPopup1 }
              onChange={handleVasDenom}
              name="vasDenom"
    
            >
              <option value="">-Select Vas Denom-</option>
    <option value="0">NO</option>
              <option value="1">YES</option>
            </select>
            {errors.vasDenom? <p style={{ color: "#fc692a" }}>
            {"Vas Denom is required"}</p> : ''}
          </label>
          <label className='form-label col-4'>
            Varep Denom    <span style={{ color: '#fc692a' }}>*</span>
            <select
              className='form-select'
              name="varepDenom"
              disabled = {showPopup2 || shownotPopup || showPopup1 }
              value={inputs.varepDenom}
              onChange={handleVarepDenom}
            >
              <option value="">-Select Varep Denom-</option>
              <option value="0">NO</option>
              <option value="1">YES</option>
            </select>
            {errors.varepDenom ? <p style={{ color: "#fc692a" }}>
            {"Varep Denom is required"}
              </p> : ''}
          </label>
          {varep && (
          <label className='form-label col-4'>
                Bundle Name    <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className='form-input'
                  type="text"
                  disabled = {showPopup2 || shownotPopup || showPopup1 }
                  placeholder='Enter Bundle Name'
                  name="bundleName"
                  value={inputs.bundleName}
                  onChange={handleChange1}
                />
            {errors.bundleName ? <p style={{ color: "#fc692a" }}>{errors.bundleName}</p> : ''}
              </label>
                )}
        </div>
 
        <div className='row m-2'>
        {varep && (
            <>
              
              <label className='form-label col-4'>
                Bundle Id    <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className='form-input'
                  type="text"
                  placeholder='Enter Bundle Id'
                  name="bucketId"
                  disabled = {showPopup2 || shownotPopup || showPopup1 }
                  value={inputs.bucketId}
                  onChange={handleChange1}
                />
                    {errors.bucketId ? <p style={{ color: "#fc692a" }}>{errors.bucketId}</p> : ''}
              </label>
              <label className='form-label col-4'>
                Varep Group    <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className='form-input'
                  type="text"
                  disabled = {showPopup2 || shownotPopup || showPopup1 }
                  placeholder='Enter Varep Group'
                  name="varepGroup"
                  value={inputs.varepGroup}
                  onChange={handleChange1}
                />
             {errors.varepGroup ? <p style={{ color: "#fc692a" }}>
            {"Varep Group is required"}
              </p> : ''}
              </label>
            </>
          )}
        </div>
        <div className="my-2 me-5 col d-flex justify-content-end">
        <button
            style={{ backgroundColor: "#fc692a" }}
            className="buton btn text-white m-3"
            type="submit"
            disabled = {showPopup2 || shownotPopup || showPopup1 }
          >
            Submit
          </button>
          <button
            style={{ backgroundColor: "#fc692a" }}
            className="buton btn text-white m-3 me-5"
            type="button"
            disabled = {showPopup2 || shownotPopup || showPopup1 }
            onClick={handleCancelChange}
          >
            Cancel
          </button>
</div>
        
        
      
      </form>

          {showPopup1 && (
            <div className="popup ">
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                <p>{Denomination}</p>
                <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handleOkPopup}>OK</button>
              </div>
            </div>
          )}
      {showPopup2 && (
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
                  {shownotPopup && (
  <div className="popup ">
    <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',  border:'1px solid #fc692a' }}>
      <p>Please check the Denomination</p>
      <button
       className='border-0 rounded text-white m-3 '
        onClick={handleOkPopup1}>OK</button>
    </div>
  </div>
)}
    </div>
    </>
  );
};
 
export default DenominationConfig;