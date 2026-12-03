import React, { useState, useEffect } from "react";
import "../DealerManagement/CreateDealer.css";
import {getDealerUrl , getbaseurlotp } from "../../ConfigLoader"
import { json, useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import MessagePopup from "../common/MessagePopup";
const Searchdealeredit = () => {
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

  const location = useLocation();
  const { apiData } = location.state;
  const mod = apiData.data
  const history = useNavigate();
console.log("Mod: " + JSON.stringify(mod));

 
  const [selectedCircle1, setSelectedCircle1] = useState("");
  const [selectedCircle2, setSelectedCircle2] = useState("");
  const [circleOptions2, setCircleOptions2] = useState([]);
  const [circles, setCircles] = useState([]);
  const [selectedCircle, setSelectedCircle] = useState("");
  const [ssas, setSsas] = useState([]);
  const usermsdin = localStorage.getItem("mssdin");
  const cleanedPhoneNumber = usermsdin.replace(/"/g, "");
  const [showPopup, setShowPopup] = useState(false);
  const [dealercreated, setDealercreated] = useState("");
  const [dealercreated1, setDealercreated1] = useState("");
  const [selectedSsa, setSelectedSsa] = useState("");
  const [selectedCircleData, setSelectedCircleData] = useState({});
  const [taxtype, setTaxtype] = useState([]);
  const [selectedTaxtype, setSelectedTaxtype] = useState("");
  const [selectedName, setSelectedName] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [formSetup, setFormSetup] = useState(0);
  const [modData, setValue] = useState(mod);
  const [category, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedDealertype, setselectedDealertype] = useState("");
  const [errors, setErrors] = useState("");
 
  const [message, setmessage] = useState("");
 
 
  const userupdated_by = localStorage.getItem('username');
  const updated_by = userupdated_by.replace(/"/g, '');
  console.log(updated_by)
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const mobileNumber = usermsdin.replace(/"/g, "");
const [otpmessage, setOtpMessage] = useState("");
const last4Digits = mobileNumber.slice(-4);
const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
const [otp, setOtp] = useState("");
const [otppop, setOtppop] = useState(false);
 
// Timer State ///
 
const [timerActive, setTimerActive] = useState(false);
const [seconds, setSeconds] = useState(60); // 3 minutes in seconds
 
var timerId = "" ;
useEffect(() => {
if (timerActive && seconds > 0) {
    timerId = setInterval(() => {
     setSeconds((prevSeconds) => prevSeconds - 1);
   }, 1000);
   return () => clearInterval(timerId);
} else {
   setTimerActive(false);
}
}, [timerActive, seconds]);
 
 

 


  /// Tax Type api //
 

  
 
 
  useEffect(() => {
    fetchCategory();
 
  }, [baseurlotp]);
 
  // Category api //
 
  const fetchCategory = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/getCategory`);
      const data1 = await response.json();
      setCategory(data1.data);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
 
  };
 
  // Modify Dealer API //
 
  const handleSubmit = async (event) => {
    event.preventDefault();
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Modifydealer"})
    };
    try {
   const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      console.log(data);
      setOtpMessage(data.message);
 
      if (data.status == 200) {
        setShowOtpPopup(true);
        setTimerActive(true);
        setSeconds(60);
        setOtp("");
      
      
      }   else {
        setOtp("");
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
 
  };
 
  useEffect(() => {
    fetchCircles();
    fetchSsas1();
    fetchDealerType();
  }, [baseurlotp]);
  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    try {
       const response = await fetch(`${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`, OPTIONS);
      const data = await response.json();
      console.log(data);
      setOtpMessage(data.message);
 
      if (data.status == 200) {
        handleSubmit1();
        setShowOtpPopup(false);
        
     
        setOtpMessage(false);
 
      }     else {
        setShowPopup(false);
        setShowOtpPopup(true);
        setOtp("");
        setOtppop(true);
      
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
 
  // Circles api //
 
  const fetchCircles = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/circles`);
      const datacir = await response.json();
      
      setCircles(datacir);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
 
  // Ssa API //
  const fetchSsas1 = async () => {
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/ssas?circleId=${modData.circleId}`
      );
      const datassa = await response.json();
      setSsas(datassa.data);
    } catch (error) {
      console.error("Error fetching ssas:", error);
    }
 
  };
  const fetchSsas = async (selectedCircle) => {
 
    try {
      const response = await fetch(
        `${baseurlotp}/ctopup/ssas?circleId=${selectedCircle}`
      );
      const datassa = await response.json();
      setSsas(datassa.data);
    } catch (error) {
      console.error("Error fetching ssas:", error);
 
    }
 
  };
 
  console.log(ssas);
  const handleCircleChange = (event) => {
    const selectedCircleId = event.target.value;
    setValue((prevData) => ({
      ...prevData,
      circleId: selectedCircleId,
      ssaId: modData.ssaId
 
    }));
 
    setSelectedCircle(selectedCircleId);
    // Fetch and update the ssas based on the selected circle
    fetchSsas(selectedCircleId);
    // Reset selected SSA when circle changes
    setSelectedSsa("");
 
  };
 
  console.log(selectedCircle);
  const handleSsaChange = (event) => {
    const selectedSsaId = event.target.value;
    setValue((prevData) => ({
      ...prevData,
      ssaId: selectedSsaId,
 
    }));
    setSelectedSsa(selectedSsaId);
 
  };
 
  const resetData = () => {
 
    setValue({
 
      dealerId: "",
      dealerCode: "",
      updated_by: '',
      ctopupMsisdn: "",
      secondName: "",
      firstName: "",
      lastName: "",
      houseNumber: "",
      email: "",
      iccidNumber: "",
      mobile: "",
      dob: "",
      franchise_id: "",
      subFranchiseId: "",
      address: "",
      pincode: "",
      dealerType: "",
      status: "",
      btsName: "",
      btsTypeId: "",
      btsId: "",
      circleId: "",
      ssaId: "",
      category: "",
      documentProof: "",   
      documentId: "",
      aadhaarId:"",
      panId:"",
    })
 
  }
 
 
 
  useEffect(() => {
 
    // Update the src_msisdn field in the inputs state whenever msisdn changes
 
    setValue((prevInputs) => ({
      ...prevInputs,
      updated_by: updated_by,
    }));
 
  }, [updated_by]); // Dependency array includes msisdn variable
  console.log(updated_by); // Log the msisdn value
  const resetDatas = () => {
    setAlertPopupMsg("Data-modified Successfully");
    setAlertPopupType("success");
    setShowAlertPopup(true);
    history('/Searchdealer');
 
  }

  // console.log("formSetup1: " + formSetup);
 
  const handleCategoryChange = (event) => {
    let selectedCategoryId = event.target.value;
    setSelectedCategory(selectedCategoryId);
    setValue((value) => ({
      ...value,
      category: selectedCategoryId
 
 
    }));
 
  };
 
  // Date and  Past   18 YEARS  //
 
  const currentDate = new Date();
  const eighteenYearsAgo = new Date(
    currentDate.getFullYear() - 18,
    currentDate.getMonth(),
    currentDate.getDate()
  );
 
  const formattedEighteenYearsAgo = `${eighteenYearsAgo.getFullYear()}-${(
    eighteenYearsAgo.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${eighteenYearsAgo
      .getDate()
      .toString()
      .padStart(2, "0")}`
      const handleChange1 = (event) => {
        const { name, value, type } = event.target;
        let processedValue = value;
      
        if (name === "firstName") {
          // Replace non-alphabetic characters with an empty string
          processedValue = value.replace(/[^a-zA-Z]/g, "");
        } else if (name === "lastName") {
          // Replace non-alphabetic characters with an empty string
          processedValue = value.replace(/[^a-zA-Z]/g, "");
        } 
      
        setValue((prevInputs) => ({
          ...prevInputs,
          [name]: processedValue.trim()
        }));
      
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: processedValue.trimStart() ? "" : `${name.charAt(0).toUpperCase() + name.slice(1)} is required`,
        }));
      };
      

 
  const handleChange = (event) => {
    const name = event.target.name;
    let value = event.target.value;
    const type = event.target.type; // Corrected from event.target.value to event.target.type
    let processedValue = value;
    setValue((prevValues) => ({ ...prevValues, [name]: processedValue.trim() }));
    // Handle different input types
  
    if (type === "tel") {
      processedValue = value.replace(/\D/g, ""); // Remove non-digit characters
      // Limit the input length based on the input type
      if (type === "tel") {
        processedValue = processedValue.slice(0, 15); // Limit to 15 characters for telephone
      } else if (name === "pincode" && type === 'tel') {
        processedValue = value.replace(/\D/g, "");
        processedValue = processedValue.slice(0, 5); // Limit to 6 characters for pincode
      }
  
    }
 
    // Update state based on the input name
 
  };
  const handleSubmit1 = async () => {
    console.log(modData);
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(modData),
    };
  
    try {
      const response = await fetch(
        `${DealerUrl}/ctopup-dealer-api/updateDealer`,
        OPTIONS
      )
  
      const data1 = await response.json();
      console.log(data1);
      setDealercreated1(data1.status);
  
      if (data1.status == 200) {
     
        setShowPopup(true);
        setDealercreated(data1.message);
      } else {
        setShowPopup(true);
        setDealercreated(data1.message || "An error occurred.");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setShowPopup(true);
      setDealercreated("An error occurred while processing your request.");
    }
  };


  const [dealerType, setDealerType] = useState([]);
    const fetchDealerType = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/dealerType`);
      const datadl = await response.json();
         console.log("Dealer Type 334"+datadl);
      setDealerType(datadl.data);
      console.log(dealerType);
    } catch (error) {
      console.error("Error fetching dealer types:", error);
    }
  };
  const handleDelertypechange = (event) => {
    let selectedDealertype = event.target.value;
    setselectedDealertype(selectedDealertype);
    setValue((value) => ({
      ...value,
      dealerType: selectedDealertype
 
 
    }));
 
  };
 


  
  return (
 
    <div className="container ">
         <div className="head mt-3 ">
          <h3>Dealer Profile</h3>
        </div>
      
     
        <form className=" m-2" onSubmit={handleSubmit} >
          <section className="card " style={{ backgroundColor: 'lightgray', marginLeft: '-10px' }} >
            <div className="row m-2 ">
              <label className="col-sm col-md col-lg col-xl col-xxl form-label  ">
                Dealer-Id
                <br />
                <input
                  className="form-input"
                  type="text"
                  onChange={handleChange}
                  readOnly
                  name="dealerId"
                  disabled
                  required
                  placeholder="Enter Dealer id"
                  value={modData.dealerData.dealerData.dealerId}
                />
              </label>
              <label className="col-sm col-md col-lg col-xl col-xxl form-label">
                Dealer-Code
                <br />
                <input
                  className="form-input "
                  name="dealerCode"
                  type="text"
                  required
                  onChange={handleChange}
                  disabled
                  readOnly
                  placeholder="Enter Agent code"
                  value={modData.dealerData.dealerData.dealerCode}
                />
              </label>
              <label className="col-4 form-label">
                Contact Number (M)
                <br />
                <input
                  className="  form-input"
                  type="tel"
                  required
                  name="mobile"
                  onChange={handleChange}
                  placeholder=" Enter Contact Number (Mobile)"
                  pattern="[0-9]*"
                  maxLength={10}
                  minLength={10}
                  disabled
                  value={modData.dealerData.dealerData.mobile}
                />
                {errors.mobile ? <p style={{ color: "#fc692a" }}>
                  {errors.mobile}</p> : ''}
 
              </label>
              {/* <label className="col-4  form-label">
                Document Number
                <br />
                <input
                  className="form-input"
                  required
                  type="text"
                  onChange={handleChange}
                  disabled = {showOtpPopup}
                  name="documentId"
                  placeholder=" ENTER  Document Number"
                  value={modData.documentId}
                />
              </label> */}
 
              {/* <label className="col-sm col-md col-lg col-xl col-xxl form-label">
                  Status
                  <select className="form-select" name="status" value={value.status}>
                <option value="1">Active</option>
                    <option value="2">IN-Active</option>
                  </select>
                </label> */}
            </div>
            <div className="row mx-2 ">
{/*  
              <label className="col-sm col-md col-lg col-xl col-xxl form-label">
 
                Tax-Type
 
                <select className="form-select" name="tax_id"
                  required
                  onChange={handleTaxtypeChange}
                  disabled = {showOtpPopup}
                  value={modData.tax_id}
                >
                  <option value="">select Tax-type</option>
                  {taxtype.map((taxtype1) => (
                    <option key={taxtype1.tax_id} value={taxtype1.tax_id}>
                      {taxtype1.tax_config_name}
                    </option>
                  ))}
                </select>
              </label> */}
              
              
              <label className="col-4 form-label">
                C-Topup msisdn
                <br />
                <input
                  className="  form-input"
                  type="tel"
                  name="ctopupMsisdn"
                  readOnly
                  placeholder=" Enter Contact Number (Mobile)"
                  required
                  pattern="[0-9]*"
                  minLength={10}
                  maxLength={10}
                  disabled
                  value={modData.dealerData.dealerData.ctopupMsisdn}
                />
 
              </label>
 
              <label
                htmlFor="circleDropdown"
                className="col-sm col-md col-lg col-xl col-xxl form-label"
 
              >
                Circle
                  <input
                  className="  form-input"
                  type="tel"
                  name="dealerCircle"
                  readOnly
                  placeholder=" Enter dealer Circle  "
                  required
              
                  disabled
                  value={modData.dealerCircle}
                />
               
              </label>
              <label
                className="col-sm col-md col-lg col-xl col-xxl form-label"
                htmlFor="nameDropdown"
              >
               SSA
                <input
                  className="  form-input"
                  type="tel"
                  name="dealerSSA"
                  readOnly
                  placeholder=" Enter dealer SSA "
                  required
              
                  disabled
                  value={modData.dealerSSA}
                />
               
              </label>
            </div>
            <div className="row m-2">
              <label className="col-4 form-label">
                Category
    <input
                  className="  form-input"
                  type="tel"
                  name="dealerCategory"
                  readOnly
                  placeholder=" Enter dealer Category   "
                  required
              
                  disabled
                  value={modData.dealerCategory}
                />
               
              </label>
                 <label className="col-4 form-label ">
                 Dealer Type

               <input
                  className="  form-input"
                  type="tel"
                  name="dealerType"
                  readOnly
                  placeholder=" Enter  dealer Type   "
                  required
              
                  disabled
                  value={modData.dealerType}
                />
                          </label>
              <label className="col-4 form-label ">
                First Name
                <br />
                <input
                  className="form-input "
                  type="text "
                  disabled
                  onChange={handleChange1}
                  
                  name="firstName"
                  required
                  placeholder= "Enter First Name"
                 
                  value={modData.dealerData.dealerData.firstName}
                  pattern="[A-Za-z]+"
                  title="Only alphabetic characters are allowed"
 
                />
              </label>
   
            </div>
            <div className="row m-2 ">
                        <label className=" col-4 form-label ">
                Last Name
                <br />
                <input
                  className=" form-input  "
                  type="text"
                  onChange={handleChange1}
                  name="lastName"
                  required
                  placeholder=" Enter Last Name"
                  disabled
                  value={modData.dealerData.dealerData.lastName}
                  pattern="[A-Za-z]+"
                  title="Only alphabetic characters are allowed"
 
                />
              </label>
              <label className="col-4  form-label">
                House-Number
                <br />
                <input
                  className=" form-input "
                  type="text"
                  required
                  onChange={handleChange}
                  disabled
                  name="houseNumber"
                  placeholder=" Enter House-Num"
                  value={modData.dealerData.dealerData.houseNumber}
                />
              </label>
              <label className="col-4 form-label">
                Address
                <br />
                <input
                  className=" form-input  "
                  type="text"
                  name="address"
                  required
                   disabled
                  onChange={handleChange}
                  placeholder=" Enter Address"
                  value={modData.dealerData.dealerData.address}
                />
              </label>
               </div>
             <div className="row m-2">
              <label className="col-4 form-label ">
                Pincode
                <br />
                <input
                  className="form-input "
                  type="tel"
                  onChange={handleChange}
                  name="pincode"
                  required
                  pattern="[0-9]*"
                  minLength={6}
                  maxLength={6}
                   disabled
                  placeholder=" Enter Pincode"
                  value={modData.dealerData.dealerData.pincode}
                />
              </label>
              <label className="col-4 form-label">
                Dob (dd-mm-yy)
                <br />
                <input
                  className=" form-input "
                  type="date"
                  name="dob"
                  required
                  value={modData.dealerData.dealerData.dob}
                   disabled
                  onChange={handleChange}
                  placeholder=" Enter  DOB (DD-MM-YY)"
                  max={formattedEighteenYearsAgo}
                />
 
                {errors.dob ? <p style={{ color: "#fc692a" }}>
                  {errors.dob}</p> : ''}
              </label>
              <label className="col-4 form-label">
               Pan Number
              
                <input className="form-input col-4"
                type="text"
                name="panId"
                maxLength={10}
                required
                 disabled
                minLength={10}
                value={modData.dealerData.dealerData.panId}
                
                onChange={handleChange}
                placeholder=" Enter Pan Number"/>
                {errors.panId ? <p style={{ color: "#fc692a" }}>
                  {"PanId is Mandatory"} </p> : ''}
              </label>
              </div>
               <div className="row m-2">
              <label className="col-4 form-label">
               Aadhar Number
              
                <input className="form-input col-4"
                type="tel"
                name="aadhaarId"
                maxLength={12}
                minLength={12}
                required
                onChange={handleChange}
                value={modData.dealerData.dealerData.aadhaarId}
                disabled
                placeholder=" Enter Aadhar Number"/>
                {errors.aadhaarId ? <p style={{ color: "#fc692a" }}>
                  {"AadhaarId is Mandatory"} </p> : ''}
              </label>
               <label className="col-4 form-label">
               Created Date 
              
                <input className="form-input col-4"
                type="tel"
                name="Cdt"
                
                required
                onChange={handleChange}
                value={modData.dealerData.dealerData.cdt}
                disabled
                placeholder=" Enter cdt Number"/>
                {errors.aadhaarId ? <p style={{ color: "#fc692a" }}>
                  {"cdt is Mandatory"} </p> : ''}
              </label>
                <label className="col-4 form-label">
             Modified Date
              
                <input className="form-input col-4"
                type="tel"
                name="Created By"               
                required
                onChange={handleChange}
                value={modData.dealerData.dealerData.mdt}
                disabled
                placeholder=" Enter mdt Number"/>
              
              </label>
              </div>
           
            <div className="row m-2">
 
            <label className=" col-4 form-label ">
                C-topup Balance 
                <br />
                <input
                  className=" form-input  "
                  type="text"
                  onChange={handleChange1}
                  name="prepaidBalance"
                  required
                  placeholder=" Enter prepaidBalance"
                  disabled
                  value={modData.dealerData.WalletData.prepaidBalance}
                
 
                />
              </label>
              <label className="col-4  form-label">
                CBP Balance
                <br />
                <input
                  className=" form-input "
                  type="text"
                  required
                  onChange={handleChange}
                  disabled
                  name="cbpBalance"
                  placeholder=" Enter cbpBalance"
                  value={modData.dealerData.WalletData.cbpBalance}
                />
              </label>
          <label className="col-4  form-label">
               Dealer Status
                <br />
                <input
                  className=" form-input "
                  type="text"
                  required
                  onChange={handleChange}
                  disabled
                  name="cbpBalance"
                  placeholder=" Enter cbpBalance"
                  value={modData.dealerStatus}
                />
              </label>
              </div>
               <div className="row m-2">
   <label className="col-4 form-label">
               Created By
              
                <input className="form-input col-4"
                type="tel"
                name="Created By"               
                required
                onChange={handleChange}
                value={modData.dealerData.dealerData.createdBy}
                disabled
                placeholder=" Enter Created by"/>
              
              </label>
              <label className="col-4 form-label">
               Update By 
              
                <input className="form-input col-4"
                type="tel"
                name="updated By "               
                required
                onChange={handleChange}
                value={modData.dealerData.dealerData.updatedBy}
                disabled
                placeholder=" Enter updatedBy"/>
              
              </label>
               <label className="col-4 form-label ">
                GST Number
                <br />
                <input
                  className=" form-input  "
                  type="tel"
                  name="gstNumber"
                  value={modData.dealerData.dealerData.gstNumber}
                  disabled={showPopup}
                  onChange={handleChange}
                  placeholder=" Enter GST Number"
                  pattern="^[0-9]+$|^[^\s]+$"
                  maxLength={15}
                  minLength={15}
                />
                {errors.gstNumber ? <p style={{ color: "#fc692a" }}>
                {"GST Number is Mandatory"} </p> : ''}
              </label>
 </div>
            
              <div className="row m-2">
 
                  <label className="col-4 form-label">
  TDS Category<span style={{ color: '#fc692a' }}>*</span>
  <select
    className="form-select"
    name="tdsCategory"
    disabled
     onChange={handleChange}
    value={modData.dealerData.dealerData.tdsCategory || ""}
  >
    <option value="">Select TDS Category</option>
    <option value="1">With Pan </option>
    <option value="2">Without Pan</option>
    <option value="3">Pan With Special Category</option> 
  </select>
</label>
          
          <label className="col-4 form-label">
  TDS (%)<span style={{ color: '#fc692a' }}>*</span>

  <input
    className="form-control"
    type="text"
    name="tds"
    value={modData.dealerData.dealerData.tds}
    // onChange={handleTDSChange}
    disabled
    placeholder="Enter TDS %"
    maxLength={3}
  />

  {errors.tds && (
    <p style={{ color: "#fc692a" }}>
      TDS Value is required
    </p>
  )}
</label> 
              <label className="col-4 form-label">
  Upload File
  <span style={{ color: '#fc692a' }}>*</span>

  <input
    className="form-input"
    type="file"
    name="franchiseFile"
    // onChange={handleFileChange}
    disabled
    accept=".csv,.txt,.xlsx"
  />

  {errors.franchiseFile && (
    <p style={{ color: "#fc692a" }}>
      {errors.franchiseFile}
    </p>
  )}

 
</label>
 
            </div>

              <div className="row m-2">
  
     <label className="col-4 form-label">
  Start Date
  <span style={{ color: '#fc692a' }}>*</span>

  <input
    className="form-input"
    type="date"
    name="panFromDate"
    // onChange={handleDateChange}
    disabled
    value={modData.panFromDate}
  />

  {errors.panFromDate && (
    <p style={{ color: "#fc692a" }}>
      {errors.panFromDate}
    </p>
  )}
</label>

<label className="col-4 form-label">
  End Date
  <span style={{ color: '#fc692a' }}>*</span>

  <input
    className="form-input"
    type="date"
    name="panToDate"
    // onChange={handleDateChange}
    disabled
     min={modData.panFromDate} 
     value={modData.panToDate}
  />

  {errors.panToDate && (
    <p style={{ color: "#fc692a" }}>
      {errors.panToDate}
    </p>
  )}
</label>
               
 
                </div>
          </section>
        </form>
      
        
      <MessagePopup show={showAlertPopup} message={alertPopupMsg} type={alertPopupType} onClose={() => setShowAlertPopup(false)} />
    </div>
  );
  
};
  
export default Searchdealeredit;