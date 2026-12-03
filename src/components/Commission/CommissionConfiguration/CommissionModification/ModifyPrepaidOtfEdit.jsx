import { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
// import Baseurl, { baseurlotp, Plansurl, Userurl } from "../../../Baseurl";
import {getUserurl , getbaseurlotp , getPlansurl } from "../../../../ConfigLoader"; 
const  ModifyPrepaidOtfEdit = () => {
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
  const usermsdin = localStorage.getItem('mssdin');
  const update_gui_user = userupdated_by.replace(/"/g, '');
  const cleanedPhoneNumber = usermsdin.replace(/"/g, '');
  const [showPopup, setShowPopup] = useState("");
 const [Operation , setOperation] = useState("");
  const [otp, setOtp] = useState('');
  const [showPopup1, setShowPopup1] = useState(false);
  const [message,setmessage] = useState('');
  const [otpmessage, setOtpMessage] = useState('');
  const[showPopup2,setShowPopup2] = useState(false);
  const [modifycommission1, setModifycommission1] = useState("");
  const [circles, setCircles] = useState([]);
  const [selectedCircle, setSelectedCircle] = useState("");
  const [formValid, setFormValid] = useState(false);
  const [category1, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [mastercategory, setMastercategory] = useState([]);
  const [selectedmasterCategory, setSelectedMasterCategory] = useState("");
  const[modify,setModify] = useState("");
  const [errors, setErrors] = useState("");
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
  setShowPopup2(true);
  window.location.reload();
}
 
// Send Otp api  //
 
const fetchSendOtp = async (Operation) => {
  const OPTIONS = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: Operation}) 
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
 
     const [topic , setTopic] = useState("");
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


        if (Operation == "Modify_PrepaidOTF"){
    handleSubmit1();
      setShowPopup1(true);
       setShowPopup2(false);
      setOtp('');
      setOtpMessage(false);
      }
      else if (Operation == "DeleteprepaidOtf"){
   handledelete1();
      setShowPopup(true);
       setShowPopup2(false);
      setOtp('');
      setOtpMessage(false);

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
 
 
// Modify Prepaid FRC API //
 
  const handleSubmit = async (event) => {
    setOtppop("");
    setmessage("")
    setOperation("Modify_PrepaidOTF");
    setTimerActive(true);
    setSeconds(60);
    event.preventDefault();
    console.log(modata);
    console.log(update_gui_user)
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
      modata.circleId !== "" &&
      modata.master_category_id !== "" &&
      modata.sellerCommission !== "" &&
      modata.fraCommission !== "" &&
      modata.subCommission !== "" &&
      modata.tds !== "" &&
      modata.denomination !== ""
       && modata.categoryId !== ''&& modata.dtype !=="") {
        fetchSendOtp("Modify_PrepaidOTF");
  
    }
  
  };
 
 
 
  const handleSubmit1 = async () => {
  const OPTIONS = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(modata),
  };
 
   try {
    const response = await fetch(`${Plansurl}/ctopup-product-api/updateCommissionConfig`, OPTIONS);
  const data = await response.json();
    console.log(JSON.stringify(data)+"PREPAID FRC DATA");
    setModify(data.status);
   if (data.status == 200) {
    setModifycommission1(data.message);
    setShowPopup1(true);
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
    if (name == 'tds'){
      processedValue = value.replace(/[^0-9.]/g, ""); // Allow numbers and decimals
      const decimalIndex = processedValue.indexOf('.');
          if (decimalIndex !== 3) {
        // Allow only one decimal point
        const beforeDecimal = processedValue.slice(0, decimalIndex);
        const afterDecimal = processedValue.slice(decimalIndex + 1).replace(/\./g, '');
        processedValue = `${beforeDecimal}.${afterDecimal}`;
      }
    }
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
  
    setValue({
      ...modata,
      [name]: processedValue.trim()
   
    });
    
  
    // setInputs((prevInputs) => ({ ...prevInputs, [name]: processedValue }));
    setErrors({ ...errors, [name]: processedValue.trim() ? "" : `${name} is required` });
  };
 

 
  useEffect(() => {
 
    // Update the src_msisdn field in the inputs state whenever msisdn changes
 
    setValue((prevInputs) => ({
      ...prevInputs,
      update_gui_user: update_gui_user,
    }));
 
  }, [update_gui_user]);
  const handleClosePopup = () => {
 
    if (modify === 200) {
      window.location.href="ModifyPrepaidOtf";
          } else {
          setShowPopup1(false);
          setShowPopup(false);
          }
  };
 
  useEffect(() => {
    // fetchCircles();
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
    let selectedCategoryId = event.target.value;
    setSelectedCategory(selectedCategoryId);
    console.log(" category " + selectedCategoryId)
    setValue((inputs) => ({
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
    setValue((prevInputs) => ({
      ...prevInputs,
      masterCategoryId: value
    }));
    
    const { name } = event.target;
    setErrors({ ...errors, [name]: value.trim() ? "" : `${name} is required` });
  }
 
    //   // Circles API //
 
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

      const zoneid = localStorage.getItem("zoneid");
  let zoneId = "";

  if (zoneid) {
    zoneId = zoneid.replace(/"/g, "");
  }
  const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');

useEffect(() => {
  // Defensive: Only fetch if required values are present
  if (RoleId && zoneId && hrmsid) {
    if (RoleId === "1"   ) {
       fetchCircless();
     
    } else {
      fetchCircles();
    }
  } else {
    setCircles([]);
  }
}, [RoleId, zoneId, hrmsid , baseurlotp]);

 
    const handlecancel = () => {
window.location.href="/ModifyPrepaidOtfEdit";
    }
   const handledelete = async (event) => {
   setOtppop("");
    setmessage("")
    setOperation("DeleteprepaidOtf");
    setTimerActive(true);
    setSeconds(60);
    event.preventDefault();
    console.log(modata);
    console.log(update_gui_user)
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
      modata.circleId !== "" &&
      modata.masterCategoryId !== "" &&
      modata.sellerCommission !== "" &&
      modata.fraCommission !== "" &&
      modata.subCommission !== "" &&
      modata.tds !== "" &&
      modata.denomination !== ""
       && modata.categoryId !== '' && modata.dtype !=='') {
        
        fetchSendOtp("DeleteprepaidOtf");
     
 
 
    }
  
 }
   const handledelete1 = async () => {
  const OPTIONS = {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },

  };
 
   try {
    const response = await fetch(`${Plansurl}/ctopup-product-api/deleteCommissionConfig?commissionId=${modata.commissionId}`, OPTIONS);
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
    console.error("Error creating Prepaid Otf:", error);
  }
 }
  return (
 <>
    <h4 className="mt-3">Modify Prepaid OTF</h4>
    <div className='card me-3 ' style={{ backgroundColor: 'lightgray' }} >
    
      <form onSubmit={handleSubmit} className=' mt-2'>
        <div className='row m-2'>
          <label className='form-label col-4 '>Seller Commission<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
              // pattern="[0-9]*"
              name="sellerCommission" value={modata.sellerCommission}
              onChange={handleChange}
              disabled={showPopup1}
              placeholder="Enter Seller Commission"></input>
            {errors.sellerCommission ? <p style={{ color: "#fc692a" }}>
            {"Seller Commission is required"}
            </p> : ''}
              
              </label>
 
          <label className="col-4 form-label">
            Master Category<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="categoryDropdown"
              disabled={showPopup1}
              required
              onChange={handleMasterCategoryChange}
              name="categoryShortName"
              value={modata.masterCategoryId}  // Use value instead of inputs
            >
              <option value="">Select Master Category</option>
              {mastercategory.map((categoryItem1) => (
                <option
                  key={categoryItem1.category_id}
                  value={categoryItem1.category_id}
                >
                  {categoryItem1.categoryShortName}
                </option>
              ))}
            </select>
            {errors.master_category_id ? <p style={{ color: "#fc692a" }}>
            {"Master Category is required"}
            </p> : ''}
 
          </label>
          <label className="col-4 form-label">
            Category<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="categoryDropdown"
     
              disabled={showPopup1}
              onChange={handleCategoryChange}
              name="categoryId"
              value={modata.categoryId}  // Use value instead of inputs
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
            {errors.category_id ? <p style={{ color: "#fc692a" }}>
              {"Category is required"}
            </p> : ''}
 
          </label>
 
        </div>
        <div className='row m-2 mt-3'>
          <label className='form-label col-4'>SubFranchise Commission<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input'
             type="tel"              
              name="subCommission" value={modata.subCommission}
              onChange={handleChange}
              disabled={showPopup1}
              placeholder="Enter Sub Franchise Commission"></input>
            {errors.subCommission ? <p style={{ color: "#fc692a" }}>
            {"Sub Franchise Commission is required"}
            </p> : ''}
              </label>
          <label
            htmlFor="circleDropdown"
            className="col-sm col-md col-lg col-xl col-xxl form-label"
          >
            Select-Circle<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="circleDropdown"
              onChange={handleCircleChange}
              disabled
              name="circleId"
             
              value={modata.circleId}
            >
              <option value="">Select Circle </option> {/* Default option */}
                                {Array.isArray(circles) && circles.map((circle) => (
  <option key={circle.circleId} value={circle.circleId}>
    {circle.circleName}
  </option>
))}
            </select>
            {errors.circleId ? <p style={{ color: "#fc692a" }}>
            {"Circle Id is required"}
            </p> : ''}
          </label>
          <label className='form-label col-4'>Denomination<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
              pattern="[0-9]*"
              readOnly
              disabled={showPopup1}
              onChange={handleChange} name="denomination"
              value={modata.denomination} placeholder="Enter Denomination" ></input>
            {errors.denomination ? <p style={{ color: "#fc692a" }}>
            {"Denomination is required"}
            </p> : ''}
          </label>
          <label className='form-label col-4'>Franchise Commission<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
              name="fraCommission" value={modata.fraCommission}
              onChange={handleChange} 
              
              disabled={showPopup1}
              placeholder="Enter Franchise Commission"></input>
            {errors.fraCommission ? <p style={{ color: "#fc692a" }}>
            {"Franchise Commission is required"}
            </p> : ''}
          </label>
          <label className='form-label col-4'>TdsAmount<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
           pattern="^\d*\.?\d*$"
              name="tds"
                  disabled={showPopup2 || showPopup}
              value={modata.tds} onChange={handleChange}
              placeholder="Enter TdsAmount" ></input>
            {errors.tds ? <p style={{ color: "#fc692a" }}>
            {"Tds Amount is required"}
            </p> : ''}
          </label>
          <label className='form-label col-4'>D-Type<span style={{ color: '#fc692a' }}>*</span>
       <select className="form-select" 
                id="circleDropdown"
                onChange={handleChange}
                disabled
                name="dtype"
                value={modata.dtype} > 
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
       className="col-1  buton btn text-white m-5 mt-4 ms-0 me-0"
       type="submit"
          disabled={showPopup2 || showPopup}
     >
       Submit
     
     </button>


     <button

       style={{ backgroundColor: "#fc692a" }}
       className="col-1  buton btn text-white m-5 mt-4 ms-1"
       type="button"
       onClick={handlecancel}
            disabled={showPopup2 || showPopup}
     >
       Cancel
     </button>

  <div className="col-1 d-flex justify-content-end mt-4 me-5">
  <button
                style={{ backgroundColor: "#fc692a" }}
       className="  buton btn text-white m-5 mt-0 ms-2 me-0 float-right" 
       disabled={showPopup || showPopup2}
                onClick={handledelete}              
              >
                Delete
              </button>
        </div>
          </div>
      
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
 
    </div>
    </>
 
  )
}
 
export default ModifyPrepaidOtfEdit