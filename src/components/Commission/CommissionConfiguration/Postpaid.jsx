import React, { useState, useEffect } from 'react';
// import Baseurl, { baseurlotp, Plansurl, Userurl } from '../../Baseurl';
import {getUserurl , getbaseurlotp , getPlansurl } from "../../../ConfigLoader";
const Postpaid = () => {


      const [Userurl, setUserurl] = useState("");
        const [baseurlotp, setbaseurlotp] = useState("");
        const [Plansurl , setPlansurl] = useState("");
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
  

  const [category1, setCategory] = useState([]);
  const [showPopup1, setShowPopup1] = useState(false);
  const [compopup, setcomShowPopup] = useState(false);
  const [inputs1, setInputs1] = useState({
    subFraCommission: 0,
    fraCommission: 0,
    seller_commission: 0,
  });
  const [formValid, setFormValid] = useState(false);
  const [Showfra, setShowfra] = useState(false);
  const [Showsubfra, setShowsubfra] = useState(false);
  const [ShowRetail, setShowRetail] = useState(false);
  const [selllerlevel , setsellerlevel] = useState([]);
  const [errors, setErrors] = useState({});
  const [Postpaidmessage, setPostpaidmessage] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const hrmsid1 = localStorage.getItem("hrmsid");
  const hrmsid = hrmsid1.replace(/"/g, '');
  const [circles, setCircles] = useState([]);
  const [inputs, setInputs] = useState({
    categoryId: "",
    circleId: "",
    tdsAmount: "",
    fraCommission: "",
    subFraCommission: 0,
    actualCommission: "",
    retailerCommission: 0,
    sellerLevel:"",
    // dtype:"",
    cap_limit:"",
  });
  const zoneid = localStorage.getItem("zoneid");
  let zoneId = "";

  if (zoneid) {
    zoneId = zoneid.replace(/"/g, "");
  }
  const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');
  const usercreated_by = localStorage.getItem('username');
  const created_by = usercreated_by.replace(/"/g, '');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setOtppop("");
    setmessage("");
    setOtp("");
    setTimerActive(true);
    setSeconds(60);
    console.log(inputs);
    const isEmpty = Object.values(inputs).some((value) => typeof value === 'string' && value.trim() === "");
    if (isEmpty) {
      const newErrors = {};
      for (const key in inputs) {
        if (typeof inputs[key] === 'string' && inputs[key].trim() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
        }
      }
      setErrors(newErrors);
    
      const isValid = Object.values(inputs).some((value) => typeof value === 'string' && value.trim() !== "");
      setFormValid(isValid);
    }
    
     let totalCommission = parseFloat(inputs.sub_fra_commission) + parseFloat(inputs.fra_commission) + parseFloat(inputs.seller_commission);
     
    if(  
      inputs.categoryId !== "" &&
      inputs.circleId!== "" &&
    //  inputs.cess!== "" &&
      inputs.tdsAmount!== "" &&
      inputs.fraCommission!== "" &&
      inputs.subFraCommission!== "" &&
      inputs.actualCommission!== "" &&
      inputs.retailerCommission!== "" &&
      // inputs.dtype !== "" &&
      // inputs.service_tax!== "" &&
      // inputs.service!== "" &&
      inputs.cap_limit!== "" &&
      inputs.sellerLevel!== "")
      {
        if (totalCommission > 100  ){
          setcomShowPopup(true);
        }
        else{
          setcomShowPopup(false);
        fetchSendOtp();
        setShowPopup(true);
     
      }
    }
  }
      const handlefinalSubmit = async () => {
     // Prevent form default submission
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...inputs,
        createdGuiUser: created_by,
        zoneId:zoneId,
      }),
    };
    console.log(inputs);
    try {
      const response = await fetch(`${Plansurl}/ctopup-product-api/postpaidCommissionConfig`, OPTIONS);
      const data = await response.json();
      console.log(data.message);
      setPostpaidmessage(data.message);
      if (data.status === 200) {
        setShowPopup1(true);
      } else {
        setShowPopup1(true);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleChange = (event) => {
    const { name, value, type } = event.target;
 // Remove any non-numeric characters except one decimal point
 let processedValue = type === "tel" ? value.replace(/[^\d.]/g, "") : value;

 // Limit to one decimal point
 const parts = processedValue.split(".");
 if (parts.length > 2) {
   // More than one decimal point, take only the first part
   processedValue = parts[0] + "." + parts.slice(1).join("").slice(0, 2);
 } else if (parts.length === 2 && parts[1].length > 2) {
   // Limit digits after decimal to two
   processedValue = parts[0] + "." + parts[1].slice(0, 2);
 }

 // Limit to maximum 5 characters including decimal
 processedValue = processedValue.slice(0, 7);

    setInputs((prevInputs) => ({
      ...prevInputs,
      [name]: processedValue.trimStart(),
    }));
    setErrors({ ...errors, [name]: processedValue.trimStart() ? "" : `${name} is required` });
  };
  const HandleSeller = (event) => {
    let selllerlevel = event.target.value;
    setsellerlevel(selllerlevel);
    if(selllerlevel == 1) {
         setShowfra(true);
      setShowsubfra(false);
      setShowRetail(false);
    }
   else if(selllerlevel == 2) {
         setShowfra(true);
      setShowsubfra(true);
      setShowRetail(false);
    }
   else if(selllerlevel == 3) {
         setShowfra(true);
      setShowsubfra(true);
      setShowRetail(true);
    }
    else{
      setShowfra(false);
      setShowsubfra(false);
      setShowRetail(false);
    }
    setInputs((inputs) => ({
      ...inputs,
      sellerLevel: selllerlevel
    }));
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: value.trimStart() ? "" : `${name} is required` });
  }

  

  useEffect(() => {
    fetchCategory();

  }, [baseurlotp]);

  const handleCircleChange = (event) => {
    const 
    selectedCircleId = event.target.value;
    setInputs((prevInputs) => ({
      ...prevInputs,
      circleId: selectedCircleId,
    }));
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: value.trimStart() ? "" : `${name} is required` });
  };

  const handleCategoryChange = (event) => {
    let selectedCategoryId = event.target.value;
    setSelectedCategory(selectedCategoryId);
    setInputs((inputs) => ({
      ...inputs,
      categoryId: selectedCategoryId
    }));
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: value.trimStart() ? "" : `${name} is required` });
  };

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
  const [selectedCircle, setSelectedCircle] = useState("");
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
    if (RoleId === "1"  ) {
    fetchCircless();
  }
  else {
    fetchCircles();
  }
}, [RoleId, zoneId, hrmsid , baseurlotp , Userurl]);

  const fetchCategory = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/getCategory`);
      const datact = await response.json();
      setCategory(datact.data);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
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
  setOtppop(false);
  setTimerActive(true);
  setmessage(false);
  setOtp("");
  
  setSeconds(60); 
  console.log("oooozuumzumzz");
  setOtpMessage(false);
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Postpaid"}) 
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
    const data = await response.json();
    console.log(data);
    if (data.status === 200) {
      setShowPopup(true);
      console.log("oooozuumzumzz");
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

const fetchValidateOtp = async (e) => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  };
  try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=
        ${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
    const data = await response.json();
    console.log(data);
    setOtpMessage(data.message);
    if (data.status === 200) {
      setShowPopup(false);
      handlefinalSubmit(e);
   
    } else {
      setOtp('');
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
  setShowPopup(false);
  setmessage('');
  // window.location.reload();
};


  const handleOkPopup1 = () => {
 
   setcomShowPopup(false);
   
  };
  const handleOkPopup = () => {
 
    // setShowPopup1(false);
    // setInputs({
    //   categoryId: "",
    //   circleId: "",
    //   capLimit: "",
    //   tdsAmount: "",
    //   fraCommission: "",
    //   subFraCommission: "",
    //   actualCommission: "",
    //   seller_commssion: "",
    //   dtype:"",

    //   retailerCommission:"",
    //   sellerLevel:"",
    // })
    window.location.href ='/Postpaid'
  };
const handleClick =() => {
  setInputs({
    categoryId: "",
    circleId: "",
    tdsAmount: "",
    fraCommission: "",
    subFraCommission: 0,
    actualCommission: "",
    retailerCommission: 0,
    sellerLevel:"",
    dtype:"",
    capLimit:""
  });
}
  return (
    <>
          <h4 className='mt-3' >Postpaid</h4>
    
    <div className='card  me-3 mb-3' style={{ backgroundColor: 'lightgray'}}>

      <div className='mt-2 '>
        <form onSubmit={handleSubmit}>

          <div className='row m-2 mt-3  ms-3'>
            <label className="col-4 form-label">
              Category<span style={{ color: '#fc692a' }}>*</span>
              <select
                className="form-select"
                id="categoryDropdown"
                onChange={handleCategoryChange}
                disabled = {showPopup || showPopup1}
                name="categoryId"
                value={inputs.categoryId}  // Corrected value property
              >
                <option value="">Select Category</option>
                {category1.map((categoryItem) => (
                  <option
                    key={categoryItem.category_id}
                    value={categoryItem.category_id}
                  >
                    {categoryItem.categoryShortName}
                  </option>
                ))}
              </select>
 
                       {errors.categoryId ? <p style={{ color: "#fc692a" }}>
               {"Category Id is required"}
          </p> : ''}
            </label>
            <label className='form-label col-4' htmlFor="circleDropdown">
              Circle Name<span style={{ color: '#fc692a' }}>*</span>
              <select
                className='form-select'
                id='circleDropdown'
                onChange={handleCircleChange}
                name='circleId'
                disabled = {showPopup || showPopup1}
                value={inputs.circleId}
              >
                <option value="">Select Circle</option>
                {Array.isArray(circles) && circles.map((circle) => (
                  <option key={circle.circleId} value={circle.circleId}>
                    {circle.circleName}
                  </option>
                ))}
              </select>
 

              {errors.circleId ? <p style={{ color: "#fc692a" }}>
               {"Circle Name is required"}
          </p> : ''}
            </label>
            <label className='form-label col-4'> Commission (%) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                onChange={handleChange}
                disabled = {showPopup || showPopup1}
                name='actualCommission'
                value={inputs.actualCommission}
                placeholder="Enter commission">
              </input>
              {errors.actualCommission ? <p style={{ color: "#fc692a" }}>
               {" Commission is required"}
          </p> : ''}
            </label>
            
          </div>
          <div className='row m-2 mt-3  ms-3'>
                <label className='form-label col-4'>Cap Limit Commission  <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                onChange={handleChange}
                disabled = {showPopup || showPopup1}
                name='cap_limit'
                value={inputs.cap_limit}
                placeholder="Enter Cap Limit Commission">
              </input>
              {errors.capLimit ? <p style={{ color: "#fc692a" }}>
               {"capLimit is required"}
          </p> : ''}
            </label>
          <label className='form-label col-4'>TDS (%) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                name='tdsAmount'
                onChange={handleChange}
                disabled = {showPopup || showPopup1}
                value={inputs.tdsAmount}
                placeholder="Enter TDS Percentage" >
              </input>
              {errors.tdsAmount ? <p style={{ color: "#fc692a" }}>
               {"Tds Amount is required"}
          </p> : ''}
            </label>
            {/* <label className='form-label col-4'>D-Type
              <span style={{ color: '#fc692a' }}>*</span>
       <select className="form-select" 
                id="circleDropdown"
                onChange={handleChange}
                disabled = {showPopup || showPopup1}
                name="dtype"
                value={inputs.dtype} > 
       <option>--Select--</option>
        <option value="1">M</option>
        <option value="2">N</option>
        <option value="3">NM</option>
       </select>
       {errors.dtype ? <p style={{ color: "#fc692a" }}>
            {"D-Type is required"}
              </p> : ''}
          </label> */}
        
           <label className='form-label col-4' htmlFor="SellerDropdown">Seller Level <span style={{ color: '#fc692a' }}>*</span>
              <select className='form-select'
                onChange={HandleSeller}
                disabled = {showPopup || showPopup1}
                name='sellerLevel'
                value={inputs.sellerLevel}>
                <option value="">Select Seller</option>
                <option value="1">Franchise</option>
                <option value="2">Sub-Franchise</option>
                <option value="3">Retailer</option>
              </select>
              {errors.sellerLevel ? <p style={{ color: "#fc692a" }}>
               {"Seller Level is required"}
          </p> : ''}
            </label>
          </div>

           <div className='row m-2 mt-3 ms-3'>
        
            {Showfra && (
            <label className='form-label col-4'>Franchise Share (%) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                name='fraCommission'
                onChange={handleChange}
                value={inputs.fraCommission}
                disabled = {showPopup || showPopup1}
                placeholder="Enter Franchise Share ">
              </input>
              {errors.fraCommission ? <p style={{ color: "#fc692a" }}>
               {"Franchise Commis is required"}
          </p> : ''}
            </label>
            )}
           {Showsubfra && (
          <label className='form-label col-4'>Sub-Franchise Share (%) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                onChange={handleChange}
                name='subFraCommission'
                disabled = {showPopup || showPopup1}
                value={inputs.subFraCommission}
                placeholder="Enter Sub-Franchise Share" ></input>
                   {errors.subFraCommission ? <p style={{ color: "#fc692a" }}>
               {"SubFranchise Commis is required"}
          </p> : ''}
            </label>
          )}
          {(ShowRetail &&
            <label className='form-label col-4'>Retailer Share (%) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                name='retailerCommission'
                onChange={handleChange}
                disabled = {showPopup || showPopup1}
                value={inputs.retailerCommission}
                placeholder="Enter Retailer Share" >
              </input>
              {errors.retailerCommission ? <p style={{ color: "#fc692a" }}>
               {"Retailer Commis is required"}
          </p> : ''}
            </label>
                )}
          </div>
          <div className='row m-2 mt-3 ms-3'>
       
              

     <button
  className="border-0 col-1 rounded text-white"
  style={{
    padding: "4px 4px", // Adjusted padding for smaller size
    fontSize: "16px", // Smaller font size
    margin: "10px", // Reduced margin
  }}
  disabled={showPopup || showPopup1}
  type="submit"
>
  Submit
</button>

<button
  className="border-0 col-1 rounded text-white"
  style={{
    padding: "4px 8px", // Adjusted padding for smaller size
    fontSize: "16px", // Smaller font size
    margin: "10px", // Reduced margin
  }}
  disabled={showPopup || showPopup1}
  onClick={handleClick}
  type="button"
>
  Cancel
</button>

          </div>
          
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
      
      {compopup && (
            <div className="popup ">
              <div
                className="popup-content  d-flex justify-content-center align-items-center"
                style={{
                  boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #fc692a",
                }}
              >
                <p>Commission Should be lessThan or Equal to 100%</p>
                <button
                  className="border-0 rounded text-white m-3 "
                  onClick={handleOkPopup1}
                >
                  OK
                </button>
              </div>
            </div>
          )}
        {showPopup1 && (
            <div className="popup ">
              <div
                className="popup-content  d-flex justify-content-center align-items-center"
                style={{
                  boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #fc692a",
                }}
              >
                <p>{Postpaidmessage}</p>
                <button
                  className="border-0 rounded text-white m-3 "
                  onClick={handleOkPopup}
                >
                  OK
                </button>
              </div>
            </div>
          )}
      </div>
    </div>
    </>
  )
}

export default Postpaid;
