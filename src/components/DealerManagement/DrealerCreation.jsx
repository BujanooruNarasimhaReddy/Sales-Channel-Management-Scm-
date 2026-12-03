import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import {getDealerUrl , getUserurl, getbaseurlotp } from "../../ConfigLoader"
const DrealerCreation = () => {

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
    } catch (e) { console.error(e); }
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

  const formattedEighteenYearsAgo = `${eighteenYearsAgo.getFullYear()}-${(
    eighteenYearsAgo.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${eighteenYearsAgo
      .getDate()
      .toString()
      .padStart(2, "0")}`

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
  const [message, setmessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [circles, setCircles] = useState([]);
  const [ AadharAllow , setAadharAllow] = useState("");
    const [ PanAllow , setPanAllow] = useState("");
  const [dealerCreation, setDealerCreation] = useState("");
  const [circlein, setCirclein] = useState("");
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
  const [dealercreated, setDealercreated] = useState("");
  const [m1, setM1] = useState("");
  const [m2, setM2] = useState("");
  const [errors, setErrors] = useState({});
const [file, setFile] = useState(null);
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
    subFranchiseMsisdn: '',
    gstNumber:'',
    tds: '',
    tdsCategory:'',
    panFromDate: '',
    panToDate: ''

  });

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

  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);

  const timerRef = useRef(null);
  useEffect(() => {
    if (timerActive && seconds > 0) {
       timerRef.current = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }, 1000);
      return () => {
        clearInterval(timerRef.current);
        timerRef.current = null;
      };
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
 
  
  useEffect(() => {
    setInputs((prevInputs) => ({
      ...prevInputs,
      createdBy: created_By,
    }));
  }, [created_By]);

  console.log(created_By);
  const [shouldAddInput, setShouldAddInput] = useState(false);
  const [shouldAddFile, setShouldAddFile] = useState(false);
  
  const [shouldAddInputs, setShouldAddInputs] = useState(false);
  const isCategoryDsa = false;

  useEffect(() => {
    if (!configLoaded) return;
    fetchDealerType();
  }, [configLoaded, baseurlotp]);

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

  
  useEffect(() => {
 const fetchData = async () => {
    if (!configLoaded || !baseurlotp || !userUrl) {
      console.log("Waiting for URLs to load...");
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
            fetchSsas(data1.data[0].circleId);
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
}, [RoleId, hrmsId , baseurlotp, userUrl]);

  

  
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
      setSsas([]);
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

  const handleCategoryChange = (event) => {
    let selectedCategoryId = event.target.value;
    setSelectedCategory(selectedCategoryId);
    setInputs((inputs) => ({
      ...inputs,
      category: selectedCategoryId
    }));
    const selectedCat = Array.isArray(category1) ? category1.find(c => String(c.category_id) === String(selectedCategoryId)) : null;
    // const isDsa = selectedCat?.categoryShortName?.toUpperCase() === "DSA";
    // setIsCategoryDsa(isDsa);
    // if (isDsa) {
    //   setShouldAddInput(false);
    //   setShouldAddInputs(false);
    // }
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: (value && typeof value === 'string' && value.trimStart()) ? "" : `${name} is required`,
    });
  };

  const handleDealerTypeChange = (event) => {
    const selectedDealerTypeId = event.target.value;
    setSelectedDealerType(selectedDealerTypeId);
    setInputs((prevInputs) => ({
      ...prevInputs,
      dealerType: selectedDealerTypeId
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
                 setOtpMessage(false);
          
               }     else {
                 setShowPopup(true);
                 setOtp("");
                 setOtppop(true);
                 setOtpMessage(data.message);
               }
             } catch (error) {
               console.error("Error fetching circles:", error);
             }
           };
         const handleSubmit1 = async () => {
  const submitData = { ...inputs };
  if (RoleId == 3) {
    submitData.ssaId = ssaidn;
  }

const formData = new FormData();
formData.append(
  "dealer",
  new Blob([JSON.stringify(submitData)], { type: "application/json" })
);

if (selectedFile) {
  formData.append("certificate", selectedFile);
}

const requestOptions = {
  method: "POST",
  body: formData,
};
  try {
    const res = await fetch(
      `${DealerUrl}/ctopup-dealer-api/createDealer`,
      requestOptions
    );
    const response = await res.json();

    setDealercreated(response);

    if (res.status === 201) {
      setShowPopup1(true);
      setShowPopup(false);
    } else {
      setShowPopup(false);
      setShowPopup1(true);
    }
  } catch (error) {
    console.error("Error creating franchise:", error);
  }
};
            
            
            
const handleGstnumChange = async (event) => {
  const { name, value } = event.target;
  let processedValue = value.trim().toUpperCase();

  processedValue = processedValue.replace(/[^A-Z0-9]/g, "");

  processedValue = processedValue.slice(0, 15);

  

  setInputs({
    ...inputs,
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

const handlepanChange = async (event) => {
  const { name, value } = event.target;
  let processedValue = value.trim().toUpperCase();

  processedValue = processedValue.replace(/[^A-Z0-9]/g, "");

  processedValue = processedValue.slice(0, 10);

  setInputs({
    ...inputs,
    [name]: processedValue,
  });

 const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

setErrors((prev) => ({
  ...prev,
  [name]:
    processedValue.length < 1
      ? panRegex.test(processedValue)
        ? ""
        : "Invalid PAN format"
      : ""
}));
};

const handlePanBlur = () => {
  const panValue = inputs.panId;
  if (panValue.length === 10) {
    fetchPan(panValue);
  }
};

const fetchPan = useCallback
(async (panId) => {
  try {
    const response = await fetch(
      `${DealerUrl}/ctopup-dealer-api/checkDealerByPan?panId=${panId}`
    );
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
}, [DealerUrl]);

const fetchaadhar = useCallback(async (aadhaarId) => {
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
},[DealerUrl]);

const handleAadharBlur = () => {
  const aadharValue = inputs.aadhaarId;
  if (aadharValue.length === 12) {
    fetchaadhar(aadharValue);
  }
};

const handleaadharChange = async (event) => {
  const { name, value } = event.target;

  let processedValue = value.replace(/\D/g, "");

  processedValue = processedValue.slice(0, 12);

  setInputs({
    ...inputs,
    [name]: processedValue,
  });

  const aadhaarRegex = /^\d{12}$/;
  setErrors({
    ...errors,
    [name]: processedValue
      ? aadhaarRegex.test(processedValue) ? "" : "Invalid Aadhaar number"
      : `${name} is required`,
  });
};

const handletdsCategoryChange = (event) => {
  const { name, value } = event.target;

  const tdsMap = {
    "1": "2",
    "2": "20",
    "3": ""
  };

  setShouldAddFile(value === "3");

  setInputs((prev) => ({
    ...prev,
    [name]: value,
    tds: tdsMap[value]
  }));
};
const handleTDSChange = (event) => {
  const { name, value } = event.target;

  const regex = /^[0-9]*$/;

  if (!regex.test(value)) return;

  setInputs({
    ...inputs,
    [name]: value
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
              processedValue = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
         
              processedValue = processedValue.slice(0, 10);
          }
          if (name === "firstName" ) {
            processedValue = value.replace(/[^a-zA-Z]/g, "");
        
          }
        if (name === "lastName" ) {
          processedValue = value.replace(/[^a-zA-Z]/g, "");
        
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
            setErrors({
              ...errors,
              [name]: (value && typeof value === 'string' && value.trimStart()) ? "" : `${name} is required`,
            });
            
          };

const handleFileChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const allowedTypes = [
    "text/csv",
    "text/plain",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ];

  if (!allowedTypes.includes(file.type)) {
    setErrors({ franchiseFile: "Only CSV, TXT, XLSX files are allowed" });
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    setErrors({ franchiseFile: "File size should be less than 2MB" });
    return;
  }

  setErrors({ franchiseFile: "" });

  setSelectedFile(file);

  console.log("Uploaded file:", file);
};
          
  console.log(dealerValue);
          
              
  
  console.log(dealerValue);
  const isPanRequired = inputs.tdsCategory !== "2";
  const resetForm = () => {
    setInputs({
      firstName: "", createdBy: "", lastName: "", houseNumber: "", iccidNumber: "",
      ctopupMsisdn: "", mobile: "", dob: "", address: "", pincode: "",
      dealerType: "", circleId: "", emailId: "", aadhaarId: "", panId: "",
      ssaId: "", category: "", franchiseMsisdn: "", subFranchiseMsisdn: "",
      gstNumber: "", tds: "", tdsCategory: "", panFromDate: "", panToDate: ""
    });
    setSelectedCircle("");
    setSelectedSsa("");
    setSelectedCategory("");
    setSelectedDealerType("");
    setSelectedTaxtype("");
    setM1("");
    setM2("");
    setErrors({});
    setFile(null);
    setSelectedFile(null);
    setShow(false);
    setShowPan(false);
    setShowAadhar(false);
    setShow1(false);
    setaadhar("");
    setpan("");
    setError("");
    setError1("");
    setDealercreated("");
    setIsApiSuccess(true);
    setIsSubmitting(false);
    setShouldAddInput(false);
    setShouldAddInputs(false);
    setShouldAddFile(false);
    // setIsCategoryDsa(false);
    setFormValid(false);
    setOtp("");
    setOtppop(false);
    setmessage("");
    setOtpMessage("");
    setDealervalue([]);
    setCancel("");
    setDealerCreation("");
    setShowPopup(false);
    setShowPopup1(false);
    setTimerActive(false);
    setSeconds(60);

    // Restore circleId from localStorage for auto-populated roles
    if (RoleId === "2" || RoleId === "3") {
      const storedCircle = localStorage.getItem('circleId')?.replace(/"/g, '');
      if (storedCircle) {
        setInputs(prev => ({ ...prev, circleId: storedCircle }));
        setSelectedCircle(storedCircle);
      }
    }
  };
  const handleSubmit = async (e) => {
  e.preventDefault();
console.log("submit");
  setOtppop(false);
  setTimerActive(true);
  setmessage(false);
  setSeconds(60); 
  setOtp("");
  setOtpMessage(false);

  console.log("Inputs:", inputs);

   e.preventDefault();
    const isWithoutPan = inputs.tdsCategory === "2";
    const skipKeys = [];
    if (isWithoutPan) skipKeys.push("panId", "panFromDate", "panToDate");
    if (isCategoryDsa) skipKeys.push("franchiseMsisdn", "subFranchiseMsisdn");

    const isEmpty = Object.keys(inputs).some((key) =>
      !skipKeys.includes(key) && typeof inputs[key] === 'string' && inputs[key].trimStart() === ""
    );
    if (isEmpty) {
      const newErrors = {};
      for (const key in inputs) {
        if (skipKeys.includes(key)) continue;
        const value = inputs[key];
        if (typeof value === 'string' && value.trimStart() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
        }
      }
      setErrors(newErrors);
      const isValid = Object.keys(inputs).some((key) =>
        !skipKeys.includes(key) && typeof inputs[key] === 'string' && inputs[key].trimStart() !== ""
      );
      setFormValid(isValid);
    }
if (RoleId == 3){
  if (dealerValue == 1 || isCategoryDsa) {
      console.log("submit123455");
      setInputs({ ...inputs, franchiseMsisdn:"", subFranchiseMsisdn:""});
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && ssain !== ''
        && inputs.dealerType !== ''  &&inputs.emailId !== ""
        && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== '' && inputs.franchiseMsisdn === '' && 
        inputs.subFranchiseMsisdn === ''  && (isWithoutPan || inputs.panId !== "") && inputs.aadhaarId !== "" 
        
         &&inputs.tds !== '' && inputs.tdsCategory !=='' && (isWithoutPan || inputs.panFromDate !=='') && (isWithoutPan || inputs.panToDate !== '')

        ) {

          fetchotp();
          } else {
            setDealercreated({ message: "Please fill all required fields. For Role 3, TDS, TDS Category, PAN From/To dates and SSA must be provided." });
            setShowPopup1(true);
          };
        
            
      }
     
    else if (dealerValue == 2 && !isCategoryDsa) {
      setInputs({ ...inputs, subFranchiseMsisdn: "" });
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && ssain !== ''
        && inputs.dealerType !== ''  && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== ''
      && inputs.franchiseMsisdn !== '' && error === "Franchise" && inputs.subFranchiseMsisdn === ''  && (isWithoutPan || inputs.panId !== "") 
      && inputs.aadhaarId !== ""  &&inputs.tds !== '' && inputs.tdsCategory !=='' && (isWithoutPan || inputs.panFromDate !=='') && (isWithoutPan || inputs.panToDate !== '')) {

      
        fetchotp();

      } else {
            setDealercreated({ message: "Please fill all required fields. For Role 3, TDS, TDS Category, PAN From/To dates and SSA must be provided." });
            setShowPopup1(true);
          };
    }
    else if (dealerValue == 3 && !isCategoryDsa) {
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && ssain !== ''
        && inputs.dealerType !== ''  && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== ''
      && inputs.franchiseMsisdn !== '' && error === "Franchise" && (isWithoutPan || inputs.panId !== "") && inputs.aadhaarId !== ""
     &&inputs.tds !== '' && inputs.tdsCategory !=='' && (isWithoutPan || inputs.panFromDate !=='') && (isWithoutPan || inputs.panToDate !== '')  ) {
if (inputs.subFranchiseMsisdn.length == 10){
  if (error1 === "Sub Franchise"){ 
    fetchotp();
        }
        
      }
      else{
   fetchotp();
      }
      } else {
            setDealercreated({ message: "Please fill all required fields. For Role 3, TDS, TDS Category, PAN From/To dates and SSA must be provided." });
            setShowPopup1(true);
          };
    }
}
else{
    if (dealerValue == 1 || isCategoryDsa) {
      console.log("submit123455");
      setInputs({ ...inputs, franchiseMsisdn:"", subFranchiseMsisdn:""});
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && inputs.ssaId !== ''
        && inputs.dealerType !== '' &&inputs.emailId !== ""
        && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== '' && inputs.franchiseMsisdn === '' && 
        inputs.subFranchiseMsisdn === ''  && (isWithoutPan || inputs.panId !== "") && inputs.aadhaarId !== "" 

        ) {

          fetchotp();
          };
        
            
      }
     
    else if (dealerValue == 2 && !isCategoryDsa) {
      setInputs({ ...inputs, subFranchiseMsisdn: "" });
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && inputs.ssaId !== ''
        && inputs.dealerType !== ''  
        && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== ''
      && inputs.franchiseMsisdn !== '' && error === "Franchise" && inputs.subFranchiseMsisdn === ''  && (isWithoutPan || inputs.panId !== "") && inputs.aadhaarId !== "" ) {

      
        fetchotp();

      }
    }
    else if (dealerValue == 3 && !isCategoryDsa) {
      if (inputs.houseNumber !== '' && inputs.firstName !== '' &&
        inputs.lastName !== '' && inputs.address !== '' && inputs.ctopupMsisdn !== '' &&
        inputs.category !== '' && inputs.circleId !== '' && inputs.ssaId !== ''
        && inputs.dealerType !== '' 
        && inputs.mobile !== '' && inputs.houseNumber !== ''
        && inputs.pincode !== ''  && inputs.dob !== ''
      && inputs.franchiseMsisdn !== '' && error === "Franchise" && (isWithoutPan || inputs.panId !== "") && inputs.aadhaarId !== ""  ) {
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
  };

  const handleClosePopup1 = () => {
    resetForm();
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
         setShowPopup(true);
         setTimerActive(true);
       }  else {
      setOtp("");
      setShowPopup(false);
    }
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
}


const handleDateChange = (e) => {
  const { name, value } = e.target;

  const updatedForm = {
    ...inputs,
    [name]: value
  };

  setInputs(updatedForm);

  if (
    updatedForm.panFromDate &&
    updatedForm.panToDate &&
    updatedForm.panFromDate > updatedForm.panToDate
  ) {
    setErrors({
      panToDate: "To Date should be greater than From Date"
    });
  } else {
    setErrors({});
  }
};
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
    // setIsCategoryDsa(false);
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
      setShouldAddInput(false);
      setShouldAddInputs(false);
    }

    setErrors({
      ...errors,
      [name]: (value && typeof value === 'string' && value.trimStart()) ? "" : `${name} is required`,
    });
    
  };

  const handleChangee1 = useCallback(async () => {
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
  }, [DealerUrl, m1]);

  const handleChangee2 = useCallback(async () => {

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
  }, [DealerUrl, m2]);

  const handleChange1 = (event) => {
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
    setM1(processedValue);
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
  }, [m1, handleChangee1]);

  useEffect(() => {
    if (m2.length === 10) {
      handleChangee2();
    } else {
      setShow1(false);

    }
  }, [m2, handleChangee2]);

  const handlerefresh = () => {
     resetForm();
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
                 {Array.isArray(circles) && circles.length > 0 ? (
  circles.map((circle) => (
    <option key={circle.circleId} value={circle.circleId}>
      {circle.circleName}
    </option>
  ))
) : (
  <option disabled>No circles available</option>
)}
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
                  onChange={handleDropdownChange}
                  name="dealerType"
                  value={inputs.dealerType}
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
                  value={inputs.category}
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
              
             
             
              <label className="col-4 form-label">
               Aadhar Number<span style={{ color: '#fc692a' }}>*</span>
              
                <input className="form-input col-4"
                type="tel"
                name="aadhaarId"
                maxLength={12}
                minLength={12}
                pattern="^[0-9]+$|^[^\s]+$"
                onChange={handleaadharChange}
                onBlur={handleAadharBlur}
                value={inputs.aadhaarId}
                disabled={showPopup || showPopup1}
                placeholder=" Enter Aadhar Number"/>
                {errors.aadhaarId ? <p style={{ color: "#fc692a" }}>
                  {"AadhaarId is Mandatory"} </p> : ''}
                    {showAadhar && <p style={{ color: "#fc692a" }}> {aadhar}</p>}
              </label>
                        <label className="col-4 form-label">
  TDS Category<span style={{ color: '#fc692a' }}>*</span>
  <select
    className="form-select"
    name="tdsCategory"
    disabled={showPopup || showPopup1}
    onChange={handletdsCategoryChange}
    value={inputs.tdsCategory || ""}
  >
    <option value="">Select TDS Category</option>
    <option value="1">With Pan </option>
    <option value="2">Without Pan</option>
    <option value="3">Pan With Special Category</option> 
  </select>
</label>
             
              <label className="col-4 form-label">
    Pan Number
      {isPanRequired && <span style={{ color: '#fc692a' }}>*</span>}
    <input 
        className="form-input col-4"
        type="text"
        name="panId"
        maxLength={10}
        minLength={10}
        disabled={showPopup || showPopup1}
        value={inputs.panId}
        pattern="[A-Z 0-9]*"
        onChange={handlepanChange}
        onBlur={handlePanBlur}
        placeholder=" Enter Pan Number"
    />
    {errors.panId && (
        <p style={{ color: "#fc692a" }}>
            PanId is Mandatory
        </p>
    )}
    
      {showPan && <p style={{ color: "#fc692a" }}> {pan}</p>}
</label>
           



            </div>
   <div className="row m-2">
    
 <label className="col-4 form-label ">
                GST Number
                <br />
                <input
                  className=" form-input  "
                  type="tel"
                  name="gstNumber"
                  value={inputs.gstNumber}
                  disabled={showPopup || showPopup1}
                  onChange={handleGstnumChange}
                  placeholder=" Enter GST Number"
                  pattern="^[0-9]+$|^[^\s]+$"
                  maxLength={15}
                  minLength={15}
                />
             
              </label>
          <label className="col-4 form-label">
  TDS (%)<span style={{ color: '#fc692a' }}>*</span>

  <input
    className="form-control"
    type="text"
    name="tds"
    value={inputs.tds}
    onChange={handleTDSChange}
    disabled={inputs.tdsCategory !== "3"}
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
   {shouldAddFile && (
                <>
               <label className="col-4 form-label">
  Upload File
  <span style={{ color: '#fc692a' }}>*</span>

  <input
    className="form-input"
    type="file"
    name="franchiseFile"
    onChange={handleFileChange}
    disabled={showPopup || showPopup1}
    accept=".csv,.txt,.xlsx"
  />

  {errors.franchiseFile && (
    <p style={{ color: "#fc692a" }}>
      {errors.franchiseFile}
    </p>
  )}

  {show && <span>{error}</span>}
</label>
     <label className="col-4 form-label">
  Start Date
  <span style={{ color: '#fc692a' }}>*</span>

  <input
    className="form-input"
    type="date"
    name="panFromDate"
    onChange={handleDateChange}
    disabled={showPopup || showPopup1}
    value={inputs.panFromDate}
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
    onChange={handleDateChange}
    disabled={showPopup || showPopup1 || !inputs.panFromDate}
     min={inputs.panFromDate} 
  />

  {errors.panToDate && (
    <p style={{ color: "#fc692a" }}>
      {errors.panToDate}
    </p>
  )}
</label>
               
 
                </>
              )}  
              </div>
              
 
            <div className="row m-2">
 
   

              {shouldAddInput && !isCategoryDsa && (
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
              {shouldAddInputs && !isCategoryDsa && (
                <>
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

                </>
              )}
            
               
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
export default DrealerCreation;
