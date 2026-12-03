import { useState, useEffect } from "react"
import { useCallback } from "react";
import React from 'react';
// import Baseurl, { baseurlotp, Plansurl, Userurl } from "../../../Baseurl";
import {getUserurl , getbaseurlotp , getPlansurl } from "../../../../ConfigLoader"
 
const  PrepaidOTF = () => {


    const [Userurl, setUserurl] = useState("");
      const [baseurlotp, setbaseurlotp] = useState("");
      const [Plansurl , setPlansurl] = useState("");
    useEffect(() => {
      const fetchbaseurlotp = async () => {
        try {
          const url = await getbaseurlotp();
          setbaseurlotp(url);
        } catch (error) {
          console.error("Error fetching base URL:", error);
          setTimeout(fetchbaseurlotp, 500);
        }
      };
      fetchbaseurlotp();
    }, []);
    useEffect(() => {
      const fetchUserurl = async () => {
        try {
          const url = await getUserurl();
          setUserurl(url);
        } catch (error) {
          console.error("Error fetching base URL:", error);
          setTimeout(fetchUserurl, 500);
        }
      };
      fetchUserurl();
    }, []);
    useEffect(() => {
      const fetchPlansUrl = async () => {
        try {
          const url = await getPlansurl();
          setPlansurl(url);
        } catch (error) {
          console.error("Error fetching base URL:", error);
          setTimeout(fetchPlansUrl, 500);
        }
      };
      fetchPlansUrl();
    }, []);

  const hrmsid1 = localStorage.getItem("hrmsid") || "";
  const hrmsid = hrmsid1.replace(/"/g, '');
  const usercreated_by = localStorage.getItem('username') || "";
  const gui_user = usercreated_by.replace(/"/g, '');
const usercreated_by1 = localStorage.getItem('username') || "";
  const created_gui_user = usercreated_by1.replace(/"/g, '');
  const roleId = localStorage.getItem('roleId') || "";
  const RoleId = roleId.replace(/"/g, '');
   const zoneid = localStorage.getItem("zoneid") || "";
  let zoneId = "";

  if (zoneid) {
    zoneId = zoneid.replace(/"/g, "");
  }
  const [showPopup, setShowPopup] = useState("");
  const [showPopup1, setShowPopup1] = useState("");
  const [prepaidfrc, setPrepaidfrc] = useState("");
  const [otp, setOtp] = useState('');
  const [message,setmessage] = useState('');
  const [otpmessage, setOtpMessage] = useState('');
  const[showPopup2,setShowPopup2] = useState(false);
  const [otppop, setOtppop] = useState(false);
  const [circles, setCircles] = useState([]);
 const [showcircle , setshowcircle] = useState(false);
   const [showcircle2 , setshowcircle2] = useState(false);
useEffect(() => {
  if (RoleId === "1" || RoleId === "6") {
    setshowcircle(true);
    setshowcircle2(false);
  } else {
    setshowcircle(false);
    setshowcircle2(true);
  }
}, [RoleId]);


  
  const [selectedCircle, setSelectedCircle] = useState("");
  const [formValid, setFormValid] = useState(false);
  const [category1, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [mastercategory, setMastercategory] = useState([]);
  const [selectedmasterCategory, setSelectedMasterCategory] = useState("");
  const [errors, setErrors] = useState("");
  const [inputs, setInputs] = useState({
    // rechargePlanId: "",
    masterCategoryId: "",
    circleId: "",
    sellerCommission: "",
    fraCommission: "",
    subCommission: "",  
    tds: "",
    denomination: '',
    categoryId: "",
    // request_type : 'PREPAID_OTF',
    commissionType:'2',
    dtype:"",
  })
 
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const mobileNumber =usermsdin.replace(/"/g, '');
const last4Digits = mobileNumber.slice(-4);
const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
 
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
  setOtppop(false)
   setTimerActive(true);
   setSeconds(60);
   fetchSendOtp();
    setmessage("");
   setOtpMessage(false);
}
 
 
const handleClosePopup1 = (e) => {
  e.preventDefault();
  if(otp !== '') {
    fetchValidateOtp();
    setmessage('');   
  }
else {
  setmessage('otp is required');
setOtppop("");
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
 
const handleCancelPopup = () => {
  setmessage('');
  setOtp('');
  setShowPopup2(false);
  // window.location.reload();
}
 
// Send Otp api  //
 
const fetchSendOtp = async () => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "PrepaidOtf"}) 
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
    const data = await response.json();
    console.log(data)
 
    if (data.status == 200) {
      setShowPopup1(true);
      setShowPopup2(true);
      setTimerActive(true);
      setSeconds(60);
    }
    else {
      setOtp("");
      // setShowPopup2(true);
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
         const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=
        ${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
    const data = await response.json();
    console.log(data);
     setOtpMessage(data.message)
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
        await handleSubmit();
        setShowPopup2(false);
        setOtp("");
        setOtpMessage("");
      }
      }
    

    }
    else {
 
      setShowPopup2(true);
      setShowPopup1(true);
      setOtp('');
      setOtppop(true);
      setOtpMessage(data.message)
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
         const res = await fetch(`${Plansurl}/ctopup-product-api/savemultipleCommissionConfig?zoneId=0`, requestOptions);
         const response = await res.json();
         console.log(response + "1334567");
         setPrepaidfrc(response);
         if (res.status === 200) {
           setShowPopup(true);
         } else {
           setShowPopup(true);
         }
       } catch (error) {
         console.error("Error creating Prepaid FRC:", error);
       }
     }
  useEffect(() => {
 
    setInputs((prevInputs) => ({
      ...prevInputs,
      createdGuiUser: created_gui_user,
    }));
 
  }, [created_gui_user]);
 
 
// PREPAID FRC API //
 
  const handleSubmit1 = async (event) => {
    event.preventDefault('');
    console.log(inputs);
    const isEmpty = Object.values(inputs, category1).some((value) => value.trim() === "");
    if (isEmpty) {
      const newErrors = {};
      for (const key in inputs) {
        if (inputs[key].trim() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
        }
      }
      setErrors(newErrors);
      const isValid = Object.values(inputs).some((value) => value.trim() !== "");
      setFormValid(isValid);
    }
    
    if (
      inputs.circleId !== "" &&
      inputs.masterCategoryId !== "" &&
      inputs.sellerCommission !== "" &&
      inputs.fraCommission !== "" &&
      inputs.subCommission !== "" &&
      inputs.tds !== "" &&
      inputs.denomination !== "" && inputs.categoryId !== ''&& inputs.dtype !== '') {
        fetchSendOtp();
      }
    }
      
 
    const handleSubmit = async () => {
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      };
 
      try {
        const res = await fetch(`${Plansurl}/ctopup-product-api/saveCommissionConfig`, requestOptions);
        const response = await res.json();
        console.log(response +"1334567")
        setPrepaidfrc(response);
        if (res.status == 200) {
          setShowPopup(true);
          setShowPopup1(true);
          
        } else {
          setShowPopup(true);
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
        const res = await fetch(`${Plansurl}/ctopup-product-api/savemultipleCommissionConfig?zoneId=${zoneId}`, requestOptions);
        const response = await res.json();
        console.log(response + "1334567");
        setPrepaidfrc(response);
        if (res.status === 200) {
          setShowPopup(true);
        } else {
          setShowPopup(true);
        }
      } catch (error) {
        console.error("Error creating Prepaid FRC:", error);
      }
    }
 
 
    const handleChange = (event) => {
      const { name, value, type } = event.target;
    
      let processedValue = value;
      if (type === "tel") {
        processedValue = value.replace(/[^0-9.]/g, ""); // Allow numbers and decimals
        const decimalIndex = processedValue.indexOf('.');
    
        if (decimalIndex !== -1) {
          // Allow only one decimal point
          const beforeDecimal = processedValue.slice(0, decimalIndex);
          const afterDecimal = processedValue.slice(decimalIndex + 1).replace(/\./g, '');
          processedValue = `${beforeDecimal}.${afterDecimal}`;
        }
    
        processedValue = processedValue.slice(0, 6); // Limiting to 6 characters
      }
    
      setInputs((inputs) => ({
        ...inputs,
        [name]: processedValue.trim(),
        createdGuiUser: gui_user,
      }));
    
      setErrors({ ...errors, [name]: processedValue.trim() ? "" : `${name} is required` });
    };
    
  const handleClosePopup = () => {
    setShowPopup(false);
    setInputs ({
      // rechargePlanId: "",
      masterCategoryId: "",
      circleId: "",
      sellerCommission: "",
      fraCommission: "",
      subCommission: "",
      tds: "",
      denomination: '',
      categoryId: "",
      // request_type : 'PREPAID_OTF',
      commissionType:'2',
      dtype:"",
    })
  };
 
  
  useEffect(() => {
    if (baseurlotp) {
      fetchCategory();
      fetchCategory1();
    }
  }, [baseurlotp]);
 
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
  const fetchCategory = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/getCategory`);
      const datact = await response.json();
      // console.log(datact);
      setCategory(datact.data);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  console.log(category1);
 
  const handleCategoryChange = (event) => {
    let selectedCategoryId = event.target.value;
    setSelectedCategory(selectedCategoryId);
    console.log(" category " + selectedCategoryId)
    setInputs((inputs) => ({
      ...inputs,
      categoryId: selectedCategoryId
 
    }));
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: value.trim() ? "" : `${name} is required` });
  };
 
  // Master Category  api //
 
  const fetchCategory1 = async () => {
 
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/getCategory`);
      const datact = await response.json();
      console.log(datact);
      setMastercategory(datact.data);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  console.log(category1);
 
 
  const handleMasterCategoryChange = (event) => {
    const value = event.target.value;
    let selectedCategoryId1;
  
    if (!isNaN(value)) { // Check if the value is a number
      selectedCategoryId1 = parseInt(value, 10); // Convert numerical values to integers
    } else {
      selectedCategoryId1 = value; // Keep non-numerical values as they are
    }
  
    setSelectedMasterCategory(selectedCategoryId1);
    console.log(value);
    setInputs((prevInputs) => ({
      ...prevInputs,
      masterCategoryId: value
    }));
    
    const { name } = event.target;
    setErrors({ ...errors, [name]: value.trim() ? "" : `${name} is required` });
  }
//     //   // Circles API //
//  const fetchCircles = useCallback(async () => {
//   const OPTIONS = {
//     method: 'GET',
//     headers: { 'Content-Type': 'application/json' },
//   };
//   try {
//     const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsid}`, OPTIONS);
//     const data = await response.json();
//     if (response.ok && data.data) {
//       setCircles(data.data);
//     } else {
//       setCircles([]);
//     }
//   } catch (error) {
//     setCircles([]);
//     console.error('Error fetching circles:', error);
//   }
// }, [hrmsid]);

// const fetchCircless = useCallback(async () => {
//   try {
//     const response = await fetch(`${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`);
//     const data1 = await response.json();
//     if (response.ok && data1.data) {
//       setCircles(data1.data);
//     } else {
//       setCircles([]);
//     }
//     setSelectedCircle("");
//   } catch (error) {
//     setCircles([]);
//     console.error("Error fetching circles:", error);
//   }
// }, [baseurlotp, zoneId]);

// useEffect(() => {
//   // Defensive: Only fetch if required values are present
//   if (RoleId && zoneId && hrmsid) {
//     if (RoleId === "1"   ) {
//        fetchCircless();
     
//     } else {
//       fetchCircles();
//     }
//   } else {
//     setCircles([]);
//   }
// }, [RoleId, zoneId, hrmsid, baseurlotp , Userurl]);
 

 //   // Circles API //
 // Circles API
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

const fetchCircless = async () => {
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`);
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
useEffect(() => {
  // Defensive: Only fetch if required values are present
  if (RoleId && zoneId && hrmsid && baseurlotp && Userurl) {
    if (RoleId === "1"  ) {
       fetchCircless();
    
    } else {
      fetchCircles();
    }
  } else {
    setCircles([]);
  }
}, [RoleId, zoneId, hrmsid , baseurlotp , Userurl]);
 
    const handlecancel = () => {
      // window.location.href="/PrepaidOTF";
      setInputs({
        // rechargePlanId: "",
        masterCategoryId: "",
        circleId: "",
        sellerCommission: "",
        fraCommission: "",
        subCommission: "",
      
        tds: "",
        denomination: '',
        categoryId: "",
        // request_type : 'PREPAID_OTF',
        commissionType:'2',
        dtype:"",
      })
    }
 
  return (
 
 <>
  <h4 className="mt-3">Prepaid OTF</h4>
    <div className='card  me-3 ' style={{ backgroundColor: 'lightgray' }} >
     
      <form onSubmit={handleSubmit1} className=' mt-2'>
        <div className='row m-2'>
          <label className='form-label col-4'>Seller Share<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
              // pattern="[0-9]*"
              name="sellerCommission" value={inputs.sellerCommission}
              onChange={handleChange}
              disabled = {showPopup || showPopup2}
              placeholder="Enter Seller Share"></input>
            {errors.sellerCommission ? <p style={{ color: "#fc692a" }}>
              {errors.sellerCommission}</p> : ''}</label>
 
          <label className="col-4 form-label">
            Master Category<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="categoryDropdown"
              disabled = {showPopup || showPopup2}
              onChange={handleMasterCategoryChange}
              name="masterCategoryId"
              value={inputs.masterCategoryId}  // Use value instead of inputs
            >
              <option value="">Select Master Category</option>
            {Array.isArray(mastercategory) &&
  mastercategory.map((categoryItem1) => (
    <option
      key={categoryItem1.category_id}
      value={categoryItem1.category_id}
    >
      {categoryItem1.categoryShortName}
    </option>
  ))
}

            </select>
            {errors.masterCategoryId ? <p style={{ color: "#fc692a" }}>
            {"Master Category is required"}
            </p> : ''}</label>
  
     
          <label className="col-4 form-label">
            Category<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="categoryDropdown"
              disabled = {showPopup || showPopup2}
              onChange={handleCategoryChange}
              name="categoryId"
              value={inputs.categoryId}  // Use value instead of inputs
            >
              <option value="">Select Category</option>
            {Array.isArray(category1) &&
  category1.map((categoryItem) => (
    <option
      key={categoryItem.category_id}
      value={categoryItem.category_id}
    >
      {categoryItem.categoryShortName}
    </option>
  ))
}

            </select>
            {errors.categoryId ? <p style={{ color: "#fc692a" }}>
              {"Category is required"}
            </p> : ''}
 
          </label>
 
        </div>
        <div className='row m-2 mt-3'>
          <label className='form-label col-4'>SubFranchise Share<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
              // pattern="[0-9]*"
 
              name="subCommission" value={inputs.subCommission}
              onChange={handleChange}
              disabled = {showPopup || showPopup2}
              placeholder="Enter Sub Franchise Share"></input>
            {errors.subCommission ? <p style={{ color: "#fc692a" }}>
              {errors.subCommission}</p> : ''}</label>
              {showcircle &&(  <label
            htmlFor="circleDropdown"
            className="col-sm col-md col-lg col-xl col-xxl form-label"
          >
            Circle Name<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="circleDropdown"
              onChange={handleCircleChange}
              disabled={showPopup2 || showPopup}
              name="circleId"
              value={inputs.circleId}
            >
              <option value="">Select Circle </option> 
             
         {Array.isArray(circles) && circles.length > 0 ? (
    <>
      <option value="0">All Circles</option>

      {circles.map((circle) => (
        <option key={circle.circleId} value={circle.circleId}>
          {circle.circleName}
        </option>
      ))}
    </>
  ) : (
    <option disabled>No Circles Available</option>
  )}
      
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
              disabled={showPopup2 || showPopup}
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
         
          <label className='form-label col-4'>Denomination<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
              // pattern="[0-9]*"
              disabled = {showPopup || showPopup2}
              onChange={handleChange} name="denomination"
              value={inputs.denomination} placeholder="Enter Denomination" ></input>
            {errors.denomination ? <p style={{ color: "#fc692a" }}>
              {errors.denomination}</p> : ''}
          </label>
          <label className='form-label col-4'>Franchise share<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
              name="fraCommission" value={inputs.fraCommission}
              onChange={handleChange} 
              // pattern="[0-9]*"
              disabled = {showPopup || showPopup2}
              placeholder="Enter Franchise share"></input>
            {errors.fraCommission ? <p style={{ color: "#fc692a" }}>
              {errors.fraCommission}</p> : ''}
          </label>

          <label className='form-label col-4'>TDS Amount<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
              // pattern="[0-9]*"
              name="tds"
              disabled = {showPopup || showPopup2}
              value={inputs.tds} onChange={handleChange}
              placeholder="Enter TDS Amount" ></input>
            {errors.tds ? <p style={{ color: "#fc692a" }}>
              {errors.tds}</p> : ''}
          </label>

          <label className='form-label col-4'>D-Type<span style={{ color: '#fc692a' }}>*</span>
       <select className="form-select" 
                id="circleDropdown"
                onChange={handleChange}
                disabled = {showPopup || showPopup2}
                name="dtype"
                value={inputs.dtype} > 
       <option>--Select--</option>
        <option value="1">M</option>
        <option value="3">N</option>
        <option value="2">NM</option>
    
       </select>
       {errors.dtype ? <p style={{ color: "#fc692a" }}>
            {"D-Type is required"}
              </p> : ''}
          </label>


<div className="row m-2 mt-3">

          <button
        
            style={{ backgroundColor: "#fc692a" }}
            className="col-1  buton btn text-white m-5 mt-4 ms-0 me-2"
            type="submit"
          disabled = {showPopup || showPopup2}
          >
            Submit
          </button>
          <button
 
            style={{ backgroundColor: "#fc692a" }}
            disabled = {showPopup || showPopup2}
            className="col-1  buton btn text-white m-5 mt-4 ms-2"
            type="button"
            onClick={handlecancel}
          >
            Cancel
          </button>
</div>
      
 
        </div>
 
     
 
      </form>
      {showPopup && (
          <div className="popup ">
            <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              <p>{prepaidfrc.message}</p>
              <button
                className='border-0 rounded text-white m-3 '
                onClick={handleClosePopup}>OK</button>
            </div>
          </div>
        )}
      {showPopup2 && (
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
              {otppop ?
              <span style={{ color: "#fc692a", textAlign: 'center' }}>{otpmessage}
              </span> : ''}
            </div>
 
            <div className='d-flex justify-content-end mt-2'>
              <button
                className='border-0 rounded text-white m-1'
                onClick={handleClosePopup1}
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
    </div>
    </>
 
  )
}
 
export default PrepaidOTF