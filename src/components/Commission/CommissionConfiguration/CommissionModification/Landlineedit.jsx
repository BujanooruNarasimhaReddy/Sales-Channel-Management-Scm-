import React from 'react'
import { useState, useEffect } from "react"
import { useNavigate,useLocation } from 'react-router-dom';
// import Baseurl, { baseurlotp, Plansurl, Userurl } from "../../../Baseurl";
   import {getUserurl , getbaseurlotp , getPlansurl } from "../../../../ConfigLoader";
 
const  Landlineedit = () => {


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
  

  const hrmsid1 = localStorage.getItem("hrmsid");
  const hrmsid = hrmsid1.replace(/"/g, '');
  const userupdated_by = localStorage.getItem('username');
  const [selllerlevel , setsellerlevel] = useState([]);
  const usermsdin = localStorage.getItem('mssdin');
  const updateGuiUser = userupdated_by.replace(/"/g, '');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const [showPopup, setShowPopup] = useState("");
  const [otp, setOtp] = useState('');
    const [Operation , setOperation] = useState("");
  const [message,setmessage] = useState('');
  const [otpmessage, setOtpMessage] = useState('');
  const[showPopup2,setShowPopup2] = useState(false);
  const [modifycommission1, setModifycommission1] = useState("");
  const [circles, setCircles] = useState([]);
  const [selectedCircle, setSelectedCircle] = useState("");
  const [formValid, setFormValid] = useState(false);
  const [compopup, setcomShowPopup] = useState(false);
  const [category1, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [mastercategory, setMastercategory] = useState([]);
  const [selectedmasterCategory, setSelectedMasterCategory] = useState("");
  const[modify,setModify] = useState("");
  const [errors, setErrors] = useState("");
  const [inputs , setinputs] = useState({
   subFraCommission : 0 ,
  fraCommission :0 ,
   retailerCommission : 0
  })
  const [otppop, setOtppop] = useState(false);
  const location = useLocation();
  const { apiData } = location.state;
  const mod = apiData.data
  const history = useNavigate();
console.log(mod);
const[modata,setValue]=useState(mod);
 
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
   fetchSendOtp(Operation);
    setmessage("");
    setOtp("");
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
setOtppop("")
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
//   window.location.reload();
}
 
// Send Otp api  //
 
const fetchSendOtp = async (Operation) => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: Operation }) 
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
    const data = await response.json();
    console.log(data)
 
    if (data.status == 200) {
      setShowPopup2(true);
      setTimerActive(true);
      setSeconds(60);
    }
    else {
      setOtp("");
  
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
           if (Operation == "Modify_Landline"){
       handlefinalSubmit1();
      setShowPopup(true);
       setShowPopup2(false);
      setOtp('');
      setOtpMessage(false);
      }
      else if (Operation == "DeleteLandline"){
   handledelete1();
      setShowPopup(true);
       setShowPopup2(false);
      setOtp('');
      setOtpMessage(false);

      }

    }
    else {
 
      setShowPopup2(true);
   
      setOtp('');
      setOtppop(true);
      setOtpMessage(data.message)
    }
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
};
 
 
// Modify Prepaid FRC API //
 
  const handleSubmit = async (event) => {
    setOtppop("");
    setmessage("");
    setOtp("");
    setOperation("Modify_Landline");
    setTimerActive(true);
    setSeconds(60);
    event.preventDefault();
    console.log(modata);
    console.log(updateGuiUser)
    const isEmpty = Object.values(modata).some(value => typeof value === 'string' && value.trimStart() === '');
    if (isEmpty) {
      const newErrors = {};
      for (const key in modata) {
        const value = modata[key];
        if (typeof value === 'string' && value.trimStart() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
        }
      }
      setErrors(newErrors);
    }
    let totalCommission = parseFloat(inputs.subFraCommission) + parseFloat(inputs.fraCommission) + parseFloat(inputs.retailerCommission);
    if (
      modata.categoryId !== "" &&
      modata.retailerCommission!== "" &&
      modata.commissionAmount !== "" &&
      modata.subFraCommission !== ""
       && modata.fraCommission !== ''
      //  && modata.cess !== ""
       &&modata.toAmount !== ""
              &&modata.fromAmount !== ""
       && modata.tdsAmount !== ''
       &&   modata.sellerLevel !== ""
       && modata.circleId !== '') {
        if (totalCommission > 100){
          setcomShowPopup(true);
        }
        else{
        fetchSendOtp("Modify_Landline");
        setcomShowPopup(false);
 
 
    }
       }
  };
  const HandleSeller = (event) => {
    let selllerlevel = event.target.value;
    setsellerlevel(selllerlevel);
    setValue((inputs) => ({
      ...inputs,
      sellerLevel: selllerlevel
    }));
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: value.trimStart() ? "" : `${name} is required` });
  }
 
 
  const handlefinalSubmit1 = async () => {
   
 
  const OPTIONS = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(modata),
  };
 
   try {
    const response = await fetch(`${Plansurl}/ctopup-product-api/updateLandlineCommission`, OPTIONS);
  const data = await response.json();
    console.log(JSON.stringify(data)+"1334567");
    setModify(data.status);
   if (data.status == 200) {
    setModifycommission1(data.message);
      setShowPopup(true);
    } else {
      setShowPopup(true);
     setShowPopup(true);
     setModifycommission1(data.message);
 
    }
  }
   catch (error) {
    console.error("Error creating Prepaid FRC:", error);
  }
}
      const handledelete = async (event) => {
    setOtppop("");
     setmessage("")
     setOperation("DeleteLandline");
     setTimerActive(true);
     setSeconds(60);
     event.preventDefault();
     console.log(modata); 
     const isEmpty = Object.values(modata).some(value => typeof value === 'string' && value.trimStart() === '');
     if (isEmpty) {
       const newErrors = {};
       for (const key in modata) {
         const value = modata[key];
         if (typeof value === 'string' && value.trimStart() === "") {
           newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
         }
       }
       setErrors(newErrors);
     }
    if (
       // modata.sur_charge !== "" &&
       // modata.service !== "" &&
       // modata.service_tax !== "" &&
       modata.categoryId !== "" &&
       modata.retailerCommission !== "" &&
       modata.actualCommission !== "" &&
       modata.subFraCommission !== ""
        && modata.fraCommission !== ''
        && modata.cap_limit !== ""
        && modata.tdsAmount !== ''
        &&   modata.sellerLevel !== ""
        && modata.circleId !== '') {
         if ( modata.subFraCommission + modata.fraCommission  +  modata.seller_commission >= 100  ){
           setcomShowPopup(true);
         }
         else{
         fetchSendOtp("DeleteLandline");
         setcomShowPopup(false);
  
  
     }
        }
   
  }
    const handledelete1 = async () => {
   const OPTIONS = {
     method: 'POST',
     headers: { "Content-Type": "application/json" },
 
   };
  
    try {
     const response = await fetch(`${Plansurl}/ctopup-product-api/deleteLandlineCommission?commissionId=${modata.commissionId}`, OPTIONS);
   const data = await response.json();
     console.log(JSON.stringify(data)+"1334567");
     setModify(data.status);
    if (data.status == 200) {
     setModifycommission1(data.message);
     setShowPopup(true);
       setShowPopup(true);
     } else {
       setShowPopup(true);
      setShowPopup(true);
      setModifycommission1(data.message);
  
     }
   }
    catch (error) {
     console.error("Error creating Prepaid FRC:", error);
   }
  }
  const handleChange = (event) => {
    const { name, value, type } = event.target;
  
    let processedValue = value;
    if (type === "tel") {
      processedValue = processedValue.replace(/[^\d.]/g, "");
      const decimalIndex = processedValue.indexOf('.');
  
      if (decimalIndex !== -1) {
        // Allow only one decimal point
        const beforeDecimal = processedValue.slice(0, decimalIndex);
        const afterDecimal = processedValue.slice(decimalIndex + 1).replace(/\./g, '');
        processedValue = `${beforeDecimal}.${afterDecimal}`;
      }
  
      processedValue = processedValue.slice(0, 6); // Limiting to 6 characters
    }
  
    setValue({
      ...modata,
      [name]: processedValue.trim()
   
    });
    
  
    // setInputs((prevInputs) => ({ ...prevInputs, [name]: processedValue }));
    setErrors({ ...errors, [name]: processedValue.trim() ? "" : `${name} is required` });
  };
 
  useEffect(() => {
 
 
    setValue((prevInputs) => ({
      ...prevInputs,
      updateGuiUser: updateGuiUser,
    }));
 
  }, [updateGuiUser]);
  const handleClosePopup = () => {

     history('/ModifyLandLine');
          
     
  };
  const handleOkPopup = () => {
   setcomShowPopup(false);
  };
 
  useEffect(() => {
    fetchCircles();
    fetchCategory();
    fetchCategory1();
 
  }, [baseurlotp]);
 
  const handleCircleChange = (event) => {
    let selectedCircleId = event.target.value;
    setSelectedCircle(selectedCircleId);
 
    setValue((inputs) => ({
      ...inputs,
      circleId: selectedCircleId
    }));
 
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: value.trim() ? "" : `${name} is required` });
  };
 
 
 
  // category  api //
 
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
    const selectedCategoryId = event.target.value;
    const { name, value } = event.target;
  
    setSelectedCategory(selectedCategoryId);
    console.log("category " + selectedCategoryId);
  
    setValue((inputs) => ({
      ...inputs,
      categoryId: value
    }));
  
    setErrors((errors) => ({
      ...errors,
      [name]: value.trim() ? "" : `${name} is required`
    }));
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

    //   // Circles API //
 
      const fetchCircles = async () => {
        const OPTIONS = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        };
        try {
            const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsid}`, OPTIONS);
            const data = await response.json();
            
            if (response.ok) {
                setCircles(data.data);
            } else {
                setCircles([]);
            }console.log(mastercategory);
 
        } catch (error) {
            setCircles([]);
            console.error('Error fetching circles:', error);
        }
    };   
    useEffect(() => {
      fetchCircles();
    }, [baseurlotp]);

 
  return (
 <>
    <h4 className='mt-3' >Modify Landline</h4>
    <div className='card  me-3 mb-3 ' style={{ backgroundColor: 'lightgray' }} >
     
      <form onSubmit={handleSubmit}>
      
          <div className='row m-2 mt-3'>
            <label className="col-4 form-label">
              Category<span style={{ color: '#fc692a' }}>*</span>
              <select
                className="form-select"
                required
                disabled = {showPopup || showPopup2 || compopup}
                id="categoryDropdown"
                onChange={handleCategoryChange}
                name="categoryId"
                value={modata.categoryId}  // Corrected value property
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
                {errors.categoryId}</p> : ''}
            </label>
            <label className='form-label col-4'>Retailer Commission (%) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                required
                disabled = {showPopup || showPopup2 || compopup}
                name='retailerCommission'
                onChange={handleChange}
                value={modata.retailerCommission}
                placeholder="Enter Retailer Commission" >
              </input>
            </label>
            {/* <label className='form-label col-4'>CESS (%) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                name='cess'
                required
                disabled = {showPopup || showPopup2}
                onChange={handleChange}
                value={modata.cess}
                placeholder="Enter CESS" >
              </input>
              
            </label> */}
                <label className='form-label col-4' htmlFor="SellerDropdown">Seller Level <span style={{ color: '#fc692a' }}>*</span>
              <select className='form-select'
                onChange={HandleSeller}
                name='sellerLevel'
                required
                disabled = {showPopup || showPopup2 || compopup}
                value={modata.sellerLevel}>
                <option value="">Select Seller</option>
                <option value="1">Franchise</option>
                <option value="2">Sub-Franchise</option>
                <option value="3">Retailer</option>
              </select>
            </label>
          </div>
          <div className='row m-2 mt-3'>
            <label className='form-label col-4'>Sub-Franchise Commission (%) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                required
                disabled = {showPopup || showPopup2 || compopup}
                onChange={handleChange}
                name='subFraCommission'
                value={modata.subFraCommission}
                placeholder="Enter Sub-Franchise Commission" ></input>
            </label>
            <label className='form-label col-4'>Franchise Commission (%) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                required
                disabled = {showPopup || showPopup2 || compopup}
                name='fraCommission'
                onChange={handleChange}
                value={modata.fraCommission}
                placeholder="Enter Franchise Commission">
              </input>
            </label>
            <label className='form-label col-4'>TDS (%)<span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                required
                disabled = {showPopup || showPopup2 || compopup}
                name='tdsAmount'
                onChange={handleChange}
                value={modata.tdsAmount}
                placeholder="Enter TDS Amount" >
              </input>
            </label>
          </div>
          <div className='row m-2 mt-3'>
          
            <label className='form-label col-4' htmlFor="circleDropdown">
              Circle Id<span style={{ color: '#fc692a' }}>*</span>
              <select
                className='form-select'
                id='circleDropdown'
                required
                disabled = {showPopup || showPopup2 || compopup}
                onChange={handleCircleChange}
                name='circleId'
             
                value={modata.circleId}
              >
                <option value="">Select Circle</option>
                {Array.isArray(circles) && circles.map((circle) => (
                  <option key={circle.circleId} value={circle.circleId}>
                    {circle.circleName}
                  </option>
                ))}
              </select>
              {errors.circleId ? <p style={{ color: "#fc692a" }}>
                {"Circle Id is required"}</p> : ''}
            </label>
     
            <label className='form-label col-4'>From Amount (₹) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                name='fromAmount'
                required
                disabled = {showPopup || showPopup2 || compopup}
                onChange={handleChange}
                value={modata.fromAmount}
                placeholder="Enter From Amount" >
              </input>
              
            </label>
            <label className='form-label col-4'>To Amount (₹) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                name='toAmount'
                required
                disabled = {showPopup || showPopup2 || compopup}
                onChange={handleChange}
                value={modata.toAmount}
                placeholder="Enter To Amount" >
              </input>
              
            </label>
            </div>
            <div className='row m-2 mt-3'>
        
            <label className='form-label col-4'>Actual Amount (₹) <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="tel"
                name='commissionAmount'
                required
                disabled = {showPopup || showPopup2 || compopup}
                onChange={handleChange}
                value={modata.commissionAmount}
                placeholder="Enter To Amount" >
              </input>
              
            </label>
            
            <button
                    style={{ backgroundColor: "#fc692a" }}
       className="col-1  buton btn text-white m-5 mt-4 ms-2 me-0 "
                disabled = {showPopup || showPopup2}
            type='submit'>Submit</button>

 <button
                style={{ backgroundColor: "#fc692a" }}
       className="col-1  buton btn text-white m-5 mt-4 ms-2 me-0 "
  
       disabled={showPopup || showPopup2}
                onClick={handledelete}
              
              >
                Delete
              </button>

          </div>
          
        </form>
      {showPopup && (
          <div className="popup ">
            <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              <p>{modifycommission1}</p>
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
        {compopup && (
            <div className="popup ">
              <div
                className="popup-content  d-flex justify-content-center align-items-center"
                style={{
                  boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #fc692a",
                }}
              >
                <p>Commission Should be lessThan 100%</p>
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
    </>
 
  )
}
 

export default Landlineedit;
