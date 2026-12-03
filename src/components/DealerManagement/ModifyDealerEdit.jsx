import React, { useState, useEffect } from "react";
import "../DealerManagement/CreateDealer.css";
import {getDealerUrl , getbaseurlotp } from "../../ConfigLoader"
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import MessagePopup from "../common/MessagePopup";

 
const CreateDealer = () => {
 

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
 
 
const ResendOtp = (event) => {
event.preventDefault(); // Prevent default form submission behavior
setOtppop(false);
setTimerActive(true);
setmessage("");
setOtp("");
setSeconds(60);
handleSubmit(event); // Pass the event object to handleSubmit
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
 
 
const handleOtpClosePopup = (e) => {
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
const handleCancelPopup = () => {
  setOtp("");
  setShowPopup(false);
  setmessage("");
  window.location.reload();
};
 

  /// Tax Type api //
 

  const handleCloseOtpPopup = (e) => {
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
  const handleClosePopup = () => {
    if (dealercreated1 == 200) {
      history('/ModifyDealer');
    } else {
      setShowPopup(false);
    }
 
  };
 
 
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
      updatedBy: '',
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
      updatedBy: updated_by,
    }));
 
  }, [updated_by]); 
  console.log(updated_by);
  const resetDatas = () => {
    setAlertPopupMsg("Data-modified Successfully");
    setAlertPopupType("success");
    setShowAlertPopup(true);
    history('/ModifyDealer');
 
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
 
const handleTDSChange = () => {

}
const handletdsCategoryChange = () => {
  
}

const handleGstnumChange = async (event) => {
  const { name, value } = event.target;
  let processedValue = value.trim().toUpperCase();

  processedValue = processedValue.replace(/[^A-Z0-9]/g, "");

  processedValue = processedValue.slice(0, 15);

  

  setValue({
    ...value,
    [name]: processedValue,
  });

 const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

setErrors((prev) => ({
  ...prev,
  [name]:
    processedValue.length < 1
      ? panRegex.test(processedValue)
        ? ""
        : "Invalid GST Number format"
      : ""
}));

};
const handleFileChange = () => {
  
}
const handleDateChange = () => {
  
}


 
  return (
 
    <div className="container ">
         <div className="head mt-3 ">
          <h3>Modify Dealer</h3>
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
                  disabled={showPopup || showOtpPopup }
                  required
                  placeholder="Enter Dealer id"
                  value={modData.dealerId}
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
                  disabled={showPopup || showOtpPopup }
                  readOnly
                  placeholder="Enter Agent code"
                  value={modData.dealerCode}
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
                  disabled={showPopup || showOtpPopup }
                  value={modData.mobile}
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
                  disabled={showPopup || showOtpPopup }
                  value={modData.ctopupMsisdn}
                />
 
              </label>
 
              <label
                htmlFor="circleDropdown"
                className="col-sm col-md col-lg col-xl col-xxl form-label"
 
              >
                Circle
                <select 
                  className="form-select"
                  id="circleDropdown"
                  onChange={handleCircleChange}
                  required
               
                  disabled 
                  name="circleId"
                  value={modData.circleId}>
                  <option value="">select circle</option>
                  {circles.map((circle) => (
                    <option key={circle.circleId} value={circle.circleId}>
                      {circle.circleName}
                    </option>
                  ))}
                </select>
              </label>
              <label
                className="col-sm col-md col-lg col-xl col-xxl form-label"
                htmlFor="nameDropdown"
              >
               SSA<span style={{ color: '#fc692a' }}>*</span>
                <select 
                  className="form-select"
                  required
                  id="nameDropdown"
                 
                  name="ssaId"
                  disabled
                  value={modData.ssaId}
                  onChange={handleSsaChange}
                >
                  {ssas.map((ssa) => (
                    <option key={ssa.ssaId} value={ssa.ssaId}>
                      {ssa.ssaName}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="row m-2">
              <label className="col-4 form-label">
                Category:<span style={{ color: '#fc692a' }}>*</span>
 
                <select
                  className="form-select"
                  required
                  id="categoryDropdown"
                  onChange={handleCategoryChange}
                  disabled={showPopup || showOtpPopup }
                  name="category"
                   readOnly
                  value={modData.category}
 
                >
                  {category.map((categoryItem) => ( // Use category instead of setCategory
                    <option
                      key={categoryItem.category_id} // Use categoryItem instead of category
                      value={categoryItem.category_id} // Use categoryItem instead of category
                    >
                      {categoryItem.categoryShortName}
                    </option>
                  ))}
                </select>
              </label>
                 <label className="col-4 form-label ">
                 Dealer Type
              <select 
                  className="form-select"
                  id="DealertypeDropdown"
                  onChange={handleDelertypechange}
                  required
                  disabled 
                  name="dealerType"
                  value={modData.dealerType}>
                  <option value="">select circle</option>
                    {dealerType.map((dealer) => (
                    <option
                      key={dealer.dealerLevelTypeId}
                      value={dealer.dealerLevelTypeId}
                    >
                      {dealer.dealearTypeName}
                    </option>
                  ))}
                </select>
                          </label>
              <label className="col-4 form-label ">
                First Name
                <br />
                <input
                  className="form-input "
                  type="text "
                  disabled={showPopup || showOtpPopup }
                  onChange={handleChange1}
                  
                  name="firstName"
                  required
                  placeholder= "Enter First Name"
                 
                  value={modData.firstName}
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
                  disabled={showPopup || showOtpPopup }
                  value={modData.lastName}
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
                  disabled={showPopup || showOtpPopup }
                  name="houseNumber"
                  placeholder=" Enter House-Num"
                  value={modData.houseNumber}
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
                  disabled={showPopup || showOtpPopup }
                  onChange={handleChange}
                  placeholder=" Enter Address"
                  value={modData.address}
                />
              </label>
            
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
                  disabled={showPopup || showOtpPopup }
                  placeholder=" Enter Pincode"
                  value={modData.pincode}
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
                  value={modData.dob}
                  disabled={showPopup || showOtpPopup }
                  onChange={handleChange}
                  placeholder=" Enter  DOB (DD-MM-YY)"
                  max={formattedEighteenYearsAgo}
                />
 
                {errors.dob ? <p style={{ color: "#fc692a" }}>
                  {errors.dob}</p> : ''}
              </label>

              
              <label className="col-4 form-label">
               Pan Number<span style={{ color: '#fc692a' }}>*</span>
              
                <input className="form-input col-4"
                type="text"
                name="panId"
                maxLength={10}
                required
                disabled={showPopup || showOtpPopup }
                minLength={10}
                value={modData.panId}
                
                onChange={handleChange}
                placeholder=" Enter Pan Number"/>
                {errors.panId ? <p style={{ color: "#fc692a" }}>
                  {"PanId is Mandatory"} </p> : ''}
              </label>
      


            </div>
            <div className="row m-2">
 
                <label className="col-4 form-label">
               Aadhar Number<span style={{ color: '#fc692a' }}>*</span>
              
                <input className="form-input col-4"
                type="tel"
                name="aadhaarId"
                maxLength={12}
                minLength={12}
                required
                onChange={handleChange}
                value={modData.aadhaarId}
                disabled={showPopup || showOtpPopup }
                placeholder=" Enter Aadhar Number"/>
                {errors.aadhaarId ? <p style={{ color: "#fc692a" }}>
                  {"AadhaarId is Mandatory"} </p> : ''}
              </label>

   <label className="col-4 form-label ">
                GST Number
                <br />
                <input
                  className=" form-input  "
                  type="tel"
                  name="gstNumber"
                  value={modData.gstNumber}
                  disabled={showPopup}
                  onChange={handleGstnumChange}
                  placeholder=" Enter GST Number"
                  pattern="^[0-9]+$|^[^\s]+$"
                  maxLength={15}
                  minLength={15}
                />
                {errors.gstNumber ? <p style={{ color: "#fc692a" }}>
                {"GST Number is Mandatory"} </p> : ''}
              </label>

              
                        <label className="col-4 form-label">
  TDS Category<span style={{ color: '#fc692a' }}>*</span>
  <select
    className="form-select"
    name="tdsCategory"
    disabled
    onChange={handleChange1}
    value={modData.tdsCategory || ""}
  >
    <option value="">Select TDS Category</option>
    <option value="1">With Pan </option>
    <option value="2">Without Pan</option>
    <option value="3">Pan With Special Category</option> 
  </select>
</label>
      
 
            </div>

              <div className="row m-2">

                  
          <label className="col-4 form-label">
  TDS (%)<span style={{ color: '#fc692a' }}>*</span>

  <input
    className="form-control"
    type="text"
    name="tds"
    value={modData.tds}
    onChange={handleChange1}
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
    onChange={handleFileChange}
    disabled
    accept=".csv,.txt,.xlsx"
  />

  {errors.franchiseFile && (
    <p style={{ color: "#fc692a" }}>
      {errors.franchiseFile}
    </p>
  )}

 
</label>
     <label className="col-4 form-label">
  Start Date
  <span style={{ color: '#fc692a' }}>*</span>

  <input
    className="form-input"
    type="date"
    name="panFromDate"
    onChange={handleChange1}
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
    onChange={handleChange1}
    disabled
  />

  {errors.panToDate && (
    <p style={{ color: "#fc692a" }}>
      {errors.panToDate}
    </p>
  )}
</label>
               
 
                </div>
            <div className="row me-5">
              <div className=" col me-5 d-flex justify-content-end">
                <button
                  style={{ backgroundColor: "#fc692a" }}
                  className=" buton btn text-white my-2 me-4"
                  type="submit"
                  disabled={showPopup || showOtpPopup }
                >
                  Apply
                </button>
                
                {/* <button
            onClick={resetData}
 
            style={{ backgroundColor: "#fc692a " }}
 
            className=" buton btn text-white my-2 me-5 "
 
            type="submit"
 
          >
 
           Cancel
 
 
          </button> */}
  
          
              </div>
            </div>
          </section>
        </form>
      
        {showOtpPopup && (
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
                    onClick={handleCloseOtpPopup}
                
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
            {showPopup && (
                <div className="popup ">
                  <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                    <p>{dealercreated}</p>
                    <button
                      className='border-0 rounded text-white m-3 '
                      onClick={handleClosePopup}>OK</button>
                  </div>
                </div>
              )}
      <MessagePopup show={showAlertPopup} message={alertPopupMsg} type={alertPopupType} onClose={() => setShowAlertPopup(false)} />
    </div>
  );
  
};
  
export default CreateDealer;