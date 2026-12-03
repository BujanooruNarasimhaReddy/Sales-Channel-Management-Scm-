import React, { useState, useEffect } from "react";
// import Baseurl, { baseurlotp, DealerUrl, Userurl } from "../Baseurl";
import { useNavigate } from "react-router-dom";
import {getDealerUrl , getUserurl, getbaseurlotp  } from "../../ConfigLoader"
const CreateFranchise = () => {
    const [baseurlotp, setbaseurlotp] = useState("");
      const [DealerUrl, setDealerurl] = useState("");
       const [userUrl, setUserUrl] = useState("");
       const [configLoaded, setConfigLoaded] = useState(false);
      useEffect(() => {
    const fetchConfig = async () => {
      try {
        const otp = await getbaseurlotp();
        const user = await getUserurl();
        const dealer = await getDealerUrl();
        setbaseurlotp(otp);
        setUserUrl(user);
        setDealerurl(dealer);
        setConfigLoaded(true);
      } catch (error) {
        console.error("Error fetching config URLs:", error);
      }
    };
    fetchConfig();
  }, []);
  const nav = useNavigate();
  const currentDate = new Date();
  const eighteenYearsAgo = new Date(
    currentDate.getFullYear() - 18,
    currentDate.getMonth(),
    currentDate.getDate()
  );

  // Format the date as YYYY-MM-DD, which is the required format for the <input type="date"> element
  const formattedEighteenYearsAgo = `${eighteenYearsAgo.getFullYear()}-${(
    eighteenYearsAgo.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${eighteenYearsAgo
      .getDate()
      .toString()
      .padStart(2, "0")}`
const [selectedFile, setSelectedFile] = useState(null);
  const usercreatedBy = localStorage.getItem('username');
  const created_By = usercreatedBy.replace(/"/g, '');
  console.log(created_By)
  const hrmsid = localStorage.getItem('hrmsid');
  const hrmsId = hrmsid.replace(/"/g, '');
  const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');
  console.log("pavan"+RoleId);
  const usermsdin = localStorage.getItem("mssdin");
  const cleanedPhoneNumber = usermsdin.replace(/"/g, "");
  //  const [msisdnv , setMsisdn] = useState([]);
  const [message, setmessage] = useState("");
  const [circles, setCircles] = useState([]);
  const [ AadharAllow , setAadharAllow] = useState("");
    const [ PanAllow , setPanAllow] = useState("");
  const [dealerCreation, setDealerCreation] = useState("");
  const [circlein, setCirclein] = useState("");
    // const [loading, setloading] = useState(false);
  const [cancel, setCancel] = useState("");
  const [selectedCircle, setSelectedCircle] = useState("");
  const [showPopup1, setShowPopup1] = useState(false);
  const [ssas, setSsas] = useState([]);
  const [selectedSsa, setSelectedSsa] = useState("");
  const [category1, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [dealerType, setDealerType] = useState([]);
  const [selectedDealerType, setSelectedDealerType] = useState("");
  const [taxtype, setTaxtype] = useState([]);
  const [selectedTaxtype, setSelectedTaxtype] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [showSsa, setShowSsa] = useState(true);
  const [showCircle, setShowCircle] = useState(true);
  const [showCircle1, setShowCircle1] = useState(false);
  const [showSsa1, setShowSsa1] = useState(false);
  const [formValid, setFormValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isApiSuccess, setIsApiSuccess] = useState(true);
  const [dealerValue, setDealervalue] = useState([]);
  // const [showMand , setShowMand] = useState (false)
  const [dealercreated, setDealercreated] = useState("");
  const [m1, setM1] = useState("");
  const [m2, setM2] = useState("");
  const [errors, setErrors] = useState({});
  const [ssaidn, setSsaidn] = useState("");
  const [ssain, setSsain] = useState("");
  const [inputs, setInputs] = useState({
    firstName: "",
    createdBy: "",
    lastName: "",
    houseNumber: "",
    iccidNumber: "",
    ctopupMsisdn: "",
    mobile: "",
    dob: "",
    address: "",
    pincode: "",
    dealerType: "",
    circleId: "",
    emailId:"",
    aadhaarId:"",
    panId:"",
    ssaId: "",
    category: "",
    franchiseMsisdn: '',
    subFranchiseMsisdn: ''

  }

);



  const [show, setShow] = useState(false);
    const [showPan, setShowPan] = useState(false);
      const [showAadhar, setShowAadhar] = useState(false);
    
     const [aadhar, setaadhar] = useState('');
      const [pan, setpan] = useState('');
  const [show1, setShow1] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  const [error, setError] = useState('');
  const [error1, setError1] = useState('');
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
    event.preventDefault("")
    setOtppop(false);
    setTimerActive(true);
    setmessage(false);
    setOtp("");
    
    setSeconds(60); 
    handleSubmit(event);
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
 

  // 2nd step Validate OTP //

 
  useEffect(() => {
    // Update the src_msisdn field in the inputs state whenever msisdn changes
    setInputs((prevInputs) => ({
      ...prevInputs,
      createdBy: created_By,
    }));
  }, [created_By]); // Dependency array includes msisdn variable

  console.log(created_By); // Log the msisdn value
  const [shouldAddInput, setShouldAddInput] = useState(false);
  const [shouldAddInputs, setShouldAddInputs] = useState(false);

  useEffect(() => {
    fetchDealerType();
  }, [baseurlotp]);

  // const fetchCircles = async () => {
  //   try {
  //     const response = await fetch(`${Baseurl}/ctopup/circles`);
  //     const data1 = await response.json();
  //     setCircles(data1.data);
  //   } catch (error) {
  //     console.error("Error fetching circles:", error);
  //   }
  // };

  const handleClosePopup = (e) => {
    e.preventDefault();
    if (otp !== "") {
      fetchValidateOtp();
      setmessage("");

    }  
       
    else {
      setmessage("Otp Is Required");
        setOtpMessage("");
    }
  };
  
  // const handleOkPopup = () => {
  //   if (cancel.status == 201) {
  //     window.location.href("CreateFranchise")
  //   } else {
  //     clearInterval(timerId);
  //     setSeconds(60);
  //     setTimerActive(false);
  //     setOtp("");
  //     setShowPopup(false);
  //     setShowPopup1(false);
  //   }
  // };


//fetching cicles based on roleId AND ZONE ID

console.log("Pavan"+RoleId);
 useEffect(() => {
  const fetchData = async () => {
    if (!configLoaded || !baseurlotp || !userUrl) {
      return;
    }
    if (RoleId == 5) {
      console.log("prakash");
      try {
        const response = await fetch(`${baseurlotp}/masterdata-db-api/circles`);
        const data1 = await response.json();
        console.log("CirclesDealer", JSON.stringify(data1.data));
        setCircles(data1.data);
        console.log("SSA OBJ", JSON.stringify(data1.data));
        console.log(RoleId);
      } catch (error) {
        console.error("Error fetching circles:", error);
      }
    } else {
      try {
        const response = await fetch(`${userUrl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsId}`);
        const data1 = await response.json();
        console.log("CirclesDealer", JSON.stringify(data1.data));
        setCircles(data1.data);
        console.log("SSA OBJ", JSON.stringify(data1.data));
        console.log(RoleId);
        if (RoleId == 3) {
          console.log("udnsijij");
          // Assuming you want to set the first item in the array
          const firstCircle = data1.data[0];
          console.log(data1.data[0]);
          setCirclein(data1.data[0].circleName);
          setSelectedCircle(data1.data[0].circleId);
          const ssaObj = data1.data && data1.data[1] ? data1.data[1] : null;
          if (ssaObj && ssaObj.ssaId && ssaObj.ssaName) {
            setSsain(ssaObj.ssaName);
            setSsaidn(ssaObj.ssaId);
            setInputs((prevInputs) => ({
              ...prevInputs,
              ssaId: ssaObj.ssaId,
              circleId: firstCircle.circleId,
            }));
          } else {
            console.error("getCirclesInfo did not return SSA data at index [1] for Role 3:", JSON.stringify(data1.data));
          }
          setShowSsa(false);
          setShowSsa1(true);
          setShowCircle(false);
          setShowCircle1(true);
        } else if (RoleId == 1) {
          console.log("udn1111");
          setShowSsa(true);
          setShowSsa1(false);
          setShowCircle(true);
          setShowCircle1(false);
        } else if (RoleId == 2) {
          console.log("22222222");
          console.log(JSON.stringify(data1.data[0].circleName));
          console.log(JSON.stringify(data1.data[0].circleId));
          setCirclein(data1.data[0].circleName);
          setSelectedCircle(data1.data[0].circleId);
          console.log("idcircle" + data1.data[0].circleId);
          if (data1.data.length > 0) {
            fetchSsas(data1.data[0].circleId); // Fetch SSAs only if circleId is available
          }
          else if (RoleId == 4){      
          setShowSsa(true);
          setShowSsa1(false);
          setShowCircle(true);
          setShowCircle1(false);
          }
          else {
            console.error("No circleId available");
          }
          setShowSsa(true);
          setShowSsa1(false);
          setShowCircle(false);
          setShowCircle1(true);
          setInputs((inputs) => ({
            ...inputs,
            circleId: data1.data[0].circleId,
          }));
        }
      } catch (error) {
        console.error("Error fetching circles:", error);
      }
    }
  };

  fetchData();
}, [configLoaded, RoleId, hrmsId, baseurlotp, userUrl]); // Dependency array for useEffect




const fetchSsas = async (selectedCircle) => {
  try {
    if (!selectedCircle) {
      console.error("Selected circle is empty");
      return;
    } 
    const response = await fetch(`${baseurlotp}/masterdata-db-api/ssas?circleId=${selectedCircle}`);
    const datacr = await response.json();
    console.log(datacr);
    setSsas(datacr.data);
  } catch (error) {
    console.error("Error fetching ssas:", error);
  }
};
 console.log(ssas);
  console.log(selectedCircle);
  console.log(ssaidn)

 
  //   try {
  //     const response = await fetch(`${Baseurl}/masterdata-db-api/getCategoryByDealer/${dealerValue}`);
  //     const datact = await response.json();
  //     setCategory(datact.data);
  //   } catch (error) {
  //     console.error("Error fetching Category:", error);
  //   }
  // };
  console.log(category1);
  console.log(taxtype);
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
  console.log(dealerType);
  const handleCircleChange = (event) => {
    let selectedCircleId = event.target.value;
    setSelectedCircle(selectedCircleId);
    if (!selectedCircleId) {
      setSsas([]); // <-- Add this line to clear SSA list
    } else {
      fetchSsas(selectedCircleId);
    }
 
    setSelectedSsa("");
  
    
    setInputs((inputs) => ({
      ...inputs,
      circleId: selectedCircleId,
       ssaId: "" 
    }));

    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: (value && typeof value === 'string' && value.trimStart()) ? "" : `${name} is required`,
    });
    
  };

  const handleSsaChange = (event) => {
    let selectedSsaId = event.target.value;
    setSelectedSsa(selectedSsaId);
    setInputs((inputs) => ({
      ...inputs,
      ssaId: selectedSsaId
    }));
    const { name, value } = event.target;

    setErrors({
      ...errors,
      [name]: (value && typeof value === 'string' && value.trimStart()) ? "" : `${name} is required`,
    });
    

  };
const handleAdressChange = (e) => {
  const { name, value } = e.target;

  let processedValue = value;

  if (name === "address") {
    processedValue = processedValue
      .replace(/[^a-zA-Z0-9\s,.-]/g, "") // allow spaces & valid chars
      .trimStart() // ❌ remove leading spaces
      .slice(0, 100); // limit length
  }

  setInputs((prev) => ({
    ...prev,
    [name]: processedValue,
  }));
};
  const handleCategoryChange = (event) => {
    let selectedCategoryId = event.target.value;
    setSelectedCategory(selectedCategoryId);
    setInputs((inputs) => ({
      ...inputs,
      category: selectedCategoryId


    }));
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: (value && typeof value === 'string' && value.trimStart()) ? "" : `${name} is required`,
    });
    

  };

  const handleDealerTypeChange = (event) => {
    let selectedDealerTypeId = event.target.value;
    setSelectedDealerType(selectedDealerTypeId);
    setInputs((inputs) => ({
      ...inputs,
      dealerType: selectedDealerType
    }));

  };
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
                setShowPopup(false);
                // setShowPopup1(true);
                setOtpMessage(false);
        
              }     else {
                setShowPopup(true);
                setOtp("");
                setOtppop(true);
                // setShowPopup1(true);
                setOtpMessage(data.message);
              }
            } catch (error) {
              console.error("Error fetching circles:", error);
            }
          };
          const handleSubmit1 = async ()  =>{
            const submitData = { ...inputs };
            if(RoleId == 3){
              submitData.ssaId = ssaidn;
            }

      const formData = new FormData();   // ✅ DEFINE HERE

  formData.append(
    "dealer",
    new Blob([JSON.stringify(submitData)], { type: "application/json" })
  );

  if (selectedFile) {
    formData.append("certificate", selectedFile);
  }

            
        const requestOptions = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: formData,
        };
console.log(inputs);
        try {
          const res = await fetch(`${DealerUrl}/ctopup-dealer-api/createDealer`, requestOptions);
          const response = await res.json();
          console.log(response);
          console.log(response.data);
          setDealercreated(response);
          if (res.status == 201) {
            setShowPopup1(true);
            setShowPopup(false);
            // window.location.href = '/CreateFranchise';
          } else if ([400, 409, 404, 500].includes(res.status)) {
            setShowPopup(false);
            setShowPopup1(true);
            // window.location.href = '/CreateFranchise';
          } else {
            setShowPopup(false);
            setShowPopup1(true);
            // window.location.href = '/CreateFranchise';
          }
        } catch (error) {
          console.error("Error creating franchise:", error);
        }

          }
          
const handlepanChange = async (event) => {
  const { name, value } = event.target;
  let processedValue = value.trim().toUpperCase();
setpan(false);
  // Allow only alphanumeric
  processedValue = processedValue.replace(/[^A-Z0-9]/g, "");

  // Restrict length to 10 (PAN length)
  processedValue = processedValue.slice(0, 10);

  // Call API only when PAN is complete (10 chars)
  if (processedValue.length === 10) {
    await fetchPan(processedValue);
  }

  // Update inputs state
  setInputs({
    ...inputs,
    [name]: processedValue,
  });

  // Validation: PAN should be 10 chars, format: 5 letters + 4 digits + 1 letter
 const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

setErrors((prev) => ({
  ...prev,
  [name]:
    processedValue.length < 1
      ? panRegex.test(processedValue)
        ? "" // Valid PAN, remove error
        : "Invalid PAN format" // Invalid PAN
      : "" // Less than 10 chars, don't show error yet
}));

};

// Then call handleSubmit1 only if both are true



const fetchPan = async (panId) => {
  try {
    const response = await fetch(`${DealerUrl}/ctopup-dealer-api/checkDealerByPan?panId=${panId}`);
    const data = await response.json();
 setpan(data.message);
    if (data.status === 200) {
      setPanAllow(true);
      setShowPan(true);
    
    } else {
      setPanAllow(false);
      setShowPan(false);
    }
  } catch (error) {
    console.error(error);
  }
};

const fetchaadhar = async (aadhaarId) => {
  try {
    const response = await fetch(`${DealerUrl}/ctopup-dealer-api/checkDealerByAadhar?aadharId=${aadhaarId}`);
    const data = await response.json();
  setaadhar(data.message);
    if (data.status === 200) {
      setAadharAllow(true);
      setShowAadhar(true);
     
    } else {
      setAadharAllow(false);
      setShowAadhar(false);
    }
  } catch (error) {
    console.error(error);
  }
};



const handleaadharChange = async (event) => {
  const { name, value } = event.target;

  // Allow only digits
  let processedValue = value.replace(/\D/g, "");

  // Restrict length to 12 (Aadhaar length)
  processedValue = processedValue.slice(0, 12);
    if (processedValue.length === 12) {
    await fetchaadhar(processedValue);
  }

  // Update the input state
  setInputs({
    ...inputs,
    [name]: processedValue,
  });

  // Validation: Aadhaar must be exactly 12 digits
  const aadhaarRegex = /^\d{12}$/;
  setErrors({
    ...errors,
    [name]: processedValue
      ? aadhaarRegex.test(processedValue) ? "" : "Invalid Aadhaar number"
      : `${name} is required`,
  });
};


          const handleChange = (event) => {
            const { name, value, type } = event.target;
        
            let processedValue = value;
         processedValue =  processedValue.trim();
            if (type === "tel") {
           
              processedValue = value.replace(/\D/g, "");
              processedValue = processedValue.slice(0, 19);
            }
            if (name === "pincode") {
              processedValue = value.replace(/\D/g, "");
              processedValue = processedValue.slice(0, 6);
            }
            const pattern = /^[A-Za-z0-9]*$/;
        
            if (name === "panId") {
              // Replace non-alphanumeric characters with an empty string
              processedValue = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
        
              // Limit the processed value to a maximum length of 6 characters
              processedValue = processedValue.slice(0, 10);
          }
          if (name === "firstName" ) {
            // Replace non-alphanumeric characters with an empty string
            processedValue = value.replace(/[^a-zA-Z]/g, "");
        
            // Limit the processed value to a maximum length of 6 characters
            // processedValue = processedValue.slice(0, 10);
        }
        if (name === "lastName" ) {
          // Replace non-alphanumeric characters with an empty string
          processedValue = value.replace(/[^a-zA-Z]/g, "");
        
          // Limit the processed value to a maximum length of 6 characters
          // processedValue = processedValue.slice(0, 10);
        }
        if (name === "address"){
        
        
          processedValue = processedValue.slice(0, 100);
        }
           else if (pattern.test(value) || value === '') {
              setInputs({ ...inputs, [name]: value });
            }
            setInputs({
              ...inputs,
              [name]: typeof processedValue === 'string' ? processedValue.trimStart() : processedValue,
            });
            
            
         if (name == ssain){
          setInputs((inputs) => ({
            ...inputs,
          
             ssaId: ssaidn
          }));
         }
            // setInputs((prevInputs) => ({ ...prevInputs, [name]: processedValue }));
            setErrors({
              ...errors,
              [name]: (value && typeof value === 'string' && value.trimStart()) ? "" : `${name} is required`,
            });
            
          };
          
          console.log(dealerValue);
          
          
             
  
  console.log(dealerValue);
  
  const handleSubmit = async (e) => {
  e.preventDefault();
console.log("submit");
  // reset OTP state
  setOtppop(false);
  setTimerActive(true);
  setmessage(false);
  setSeconds(60); 
  setOtp("");
  setOtpMessage(false);

  console.log("Inputs:", inputs);

   e.preventDefault();

    const isEmpty = Object.values(inputs).some((value) => 
      typeof value === 'string' && value.trimStart() === ""
    );    
    if (isEmpty) {
      const newErrors = {};
      for (const key in inputs) {
        const value = inputs[key];
        if (typeof value === 'string' && value.trimStart() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
        }
      }
      setErrors(newErrors);
      const isValid = Object.values(inputs).some((value) => typeof value === 'string' && value.trimStart() !== "");
      setFormValid(isValid);
    }
if (RoleId == 3){
  if (dealerValue == 1) {
      // Reset errors
      console.log("submit123455");
      setInputs({ ...inputs, franchiseMsisdn:"", subFranchiseMsisdn:""});
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && ssain !== ''
        && inputs.dealerType !== ''  &&inputs.emailId !== ""
        && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== '' && inputs.franchiseMsisdn === '' && 
        inputs.subFranchiseMsisdn === ''  && inputs.panId !== "" && inputs.aadhaarId !== "" 

        ) {

          fetchotp();
          } else {
            setDealercreated({ message: "Please fill all required fields. For Role 3, SSA and all mandatory fields must be provided." });
            setShowPopup1(true);
          };
        
          // 2nd step Validate OTP //
            
      }
    
    else if (dealerValue == 2 ) {
      setInputs({ ...inputs, subFranchiseMsisdn: "" });
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && ssain !== ''
        && inputs.dealerType !== ''  && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== ''
      && inputs.franchiseMsisdn !== '' && error === "Franchise" && inputs.subFranchiseMsisdn === ''  && inputs.panId !== "" && inputs.aadhaarId !== "" ) {

      
        fetchotp();

      } else {
            setDealercreated({ message: "Please fill all required fields. For Role 3, SSA and all mandatory fields must be provided." });
            setShowPopup1(true);
          };
    }
    else if (dealerValue == 3) {
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && ssain !== ''
        && inputs.dealerType !== ''  && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== ''
      && inputs.franchiseMsisdn !== '' && error === "Franchise" && inputs.panId !== "" && inputs.aadhaarId !== ""  ) {
if (inputs.subFranchiseMsisdn.length == 10){
  if (error1 === "Sub Franchise"){ 
    fetchotp();
        }
        
      }
      else{
   fetchotp();
      }
      } else {
            setDealercreated({ message: "Please fill all required fields. For Role 3, SSA and all mandatory fields must be provided." });
            setShowPopup1(true);
          };
    }
}
else{
    if (dealerValue == 1) {
      // Reset errors
      console.log("submit123455");
      setInputs({ ...inputs, franchiseMsisdn:"", subFranchiseMsisdn:""});
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && inputs.ssaId !== ''
        && inputs.dealerType !== '' &&inputs.emailId !== ""
        && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== '' && inputs.franchiseMsisdn === '' && 
        inputs.subFranchiseMsisdn === ''  && inputs.panId !== "" && inputs.aadhaarId !== "" 

        ) {

          fetchotp();
          };
        
          // 2nd step Validate OTP //
            
      }
    
    else if (dealerValue == 2 ) {
      setInputs({ ...inputs, subFranchiseMsisdn: "" });
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && inputs.ssaId !== ''
        && inputs.dealerType !== ''  
        && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== ''
      && inputs.franchiseMsisdn !== '' && error === "Franchise" && inputs.subFranchiseMsisdn === ''  && inputs.panId !== "" && inputs.aadhaarId !== "" ) {

     
        fetchotp();

      }
    }
    else if (dealerValue == 3) {
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && inputs.ssaId !== ''
        && inputs.dealerType !== '' 
        && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== ''
      && inputs.franchiseMsisdn !== '' && error === "Franchise" && inputs.panId !== "" && inputs.aadhaarId !== ""  ) {
if (inputs.subFranchiseMsisdn.length == 10){
  if (error1 === "Sub Franchise"){ 
    fetchotp();
        }
        
      }
      else{
   fetchotp();
      }
      }
    }
}
    
  }
  const handleCancelPopup = () => {
    setOtp("");
    setShowPopup(false);
    setmessage("");
    setM2("");
    setM1("");
    // setInputs({
    //   firstName: "",
    // createdBy: created_By,
    
    // lastName: "",
    // houseNumber: "",
    // iccidNumber: "",
  
    // ctopupMsisdn: "",
    // mobile: "",
    // dob: "",
    // address: "",
    // pincode: "",
    // dealerType: "",
    // circleId: "",
    // emailId:"",
    // aadhaarId:"",
    // panId:"",
    // ssaId: "",
    // category: "",
    // })

  };
  // const dealercreated1 = dealercreated;
  const handleClosePopup1 = () => {
  };


const fetchotp = async () => {
  const OPTIONS = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ msisdn:cleanedPhoneNumber, operation: '10069' , topic: "Dealercreation"})
  };
  try {
       const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
       const data = await response.json();
       console.log(data)
       if (data.status == 200) {
        // setloading(false);
         setShowPopup(true);
         setTimerActive(true);
       }  else {
        //  setloading(false);
      setOtp("");
      setShowPopup(false);
    }
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
}
 
const handleDropdownChange = async (event) => {
   const { name, value } = event.target;
  setSelectedDealerType(value);        
  setDealervalue(value);
  
  setInputs((prevInputs) => ({ ...prevInputs, [name]: value }));
  try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/getCategoryByDealer/${value}`);
      const datact = await response.json();
      setCategory(datact.data);
    } catch (error) {
      console.error("Error fetching Category:", error);
    }            
  console.log(value);  
    if (value === "2") {
      setM2("");
      setShouldAddInput(true);
      setShouldAddInputs(false); 
    } else if (value === "3") {
      setShouldAddInput(true); 
      setShouldAddInputs(true);
    }
    else if (value === "1") {
      setIsSubmitting(false);
setM1("");
setM2("");
      setShouldAddInputs(false);
      setShouldAddInput(false);
    } else {
      // Handle other cases if needed
      setShouldAddInput(false);
      setShouldAddInputs(false);
    }

    setErrors({
      ...errors,
      [name]: (value && typeof value === 'string' && value.trimStart()) ? "" : `${name} is required`,
    });
    
  };

  const handleChangee1 = async () => {
    const OPTIONS = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    };
    try {
      const response = await fetch(`${DealerUrl}/ctopup-dealer-api/franchise?msisdn=${m1}`, OPTIONS);
      const data = await response.json();

      if (data.status === 200) {
        setIsSubmitting(false);
        setShow(true);
        setError(data.message);
        ;
      } else {
        setShow(true);
        setIsSubmitting(true);
        setError(data.message);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
      setError("An error occurred while fetching data.");
    }
  };

  const handleChangee2 = async () => {

    const OPTIONS = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    };
    try {
      const response = await fetch(`${DealerUrl}/ctopup-dealer-api/subFranchise?msisdn=${m2}`, OPTIONS);
      const data1 = await response.json();
      console.log(data1);
      if (data1.status === 200) {
        setIsSubmitting(false);
        setShow1(true);
        setError1(data1.message);
      } else {
        setError1(data1.message);
        setIsSubmitting(true);
        setShow1(true);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  }

  const handleChange1 = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;

    // Apply maxlength validation for "tel" type input
    if (type === "tel") {
       processedValue = value.replace(/\D/g, ""); // Remove non-digit characters
      processedValue = processedValue.slice(0, 15); // Limit to 15 characters
    }
    setInputs({
      ...inputs,
      [name]: processedValue.trim(),
    });
    setM1(processedValue); // Update state with processed value
    setErrors({ ...errors, [name]: processedValue.trim() ? "" : `${name} is required` });
  };

  const handleChange2 = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 15);
    }
    setInputs({
      ...inputs,
      [name]: processedValue.trim(),
    });

    setM2(processedValue);
    setErrors({ ...errors, [name]: value.trim() ? "" : `${name} is required` });
  };


  useEffect(() => {
    if (m1.length === 10) {
      handleChangee1();
    } else {
      setShow(false);
    }
  }, [m1]);

  useEffect(() => {
    if (m2.length === 10) {
      handleChangee2();
    } else {
      setShow1(false);

    }
  }, [m2]);

  const handlerefresh = () => {
     window.location.reload();
  }

  return (
    <div className="container mt-3">
       <div className="head text-white">
          <h5 className="text-black">DEALER CREATION</h5>
        </div>
      <div className="card my-2 mb-3" style={{border: "none", marginLeft: "-20px" , backgroundColor:'lightgray' }}>
       
        <form className="m-2" onSubmit={handleSubmit}>
          <section>
            <div className="row mx-2 ">
            
              {showCircle &&( 
              <label
                htmlFor="circleDropdown"
                className="col-sm col-md col-lg col-xl col-xxl form-label"
              >
              Select-Circle<span style={{ color: "#FE7235"
}}>*</span>
                <select
                  className="form-select"
                  id="circleDropdown"
                  onChange={handleCircleChange}
                  disabled={showPopup || showPopup1}
                  name="circleId"
                  value={inputs.circleId}>
                  <option value="">Select Circle </option> 
                  {circles.map((circle) => (
                    <option key={circle.circleId} value={circle.circleId}>
                      {circle.circleName}
                    </option>
                  ))}
                </select>
                {errors.circleId ? <p style={{ color: "#fc692a" }}>
                  {errors.circleId}</p> : ''}
              </label>
              )}
              {showCircle1 && (
                  <label className="col-4 form-label ">
                  Circle Name
                   <input
                     className=" form-input "
                     type="text"
                     name="circlein"
                     disabled={showPopup || showPopup1}
                     value={circlein}
                     placeholder="Enter Circle"
                   />
                    {errors.circleId ? <p style={{ color: "#fc692a" }}>
                  {errors.circleId}</p> : ''}
                 </label>
              )}
{showSsa &&(
              <label
                className="col-sm col-md col-lg col-xl col-xxl form-label"
                htmlFor="nameDropdown"
              >
                SSA<span style={{ color: '#fc692a' }}>*</span>
                <select
                  className="form-select"
                  id="nameDropdown"
                  name="ssaId"
                  disabled={showPopup || showPopup1}
                  value={inputs.ssaId}
                  onChange={handleSsaChange}
                >
                  <option value="">Select Ssa</option>
                  {ssas.map((ssa) => (
                    <option key={ssa.ssaId} value={ssa.ssaId}>
                      {ssa.ssaName}
                    </option>
                  ))}
                </select>
                {errors.ssaId ? <p style={{ color: "#fc692a" }}>
                  {errors.ssaId}</p> : ''}
              </label>
              )}
{showSsa1 && (
  <label className="col-4 form-label ">
 SSA
  <input
    className=" form-input "
    type="text"
    name="ssain"
    readOnly
    
    
    value={ssain}
    placeholder="Enter Ssa"
  />
  
   {errors.ssaidn ? <p style={{ color: "#fc692a" }}>
                  {errors.ssaidn}</p> : ''}
</label>

)}
<label className="col-4 form-label">
  Mail-Id<span style={{ color: '#fc692a' }}>*</span>
  <input type="email"  
  className="form-input"
  disabled={showPopup || showPopup1}
  name="emailId"
  value={inputs.emailId}
  onChange={handleChange}
  placeholder="Enter Mail Id"/>
      {errors.emailId ? <p style={{ color: "#fc692a" }}>
                  {"Mail is Mandatory"} </p> : ''}
</label>
            </div>
            <div className="row m-2">
           <label className="col-4 form-label">
                Dealer Type<span style={{ color: '#fc692a' }}>*</span>
                <select 
                  className="form-select"
                  id="dealerTypeDropDown"
                  disabled={showPopup || showPopup1}
                  onChange={handleDropdownChange} // Change this to handleDropdownChange
                  name="dealerType"
                  value={inputs.dealerType} // Change this to inputs.dealerType
                >
                  <option value="">Select Dealer Type</option>
                  {dealerType.map((dealer) => (
                    <option
                      key={dealer.dealerLevelTypeId}
                      value={dealer.dealerLevelTypeId}
                    >
                      {dealer.dealearTypeName}
                    </option>
                  ))}
                </select>
                {errors.dealerType ? <p style={{ color: "#fc692a" }}>
                  {"Dealer Type is required"} </p> : ''}
              </label>
              <label className="col-4 form-label">
                Category<span style={{ color: '#fc692a' }}>*</span>
                <select
                  className="form-select"
                  id="categoryDropdown"
                  disabled={showPopup || showPopup1}
                  onChange={handleCategoryChange}
                  name="category"
                  value={inputs.category}  // Use value instead of inputs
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
                {errors.category ? <p style={{ color: "#fc692a" }}>
                  {errors.category}</p> : ''}
              </label>
            
              {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}
 <label className="col-4 form-label ">
                C-Topup Msisdn<span style={{ color: '#fc692a' }}>*</span>
                <br />
                <input
                  className=" form-input  "
                  type="tel"
                  name="ctopupMsisdn"
                  value={inputs.ctopupMsisdn}
                  disabled={showPopup || showPopup1}
                  onChange={handleChange}
                  placeholder=" Enter Msisdn"
                  pattern="^[0-9]+$|^[^\s]+$"
                  maxLength={10}
                  minLength={10}
                />
                {errors.ctopupMsisdn ? <p style={{ color: "#fc692a" }}>
                {"Ctopup Mssidn is Mandatory"} </p> : ''}
              </label>
          
            </div>
            <div className="row m-2">
             
              {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}
            
              {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}
              <label className="col-4 form-label">
                Contact Number (M)<span style={{ color: '#fc692a' }}>*</span>
                <br />
                <input
                  className="  form-input"
                  type="tel"
                  name="mobile"
                  value={inputs.mobile}
                  onChange={handleChange}
                  disabled={showPopup || showPopup1}
                  placeholder=" Enter Number (Mobile)"
                 pattern="^[0-9]+$|^[^\s]+$"
                  maxLength={10}
                  minLength={10}
                />
                {errors.mobile ? <p style={{ color: "#fc692a" }}>
                  {"Mobile Number is required" }</p> : ''}
              </label>
              {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}
                      <label className="col-4 form-label ">
                First Name<span style={{ color: '#fc692a' }}>*</span>
                <br />
                <input
                  className="form-input "
                  type="text "
                  name="firstName"
                  value={inputs.firstName}
                  onChange={handleChange}
                  disabled={showPopup || showPopup1}
                  placeholder=" Enter First Name"
                  pattern="[A-Za-z]+"
                  title="Only alphabetic characters are allowed"
                />
                {errors.firstName ? <p style={{ color: "#fc692a" }}>
                  {"First Name is required" }</p> : ''}
              </label>
                <label className=" col-4 form-label ">
                Last Name<span style={{ color: '#fc692a' }}>*</span>
                <br />
                <input
                  className=" form-input  "
                  name="lastName"
                  value={inputs.lastName}
                  onChange={handleChange}
                  disabled={showPopup || showPopup1}
                  type="text"
                  placeholder=" Enter Last Name"
                  pattern="[A-Za-z]+"
                  title="Only alphabetic characters are allowed"
                />
                {errors.lastName ? <p style={{ color: "#fc692a" }}>
                  {"Last Name is required"} </p> : ''}
              </label>
            </div>
          </section>

          <section>
            <div className="row m-2 ">
        
            
              {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}
  <label className="col-4 form-label">
                Dob (dd-mm-yy)<span style={{ color: '#fc692a' }}>*</span>
                <br />
                <input
                  className=" form-input "
                  type="date"
                  name="dob"
                  value={inputs.dob}
                  disabled={showPopup || showPopup1}
                  onChange={handleChange}
                  placeholder=" Enter DOB (DD-MM-YY)"
                  max={formattedEighteenYearsAgo}
                />
                {errors.dob ? <p style={{ color: "#fc692a" }}>
                  {errors.dob} </p> : ''}
              </label>
              <label className="col-4  form-label">
                House-Number<span style={{ color: '#fc692a' }}>*</span>
                <br />
                <input
                  className=" form-input "
                  type="text"
                  name="houseNumber"
                  disabled={showPopup || showPopup1}
                  value={inputs.houseNumber}
                  onChange={handleChange}
                  placeholder=" Enter House-Num"
               />
                {errors.houseNumber ? <p style={{ color: "#fc692a" }}>
                  {"House Number is required"}</p> : ''}
              </label>
  <label className="col-4 form-label ">
                Pincode<span style={{ color: '#fc692a' }}>*</span>
                <br />
                <input
                  className="form-input "
                  type="tel"
                  name="pincode"
                  value={inputs.pincode}
                  minLength={6 }
                  pattern="^[0-9]+$|^[^\s]+$"
                  disabled={showPopup || showPopup1}
                  onChange={handleChange}
                  placeholder=" Enter Pincode"
                />
                {errors.pincode ? <p style={{ color: "#fc692a" }}>
                  {errors.pincode} </p> : ''}
              </label>
            </div>
            <div className="row m-2 ">
             
            
              {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}

            
             
              {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}
                   <label className="col-4 form-label">
               Aadhar Number<span style={{ color: '#fc692a' }}>*</span>
              
                <input className="form-input col-4"
                type="tel"
                name="aadhaarId"
                maxLength={12}
                minLength={12}
                pattern="^[0-9]+$|^[^\s]+$"
                onChange={handleaadharChange}
                value={inputs.aadhaarId}
                disabled={showPopup || showPopup1}
                placeholder=" Enter Aadhar Number"/>
                {errors.aadhaarId ? <p style={{ color: "#fc692a" }}>
                  {"AadhaarId is Mandatory"} </p> : ''}
                    {showAadhar && <p style={{ color: "#fc692a" }}> {aadhar}</p>}
              </label>
              
              <label className="col-4 form-label">
    Pan Number<span style={{ color: '#fc692a' }}>*</span>
    <input 
        className="form-input col-4"
        type="text"
        name="panId"
        maxLength={10} // Max length allowed in input
        minLength={10} // Min length required
        disabled={showPopup || showPopup1}
        value={inputs.panId}
        pattern="[A-Z 0-9]*" // Alphanumeric pattern
        onChange={handlepanChange}
        placeholder=" Enter Pan Number"
    />
    {errors.panId && (
        <p style={{ color: "#fc692a" }}>
            PanId is Mandatory
        </p>
    )}
      {showPan && <p style={{ color: "#fc692a" }}> {pan}</p>}
</label>
    
<label className="col-4 form-label">
                Address<span style={{ color: '#fc692a' }}>*</span>
                <br />
                <textarea 
                  className=" form-input  "
                  type=""
                  name="address"
                  value={inputs.address}
                  disabled={showPopup || showPopup1}
                  onChange={handleChange}
                  placeholder=" Enter Address"></textarea>
               
                {errors.address ? <p style={{ color: "#fc692a" }}>
                  {errors.address} </p> : ''}
              </label>
            </div>
            <div className="row m-2">

   
              {shouldAddInput && (
                <>
                  <label className="col-4 form-label">Franchise No<span style={{ color: '#fc692a' }}>*</span>
                    <input
                      className="form-input"
                      type="tel"
                      name="franchiseMsisdn"
                      value={m1}
                      onChange={handleChange1}
                     pattern="^[0-9]+$|^[^\s]+$"
                      disabled={showPopup || showPopup1}
                      minLength={10}
                      maxLength={10}
                      placeholder="Enter Franchise No"
                    />
                    {errors.franchiseMsisdn ? <p style={{ color: "#fc692a" }}>
                      {errors.franchiseMsisdn} </p> : ''}
                    {show && (
                      <span>{error}</span>
                    )}
                  </label>
               

                </>
              )}
              {shouldAddInputs && (
                <>
                  {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}

                  <label className="col-4 form-label">SubFranchise No
                    <input
                      className="form-input"
                      type="tel"
                      name="subFranchiseMsisdn"
                      onChange={handleChange2}
                      value={m2}
                      pattern="^[0-9]+$|^[^\s]+$"
                      disabled={showPopup || showPopup1}
                      minLength={10}
                      maxLength={10}
                      placeholder="Enter SubFranchise No"
                    />
                          {errors.subFranchiseMsisdn ? <p style={{ color: "#fc692a" }}>
                          {errors.subFranchiseMsisdn} </p> : ''}
                    {show1 && (
                      <span> {error1}</span>
                    )}
                  </label>

                  {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}
                </>
              )}
            
              {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}

              {/* {showMand ? <p style={{marginLeft:"-183px",color:"#fc692a",marginTop:"10px"}}>
                  Please enter valid OTP</p> :''} */}

            </div>
          
         

            <div className="row  me-4">
              <div className=" col  me-5 d-flex justify-content-end">
                <button
                  style={{ backgroundColor:" #FE7235"}}
                  className=" buton btn text-white  me-4"
                  type="submit" 
                  data-bs-toggle="tooltip"
                  data-bs-placement="bottom" 
                  title="Click-me"
                  disabled={showPopup || showPopup1}>
                  Submit
                </button>
                <button
                  //  onClick={completeformSetup}
                  style={{ backgroundColor:" #FE7235"}}
                  className=" buton btn text-white me-4"
                  type="submit"
                 onClick={handlerefresh}
                 disabled={showPopup || showPopup1}
                >
                 Cancel
                </button>
              </div>
            </div>
          </section>
        </form>

        <div>
              {showPopup1 && (
                <div className="popup mt-5">
                  <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                    <p>{dealercreated.message}</p>
                    <button
                      className='border-0 rounded text-white m-3 '
                      onClick={handleClosePopup1}>OK</button>
                  </div>
                </div>
              )}
            </div>
        <div className="col-5 mt-5">
          {showPopup && (
            <div className="popup mt-5">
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
                  minLength={5}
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
    
        </div>
      </div>
    </div>
  );
};
export default CreateFranchise;