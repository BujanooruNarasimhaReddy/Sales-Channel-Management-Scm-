import React, { useState, useEffect } from "react";
// import Baseurl, { baseurlotp, Userurl } from "../Baseurl";
// import {Baseurl1} from "../Baseurl";
import "../WalletManagement/Dealerstatus.css";
import { getUserurl, getbaseurlotp } from "../../ConfigLoader";
const UserCreation = () => {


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




  const hrmsid = localStorage.getItem("hrmsid");
  const hrmsId = hrmsid.replace(/"/g, "");
  const username1 = localStorage.getItem("username");
  const username = username1.replace(/"/g, "");
  const role_id = localStorage.getItem("roleId");
  const [RoleId, setRoleId] = useState(role_id ? role_id.replace(/"/g, "") : "");
  // var RoleId = role_id.replace(/"/g, "");
  console.log(username);
  const usermsdin = localStorage.getItem("mssdin");
  const cleanedPhoneNumber = usermsdin.replace(/"/g, "");

  const zoneid = localStorage.getItem("zoneid");
  let zoneId = "";

  if (zoneid) {
    zoneId = zoneid.replace(/"/g, "");
  }
  const [image, setImage] = useState(null);
  const [showrole, setshowrole] = useState(false);
  const [showrole1, setshowrole1] = useState(true);
  const [showrole4, setshowrole4] = useState(false);
  const [showrole7, setShowrole7] = useState(false);
  
  const [showrole6, setshowrole6] = useState(false);
  const [otp, setOtp] = useState("");
  const [otppop, setOtppop] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [circles, setCircles] = useState([]);
  const [circless, setCircless] = useState([]);
  const [zone, setZone] = useState([]);

  const [selectedCircle, setSelectedCircle] = useState("");
  const [selectedZone, setSelectedZone] = useState("");
  const [ssas, setSsas] = useState([]);
  const [selectedSsa, setSelectedSsa] = useState("");
  const [usercreation, setUsercreation] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setmessage] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [m1, setM1] = useState("");
  const [otpmessage, setOtpMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cancel, setCancel] = useState("");
  const [isBlur, setIsBlur] = useState(false);
  const [showZone, setShowZone] = useState(false);
  const [roleValue, setRoleValue] = useState([]);
  const [showCircle, setShowCircle] = useState(false);
  const [showSsa, setShowSsa] = useState(false);
  const [showcheckbox, setShowcheckbox] = useState(false);
  const [showcheckbox4, setshowcheckbox4] = useState(false);
  const [showcheckbox1, setShowcheckbox1] = useState(false);


  const [showcheckbox5, setShowcheckbox5] = useState(false);
  const [showcheckbox7, setshowcheckbox7] = useState(false);
  
  const mobileNumber = usermsdin.replace(/"/g, "");
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");


  // Timer State ///

  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60); // 3 minutes in seconds

  var timerId = "";
  const start = Date.now();
  useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        const millis = Date.now() - start;
        setSeconds(prevSeconds => prevSeconds - `${Math.floor(millis / 1000)}`);
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);


  const ResendOtp = (e) => {
    e.preventDefault();

    setTimerActive(true);
    setSeconds(60);
    fetchSendOtp();
    setmessage("");
    setOtp("");
    setOtppop("");

  };


  const [checkboxValues, setCheckboxValues] = useState({

    dealerPermissions: false,
    walletPermissions: false,
    userPermissions: false,
    commissionPermissions: false,
    plansNumberpermissions: false,
    reportsPermissions: false,
    stockCheck: false,
    dealerMpinReset: false,
    franchiseAddBalance: false,
    bulkRecharge: false,
    dealerStatus: false,
    transactionStatus: false,
    varepReports: false,
    userActivityReports: false,
    bulk_purge: false,
    screen_permissions: false,
    topupReversal: false,
    mobileApp: false,
    denominations: false,
    prepaidCommissions: false,
    postpaidCommissions: false,
    landlineCommissions: false,
    FOSCreation: false
  });

  const [input, setInput] = useState({
    hrmsId: "",
    status: "",
    firstName: "",
    lastName: "",
    username: "",
    mobileNumber: "",
    dob: "",
    roleId: "",
    address: "",
    createdBy: username,
    userIpAddress: "",
    circleId: "",
    ssaId: "",
    zoneId: zoneid,
    permissions: {
      dealerPermissions: checkboxValues.dealerPermissions ? 1 : 0,
      userPermissions: checkboxValues.userPermissions ? 1 : 0,
      walletPermissions: checkboxValues.walletPermissions ? 1 : 0,
      commissionPermissions: checkboxValues.commissionPermissions ? 1 : 0,
      plansNumberpermissions: checkboxValues.plansNumberpermissions ? 1 : 0,
      reportsPermissions: checkboxValues.reportsPermissions ? 1 : 0,
      stockCheck: checkboxValues.stockCheck ? 1 : 0,
      dealerMpinReset: checkboxValues.dealerMpinReset ? 1 : 0,
      franchiseAddBalance: checkboxValues.franchiseAddBalance ? 1 : 0,
      bulkRecharge: checkboxValues.bulkRecharge ? 1 : 0,
      varepReports: checkboxValues.varepReports ? 1 : 0,
      dealerStatus: checkboxValues.dealerStatus ? 1 : 0,
      userActivityReports: checkboxValues.userActivityReports ? 1 : 0,
      transactionStatus: checkboxValues.transactionStatus ? 1 : 0,
      simInventory: checkboxValues.simInventory ? 1 : 0,
      topupReversal: checkboxValues.topupReversal ? 1 : 0,
      simSaleUpload: checkboxValues.simSaleUpload ? 1 : 0,
      mobileApp: checkboxValues.mobileApp ? 1 : 0,
      inReconsilation: checkboxValues.inReconsilation ? 1 : 0,
      pendingClearence: checkboxValues.pendingClearence ? 1 : 0,
      bulk_purge: checkboxValues.bulk_purge ? 1 : 0,
      screen_permissions: checkboxValues.screen_permissions ? 1 : 0,
      cbp: checkboxValues.cbp ? 1 : 0,
      mnp: checkboxValues.mnp ? 1 : 0,
      deferredCommission: checkboxValues.deferredCommission ? 1 : 0,
      simUpgrade: checkboxValues.simUpgrade ? 1 : 0,
      frcStv: checkboxValues.frcStv ? 1 : 0,
      e_auction: checkboxValues.e_auction ? 1 : 0,
      caf_postpaid: checkboxValues.checkboxValues ? 1 : 0,
      denominations: checkboxValues.denominations ? 1 : 0,
      prepaidCommissions: checkboxValues.prepaidCommissions ? 1 : 0,
      postpaidCommissions: checkboxValues.postpaidCommissions ? 1 : 0,
      landlineCommissions: checkboxValues.landlineCommissions ? 1 : 0,
       FOSCreation: checkboxValues.FOSCreation ? 1 : 0,

    }
  });
  console.log(RoleId);
  useEffect(() => {
    setInput((prevInput) => ({
      ...prevInput,
      permissions: {
        dealerPermissions: checkboxValues.dealerPermissions ? 1 : 0,
        userPermissions: checkboxValues.userPermissions ? 1 : 0,
        walletPermissions: checkboxValues.walletPermissions ? 1 : 0,
        commissionPermissions: checkboxValues.commissionPermissions ? 1 : 0,
        plansNumberpermissions: checkboxValues.plansNumberpermissions ? 1 : 0,
        reportsPermissions: checkboxValues.reportsPermissions ? 1 : 0,
        stockCheck: checkboxValues.stockCheck ? 1 : 0,
        dealerMpinReset: checkboxValues.dealerMpinReset ? 1 : 0,
        franchiseAddBalance: checkboxValues.franchiseAddBalance ? 1 : 0,
        bulkRecharge: checkboxValues.bulkRecharge ? 1 : 0,
        varepReports: checkboxValues.varepReports ? 1 : 0,
        dealerStatus: checkboxValues.dealerStatus ? 1 : 0,
        userActivityReports: checkboxValues.userActivityReports ? 1 : 0,
        transactionStatus: checkboxValues.transactionStatus ? 1 : 0,
        simInventory: checkboxValues.simInventory ? 1 : 0,
        topupReversal: checkboxValues.topupReversal ? 1 : 0,
        simSaleUpload: checkboxValues.simSaleUpload ? 1 : 0,
        mobileApp: checkboxValues.mobileApp ? 1 : 0,
        inReconsilation: checkboxValues.inReconsilation ? 1 : 0,
        pendingClearence: checkboxValues.pendingClearence ? 1 : 0,
        bulk_purge: checkboxValues.bulk_purge ? 1 : 0,
        screen_permissions: checkboxValues.screen_permissions ? 1 : 0,
        cbp: checkboxValues.cbp ? 1 : 0,
        mnp: checkboxValues.mnp ? 1 : 0,
        deferredCommission: checkboxValues.deferredCommission ? 1 : 0,
        simUpgrade: checkboxValues.simUpgrade ? 1 : 0,
        frcStv: checkboxValues.frcStv ? 1 : 0,
        e_auction: checkboxValues.e_auction ? 1 : 0,
        caf_postpaid: checkboxValues.checkboxValues ? 1 : 0,
          FOSCreation: checkboxValues.FOSCreation ? 1 : 0,
        // denominations: checkboxValues.denominations ? 1 : 0,
        // prepaidCommissions: checkboxValues.prepaidCommissions ? 1 : 0,
        // postpaidCommissions: checkboxValues.postpaidCommissions ? 1 : 0,
        // landlineCommissions: checkboxValues.landlineCommissions ? 1 : 0,

      }
    }));
  }, [checkboxValues]);

  useEffect(() => {

      if (RoleId === "3") {
      setshowrole1(false);
      setshowrole(false);
      setshowrole4(false);
      setshowrole6(false);
      setShowrole7(true);
      setshowcheckbox7(true);
    }

    if (RoleId === "2") {
      setshowrole1(true);
      setshowrole(false);
      setshowrole4(false);
      setshowrole6(false);
       setShowrole7(false);
       setshowcheckbox7(false);

    }
     else if (RoleId === "1") {
      setshowrole1(false);
      setshowrole(true);
      setshowrole4(false);
      setshowrole6(false);
       setShowrole7(false);
       setshowcheckbox7(false);
    } 
    else if (RoleId === "5" || RoleId === "4") {
      setshowrole1(false);
      setshowrole(false);
      setshowrole4(true);
      setShowcheckbox5(true);
      setshowrole6(false);
       setShowrole7(false);
       setshowcheckbox7(false);
      //     setshowrole1(false);
      // setshowrole(false);
      // setshowrole4(false);
      // setShowcheckbox5(true);
      // setshowrole6(true)
      // setshowcheckbox4(true);

    }
    else if (RoleId === "6") {
      setshowrole1(false);
      setshowrole(false);
      setshowrole4(false);
      setShowcheckbox5(true);
      setshowrole6(true)
      setshowcheckbox4(true);
       setshowcheckbox7(false);
       setShowrole7(false);
    }
      else if (RoleId === "7") {
      setshowrole1(false);
      setshowrole(false);
      setshowrole4(false);
      setShowcheckbox5(false);
      setshowrole6(false)
      setshowcheckbox7(true);
       setShowrole7(false);
    }



  }, []);

  const fetchUsername = async (username) => {
    const OPTIONS = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };
    if (username.length >= 6) {
      try {
        const response = await fetch(
          `${Userurl}/ctopup-user-api/fetchusername?username=${username}`,
          OPTIONS
        );
        const data = await response.json();
        console.log(data);
        setIsSubmitting(true);
        if (data.status === 200) {
          setIsSubmitting(false);
          setShow(false);
          setError(false);
        } else {
          setShowPopup(false);
          setIsSubmitting(true);
          setShow(false);
          setError(data.message);
        }
      } catch (error) {
        console.error("Error fetching circles:", error);
      }
    }
  };

  const handleChange1 = async (event) => {
    const { name, value } = event.target;
    let processedValue = value;

    if (processedValue.length >= 6) {
      // Trigger the API call when m1 reaches 6 characters or more
      await fetchUsername(processedValue);
    }
    setInput({
      ...input,
      [name]: processedValue.trim(),
    });
    setM1(processedValue.trim()); // Update state with processed value
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
    // setErrors({ ...errors, [name]: processedValue.trimStart() ? "" : `${name} is required` });
  };

  const handleOtpsuccessChange = (e) => {
    e.preventDefault();
    setOtppop(false);
    setTimerActive(true);
    setSeconds(60);
    // fetchSendOtp();
    setOtpMessage(false);
    console.log();
    const isEmpty = Object.values(input).some(
      (value) => String(value).trimStart() === ""
    );

    if (isEmpty) {
      const newErrors = {};
      for (const key in input) {
        if (input[key] === null || input[key] === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)
            } is required`;
        }
      }
      setErrors(newErrors);
    }
    console.log(input);

    // if (!image) {
    //   setErrors((prevErrors) => ({
    //     ...prevErrors,
    //     image: "Profile Photo Is Required",
    //   }));
    //   return;
    // }
    if (roleValue == 1) {
      if (
        input.hrmsId !== "" &&
        input.status !== "" &&
        input.firstName !== "" &&
        input.lastName !== "" &&
        input.username !== "" &&
        input.mobileNumber !== "" &&
        input.dob !== "" &&
        input.roleId !== "" &&
        input.userIpAddress !== "" &&
        input.address !== "" &&
        selectedZone !== ""

      ) {
        setTimerActive(true);
        setSeconds(60);
        setOtp("");
        fetchSendOtp();
        setmessage("");
        setOtpMessage(false);
        setShowPopup(true);
      }
    }
    if (roleValue == 5) {
      if (
        input.hrmsId !== "" &&
        input.status !== "" &&
        input.firstName !== "" &&
        input.lastName !== "" &&
        input.username !== "" &&
        input.mobileNumber !== "" &&
        input.dob !== "" &&
        input.roleId !== "" &&
        input.userIpAddress !== "" &&
        input.address !== "" &&
        selectedZone !== ""
      ) {
        setTimerActive(true);
        setSeconds(60);
        setOtp("");
        fetchSendOtp();
        setmessage("");
        setOtpMessage(false);
        setShowPopup(true);
      }
    }
    if (roleValue == 4) {
      if (
        input.hrmsId !== "" &&
        input.status !== "" &&
        input.firstName !== "" &&
        input.lastName !== "" &&
        input.username !== "" &&
        input.mobileNumber !== "" &&
        input.dob !== "" &&
        input.roleId !== "" &&
        input.circleId !== "" &&
        input.ssaId !== "" &&
        input.userIpAddress !== "" &&
        input.address !== ""
      ) {
        setTimerActive(true);
        setSeconds(60);
        setOtp("");
        fetchSendOtp();
        setmessage("");
        setOtpMessage(false);
        setShowPopup(true);
      }
    }
    if (roleValue == 2) {
      if (
        input.hrmsId !== "" &&
        input.status !== "" &&
        input.firstName !== "" &&
        input.lastName !== "" &&
        input.username !== "" &&
        input.mobileNumber !== "" &&
        input.dob !== "" &&
        input.roleId !== "" &&
        input.circleId !== "" &&
        input.userIpAddress !== "" &&
        input.address !== ""
      ) {
        fetchSendOtp();
        setShowPopup(true);
        setTimerActive(true);
        setSeconds(60);
        setmessage("");
        setOtpMessage(false);
        setOtp("");
      }
    }
     if (roleValue == 6) {
      if (
        input.hrmsId !== "" &&
        input.status !== "" &&
        input.firstName !== "" &&
        input.lastName !== "" &&
        input.username !== "" &&
        input.mobileNumber !== "" &&
        input.dob !== "" &&
        input.roleId !== "" &&
        input.circleId !== "" &&
        input.userIpAddress !== "" &&
        input.address !== ""
      ) {
        fetchSendOtp();
        setShowPopup(true);
        setTimerActive(true);
        setSeconds(60);
        setmessage("");
        setOtpMessage(false);
        setOtp("");
      }
    }
    if (roleValue == 3) {
      if (
        input.hrmsId !== "" &&
        input.status !== "" &&
        input.firstName !== "" &&
        input.lastName !== "" &&
        input.username !== "" &&
        input.mobileNumber !== "" &&
        input.dob !== "" &&
        input.roleId !== "" &&
        input.circleId !== "" &&
        input.ssaId !== "" &&
        input.userIpAddress !== "" &&
        input.address !== ""
      ) {
        fetchSendOtp();
        setShowPopup(true);
        setTimerActive(true);
        setOtpMessage(false);
        setSeconds(60);
        setmessage("");
        setOtp("");
      }
    }
     if (roleValue == 7) {
      if (
        input.hrmsId !== "" &&
        input.status !== "" &&
        input.firstName !== "" &&
        input.lastName !== "" &&
        input.username !== "" &&
        input.mobileNumber !== "" &&
        input.dob !== "" &&
        input.roleId !== "" &&
        input.circleId !== "" &&
        input.ssaId !== "" &&
        input.userIpAddress !== "" &&
        input.address !== ""
      ) {
        fetchSendOtp();
        setShowPopup(true);
        setTimerActive(true);
        setOtpMessage(false);
        setSeconds(60);
        setmessage("");
        setOtp("");
      }
    }
  };
  const handleClosePopup = (e) => {
    e.preventDefault();
    setmessage("");
    if (otp !== "") {
      fetchValidateOtp();
      setmessage("");
    }

    else {
      setmessage("otp is required");
      setOtpMessage("");
    }
  };
  const handleOkPopup = () => {
    if (cancel.status == 201) {
      // handleEmpty();
      window.location.href = "/UserCreation"
      setShowPopup1(false);

    } else {
      clearInterval(timerId);
      setSeconds(60);
      setTimerActive(false);
      setOtp("");
      setShowPopup(false);
      setShowPopup1(false);
    }
  };

  // 1st step Send OTP //

  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msisdn: cleanedPhoneNumber, operation: '10069', topic: "UserCreation" })
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      console.log(data);
      setOtpMessage(data.message);

      if (data.status == 200) {
        setShowPopup(true);
        setTimerActive(true);

      } else {
        setOtp("");
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };

  // 2nd step Validate OTP //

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
      console.log("pppappapap")
      if (data.status == 200) {
        console.log("pppappapap")
        handleApplyChange();
        setShowPopup(false);
        setOtpMessage(false);

      } else {
        setOtp("");
        setOtppop(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  console.log(zoneid);
  console.log(zoneId);

  // const handleCheckboxChange = (checkboxName) => {
  //   setCheckboxValues((prevValues) => ({
  //     ...prevValues,
  //     [checkboxName]: !prevValues[checkboxName],
  //   }));

  //   const value = checkboxValues[checkboxName] ? 0 : 1;
  //   handleValuesChange(checkboxName, value);
  // };
  // console.log(checkboxValues);

  // const handleValuesChange = (checkboxName, value) => {
  //   console.log(`Checkbox ${checkboxName} is selected with value: ${value}`);
  // };
  const handleCheckboxChange = (checkboxName) => {
    setCheckboxValues((prevValues) => ({
      ...prevValues,
      [checkboxName]: !prevValues[checkboxName],
    }));
  };


  const handleValuesChange = (checkboxName, value) => {
    console.log(`Checkbox ${checkboxName} is selected with value: ${value}`);
  };


  // // Circles api    //
  useEffect(() => {
    if (RoleId == 5) {
      fetchCircless(selectedZone);
    } else {
      fetchCircles();
    }
  }, [selectedZone, baseurlotp]);

  const [Zones, setZones] = useState([]); // Define Zones as a state variable

  useEffect(() => {
    fetchZones(); // Call fetchZones() when component mounts
  }, [baseurlotp]); // Empty dependency array to run only once on mount

  const fetchZones = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/zones`);
      const data = await response.json();
      setZones(data.data);
      console.log(data.data);
    } catch (error) {
      console.error("Error fetching zones:", error);
    }
  };

  const fetchCircless = async () => {
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`
      );
      const data1 = await response.json();
      setCircles(data1.data);
      console.log(data1.data);
      setSelectedCircle("");
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  const fetchCircles = async () => {
    try {
      const response = await fetch(
        `${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsId}`
      );

      // Check if the response status is OK (200)
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data1 = await response.json();
      console.log(data1);

      // Ensure the response contains 'data' and handle single vs multiple items
      if (data1 && data1.data) {
        // Dynamically check if 'data' is an array or a single object, then convert it to an array
        const circlesData = Array.isArray(data1.data) ? data1.data : [data1.data];
        const circlesDatac = Array.isArray(data1.data.data) ? data1.data.data : [data1.data.data];
        // Set circles data (now guaranteed to be an array)
        setCircless(circlesData);
        setCircles(circlesDatac);
        console.log(circlesData, "line589");
      } else {
        console.error("Unexpected response format or missing data:", data1);
        setCircles([]); // Prevent errors and set an empty array if data is missing
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setCircles([]); // In case of an error, set an empty array
    }
  };



  console.log(circles);

  // Ssa api //

  const fetchSsas = async (selectedCircle) => {
    // Check if selectedCircle is empty, return early if so
    if (!selectedCircle) {
      console.log('No circle ID provided, skipping fetch');
      return;
    }

    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/ssas?circleId=${selectedCircle}`
      );
      const datacr = await response.json();
      setSsas(datacr.data);
    } catch (error) {
      console.error("Error fetching ssas:", error);
    }
  };

  const handleZoneChange = (event) => {
    let selectedZoneId = event.target.value;
    setSelectedZone(selectedZoneId);

    setInput((input) => ({
      ...input,
      zoneId: selectedZoneId,
      circleId: "", // Reset selected circle
      ssaId: "",
      ssaName: "",
    }));

    // Reset selected circle and SSA // 
    setSelectedCircle("");
    setSelectedSsa("");

    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });


    setCircles([]);

    // Fetch circles for the newly selected zone
    fetchCircles(selectedZoneId);
  };

  console.log(ssas);
  console.log(selectedCircle);
  const handleCircleChange = (event) => {
    let selectedCircleId = event.target.value;
    setSelectedCircle(selectedCircleId);
    if (!selectedCircleId) {
      setSsas([]); // <-- Add this line to clear SSA list
    } else {
      fetchSsas(selectedCircleId); // Fetch new SSA list
    }
    setSelectedSsa("");
    setInput((input) => ({
      ...input,
      circleId: selectedCircleId,
      ssaId: "",
      ssaName: ""
    }));
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
  };

  const handleSsaChange = (event) => {
    let selectedSsaId = event.target.value;
    setSelectedSsa(selectedSsaId);
    setInput((input) => ({
      ...input,
      ssaId: selectedSsaId,
    }));
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
  };

  const handleInputChange = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;

    if (name === "firstName" || name === "lastName") {
      processedValue = value.replace(/[^a-zA-Z]/g, "");
      processedValue = processedValue.slice(0, 50);
    }
    if (type === "tel") {

      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 15);
    }

    setInput({
      ...input,
      [name]: processedValue.trimStart(),
    });
    setErrors({
      ...errors,
      [name]: processedValue.trimStart() ? "" : `${name} is required`,
    });
  };

  const handleImageChange = (e) => {
    // const file = e.target.files[0];  // Get the first file selected
    // setImage(file);  // Set the file directly in the state

    // setErrors({
    //   ...errors,
    //   image: file ? '' : 'Profile Photo Is Required',  // Set or clear the error message
    // });
  };



  // User Creation api //

  const handleApplyChange = async () => {

    // const newdata = new FormData();
    // newdata.append('user',JSON.stringify(input));
    // newdata.append('userImage',image);
    // const OPTIONS = {
    //   method: "POST",

    //   body: newdata,
    // };
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input)
    }
    try {
      const response = await fetch(
        `${Userurl}/ctopup-user-api/usercreation?`, OPTIONS,

      );


      const data = await response.json();
      console.log(data);
      setUsercreation(data.message);
      setCancel(data);
      if (data.status == 201) {
        setShowPopup1(true);
      } else if (data.status == 409) {
        setShowPopup1(true);
      } else if (data.status == 403) {
        setShowPopup1(true);
      }
      else {
        setShowPopup1(true);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };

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
      .padStart(2, "0")}`;

  const handleStatusChange = (event) => {
    let value1 = event.target.value;
    setInput((values) => ({ ...values, status: value1 }));
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,
    });
  };

  const handleCancelChange = (ev) => {
    window.location.href = "/UserCreation"
    setInput("");
    setShowPopup(false);
    setShowPopup1(false);
    // handleEmpty();
  };


  const handleRoleChange = (event) => {
    setCheckboxValues(false);
    let value1 = event.target.value;
    setInput((values) => ({ ...values, roleId: value1 }));
    setRoleValue(event.target.value);
    const { name, value } = event.target;
    setErrors({
      ...errors,
      [name]: value.trimStart() ? "" : `${name} is required`,

    });
    setSelectedZone("");
    setSelectedCircle("");
    setSelectedSsa("");
    setSsas([]);
    console.log("uuuuuu", RoleId);

    if (RoleId == 5) {
      if (value == 1) {
        setShowZone(true);
        setShowCircle(false);
        setShowSsa(false);
        setShowcheckbox(true);
      }
      if (value == 2) {
        setShowZone(true);
        setShowCircle(true);
        setShowSsa(false);

        setShowcheckbox(true);
      }
      if (value == 3) {
        setShowZone(true);
        setShowCircle(true);
        setShowSsa(true);
        setShowcheckbox1(true);
      }
      if (value == 4) {
        setShowZone(true);
        setShowCircle(true);
        setShowSsa(true);
        setShowcheckbox1(true);
      }
      else if (value == 4) {
        setShowZone(true);
        setShowCircle(true);
        setShowSsa(true);
        setshowcheckbox4(true);
      }
    }
    else {
      if (value == 3) {
        setShowZone(false);
        setShowCircle(true);
        setShowSsa(true);
        setShowcheckbox1(true);

      }
      else if (value == 4) {
        setShowZone(false);
        setShowCircle(true);
        setShowSsa(true);
        setshowcheckbox4(true);
      }
      else if (value == 2) {
        setShowZone(false);
        setShowCircle(true);
        setShowSsa(false);
        setShowcheckbox(true);
      }
        else if (value == 6) {
        setShowZone(false);
        setShowCircle(true);
        setShowSsa(false);
        setShowcheckbox(true);
      }
      else if (value == 1) {
        setShowZone(true);
        setShowCircle(false);
        setShowSsa(false);
        setShowcheckbox(true);
      }
        if (value == 7) {
        setShowZone(false);
        setShowCircle(false);
        setShowSsa(false);
        setShowcheckbox1(false);
        const circleIdFromStorage = localStorage.getItem("circleId")?.replace(/"/g, "") || "";
        const ssaIdFromStorage = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
        setInput((prev) => ({
          ...prev,
          circleId: circleIdFromStorage,
          ssaId: ssaIdFromStorage,
        }));
      }

    };
  }

  const blurClass = isBlur || showPopup || showPopup1 ? "blur-form" : "";
  const formStyles = {
    filter: isBlur || showPopup || showPopup1 ? "blur(px)" : "none", // Apply the blur effect conditionally
    pointerEvents: isBlur || showPopup || showPopup1 ? "none" : "auto", // Disable pointer events conditionally
  };
  // const handleEmpty = () => {
  // setM1("");
  // setErrors("");
  // setCircles([]);
  // setCircless([]);
  // setSsas([]);
  //   setInput({
  //     hrmsId: "",
  //     status: "",
  //     firstName: "",
  //     lastName: "",
  //     username: "",
  //     mobileNumber: "",
  //     dob: "",
  //     roleId: "",
  //     address: "",
  //     createdBy: username,
  //     userIpAddress: "",
  //     circleId: "",
  //     ssaId: "",

  //      permissions: {
  //     dealerPermissions: false, // Reset to false
  //     userPermissions: false, 
  //     walletPermissions: false, 
  //     commissionPermissions: false, 
  //     plansNumberpermissions: false, 
  //     reportsPermissions: false, 
  //     stockCheck: false, 
  //     dealerMpinReset: false, 
  //     franchiseAddBalance: false, 
  //     bulkRecharge: false, 
  //     varepReports: false, 
  //     dealerStatus: false, 
  //     userActivityReports: false, 
  //     transactionStatus: false, 
  //     topupReversal: false,
  //   }
  // });
  // }
  const handleCancelPopup = () => {
    setOtp("");
    setShowPopup(true);
    setmessage("");
    // handleEmpty();
    window.location.href = "/UserCreation"
  };
  const handleOtpChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  };

  return (
    <div className="container mt-3  ">
      <div className="head">
        <h3>User Creation</h3>
      </div>
      <div
        className="card "
        style={{ background: "lightgray", }}
      >

        <form
          onSubmit={handleOtpsuccessChange}
          style={formStyles}
          className={blurClass}
          disabled={isBlur}
        >
          <div className="row m-2">
            <label className="form-label col-4">
              Hrms Id <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="tel"
                name="hrmsId"
                placeholder="Enter Hrms Id"
                onChange={handleInputChange}
                value={input.hrmsId}
              />
              {errors.hrmsId ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"Hrms Id is required"}
                </p>
              ) : (
                ""
              )}
            </label>

            <label className="col-4 form-label">
              Status <span style={{ color: "#fc692a" }}>*</span>
              <select
                className="form-select"
                name="status"
                onChange={handleStatusChange}
                value={input.status}
              >
                <option value="">Select Status</option>
                <option value="1">Active</option>
                <option value="2">In-Active</option>
              </select>
              {errors.status ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {errors.status}
                </p>
              ) : (
                ""
              )}
            </label>
            <label className="col-4 from-label">
              First Name <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="text"
                name="firstName"
                placeholder="Enter First Name"
                onChange={handleInputChange}
                pattern="[A-Z][a-zA-Z]*"
                title="First letter must be capital and only alphabets allowed"
                value={input.firstName}
              />
              {errors.firstName ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"First Name is required"}
                </p>
              ) : (
                ""
              )}
            </label>

          </div>

          <div className="row m-2">

            <label className="col-4 from-label">
              Last Name <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="text"
                name="lastName"
                placeholder="Enter Last Name"
                onChange={handleInputChange}
                pattern="[A-Za-z]+"
                title="Please enter only alphabetic characters"
                value={input.lastName}
              />
              {errors.lastName ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"Last Name is required"}
                </p>
              ) : (
                ""
              )}
            </label>
            <label className="col-4 from-label">
              User Name <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="text"
                name="username"
                placeholder="Enter User Name"
                pattern="^[a-zA-Z0-9._%+-]+@bsnl\\.co\\.in$"
                onChange={handleChange1}
                value={m1}
                minLength={6}
              />
              {error && (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {error}
                </p>
              )}
              {errors.username ? (
                <p style={{ color: "#fc692a" }}>
                  {"User Name is required"}
                </p>
              ) : (
                ""
              )}
            </label>
            {show && <span> {error}</span>}
            <label className="col-4 form-label">
              Mobile Number <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="tel"
                name="mobileNumber"
                placeholder="Enter Mobile Number"
                maxLength={10}
                value={input.mobileNumber}
                pattern="[0-9]*"
                onChange={handleInputChange}
                disabled={showPopup || showPopup1}
                minLength={10}

              />
              {errors.mobileNumber ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"Mobile Number is required"}
                </p>
              ) : (
                ""
              )}
            </label>
          </div>
          <div className="row m-2">

            <label className="form-label col-4" htmlFor="">
              Dob <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input"
                type="date"
                name="dob"
                onChange={handleInputChange}
                value={input.dob}
                max={formattedEighteenYearsAgo}
              />
              {errors.dob ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {errors.dob}
                </p>
              ) : (
                ""
              )}
            </label>
            {showrole && (
              <label className="form-label col-4" htmlFor="">
                Role Id <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  name="roleId"
                  value={input.roleId}
                  onChange={handleRoleChange}
                >
                  <option value="">Select</option>
                  <option value="2">Circle Level</option>
                  <option value="3">SSA Level</option>
                  <option value="4">Customer Support Level</option>

                </select>
                {errors.roleId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {"Role Id is required"}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
            {showrole1 && (
              <label className="form-label col-4" htmlFor="">
                Role Id <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  name="roleId"
                  value={input.roleId}
                  onChange={handleRoleChange}
                >
                  <option value="">Select</option>
                  <option value="3">SSA Level</option>
                </select>
                {errors.roleId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {"Role Id is required"}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
 {showrole7 && (
   <label className="form-label col-4" htmlFor="">
                Role Id <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  name="roleId"
                  value={input.roleId}
                  onChange={handleRoleChange}
                >
                  <option value="">Select</option>
                  <option value="7">FMT Creation</option>
                </select>
                {errors.roleId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {"Role Id is required"}
                  </p>
                ) : (
                  ""
                )}
              </label>)}

            {showrole4 && (
              <label className="form-label col-4" htmlFor="">
                Role Id <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  name="roleId"
                  value={input.roleId}
                  onChange={handleRoleChange}
                >
                  <option value="">Select</option>
                  <option value="1">Zone Level</option>
                  <option value="2">Circle Level</option>
                  <option value="3">SSA Level</option>

                </select>
                {errors.roleId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {"Role Id is required"}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
            {showrole6 && (
              <label className="form-label col-4" htmlFor="">
                Role Id <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  name="roleId"
                  value={input.roleId}
                  onChange={handleRoleChange}
                >
                  <option value="">Select</option>
                  <option value="1">Zone Level</option>
                  {/* <option value="2">Circle Level</option>
                  <option value="3">Ssa Level</option>
          
                  <option value="4">Customer Care</option> */}
                   <option value="6">Support </option> 
                  <option value="5">Corporate</option>
                </select>
                {errors.roleId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {"Role Id is required"}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
            <label className="form-label col-4 ">
              {" "}
              IP<span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input col-4"
                type="text"
                name="userIpAddress"
                onChange={handleInputChange}
                value={input.userIpAddress}
                placeholder="Enter IP addresses"
                title="Please enter a valid comma-separated list of IP addresses (e.g., 192.168.0.1,172.22.9.147)"

                pattern="^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)(,((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?))*$"

              />

              {errors.userIpAddress ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"User IP is required"}
                </p>
              ) : (
                ""
              )}
            </label>
          </div>

          <div className="row m-2 d-flex ">
            <label className="form-label col-4" htmlFor="">
              Address <span style={{ color: "#fc692a" }}>*</span>
              <textarea
                className="form-input"
                name="address"
                onChange={handleInputChange}
                value={input.address}
                placeholder=" Enter Address here..."
              />
              {errors.address ? (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {errors.address}
                </p>
              ) : (
                ""
              )}
            </label>

            <label className="form-label col-4">
              Profile Photo<span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-input col-4"
                type="file"
                name="userImage"

                onChange={handleImageChange}  // Handle file selection

              />
              {errors.image && (
                <p className="error-message" style={{ color: "#fc692a" }}>
                  {"Profile Photo Is Required"}
                </p>
              )}
            </label>
            {showZone && (
              <label
                htmlFor="circleDropdown"
                className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
              >
                Select-zone<span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  id="zoneDropdown"
                  onChange={handleZoneChange}
                  name="zoneId"
                  value={selectedZone}
                >
                  <option value="">Select Zone</option>{" "}
                  {/* Default option */}
                  {Zones.map((zone) => (
                    <option key={zone.zoneId} value={zone.zoneId}>
                      {zone.zoneName}
                    </option>
                  ))}
                </select>
                {errors.zoneId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {errors.zoneId}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}

            {showCircle && (
              <label
                htmlFor="circleDropdown"
                className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
              >
                Circle Name <span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  id="circleDropdown"
                  onChange={handleCircleChange}
                  name="circleId"
                  value={selectedCircle}
                >
                  <option value="">Select Circle</option>
                  {/* If circles has more than 1 item, use it */}
                  {circles && circles.length > 1 ? (
                    circles.map((circle) => (
                      <option key={circle.circleId} value={circle.circleId}>
                        {circle.circleName}
                      </option>
                    ))
                  ) : (
                    // If circles has exactly 1 item, use circless array
                    circless && circless.length > 0 ? (
                      circless.map((circle) => (
                        <option key={circle.circleId} value={circle.circleId}>
                          {circle.circleName}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>No circles available</option>
                    )
                  )}
                </select>
                {errors.circleId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {errors.circleId}
                  </p>
                ) : (
                  ""
                )}
              </label>

            )}
            {showSsa && (
              <label
                className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
                htmlFor="nameDropdown"
              >
                SSA<span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  id="nameDropdown"
                  name="ssaId"
                  value={selectedSsa}
                  onChange={handleSsaChange}
                >
                  <option value="">Select SSA</option>
                  {ssas.map((ssa) => (
                    <option key={ssa.ssaId} value={ssa.ssaId}>
                      {ssa.ssaName}
                    </option>
                  ))}
                </select>
                {errors.ssaId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {errors.ssaId}
                  </p>
                ) : (
                  ""
                )}
              </label>
            )}
          </div>

          {input.roleId === "1" && showcheckbox && (
            <div
              className="card mt-2 m-2 "
              style={{ background: "lightgray" }}
            >
              <div className="row m-2 ">

                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="walletStockCheckCheckbox"
                  name="stockCheck"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.stockCheck}
                  onChange={() => handleCheckboxChange("stockCheck")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="walletStockCheckCheckbox"
                >
                  Wallet Stock Check
                </label>

                <input
                  className="form-check-input  ms-5"
                  type="checkbox"
                  id="userManagementCheckbox"
                  name="userPermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.userPermissions}
                  onChange={() => handleCheckboxChange("userPermissions")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="userManagementCheckbox"
                >
                  User Management
                </label>
                <input
                  className="form-check-input ms-0"
                  type="checkbox"
                  id="reportsCheckbox"
                  name="reportsPermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.reportsPermissions}
                  onChange={() => handleCheckboxChange("reportsPermissions")}
                />
                <label className="col-3 form-label" htmlFor="reportsCheckbox">
                  Reports
                </label>


              </div>
              <div className="row m-2 ">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="commissionConfigurationCheckbox"
                  name="commissionPermissions"
                  checked={checkboxValues.commissionPermissions}
                  style={{ transform: "scale(0.8)" }}
                  onChange={() =>
                    handleCheckboxChange("commissionPermissions")
                  }
                />
                <label
                  className="col-4 form-label"
                  htmlFor="commissionConfigurationCheckbox"
                >
                  Commission Configuration
                </label>

                <input
                  className="form-check-input ms-0"
                  type="checkbox"
                  id="plansConfigurationCheckbox"
                  name="plansNumberpermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.plansNumberpermissions}
                  onChange={() =>
                    handleCheckboxChange("plansNumberpermissions")
                  }
                />
                <label
                  className="col-3 form-label"
                  htmlFor="plansConfigurationCheckbox"
                >
                  Plans & Number Configuration
                </label>
                <input
                  className="form-check-input ms-0"
                  type="checkbox"
                  id="mobileAppCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="mobileApp"
                  checked={checkboxValues.mobileApp}
                  onChange={() => handleCheckboxChange("mobileApp")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="mobileAppCheckbox"
                >
                  App usercreation
                </label>
              </div>

            </div>
          )}
          {(input.roleId === "2" || input.roleId === "6") && showcheckbox && (
            <div
              className="card mt-2 m-2 "
              style={{ background: "lightgray" }}
            >
              <div className="row m-2 ">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="dealerManagementCheckbox"
                  name="dealerPermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.dealerPermissions}
                  onChange={() => handleCheckboxChange("dealerPermissions")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="dealerManagementCheckbox"
                >
                  Dealer Management
                </label>

                <input
                  className="form-check-input  ms-5"
                  type="checkbox"
                  id="walletManagementCheckbox"
                  name="walletPermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.walletPermissions}
                  onChange={() => handleCheckboxChange("walletPermissions")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="walletManagementCheckbox"
                >
                  Wallet Management
                </label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="userManagementCheckbox"
                  name="userPermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.userPermissions}
                  onChange={() => handleCheckboxChange("userPermissions")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="userManagementCheckbox"
                >
                  User Management
                </label>
              </div>
              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="commissionConfigurationCheckbox"
                  name="commissionPermissions"
                  checked={checkboxValues.commissionPermissions}
                  style={{ transform: "scale(0.8)" }}
                  onChange={() =>
                    handleCheckboxChange("commissionPermissions")
                  }
                />
                <label
                  className="col-3 form-label"
                  htmlFor="commissionConfigurationCheckbox"
                >
                  Commission Configuration
                </label>

                <input
                  className="form-check-input ms-5"
                  type="checkbox"
                  id="plansConfigurationCheckbox"
                  name="plansNumberpermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.plansNumberpermissions}
                  onChange={() =>
                    handleCheckboxChange("plansNumberpermissions")
                  }
                />
                <label
                  className="col-3 form-label"
                  htmlFor="plansConfigurationCheckbox"
                >
                  Plans & Number Configuration
                </label>

                <input
                  className="form-check-input "
                  type="checkbox"
                  id="reportsCheckbox"
                  name="reportsPermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.reportsPermissions}
                  onChange={() => handleCheckboxChange("reportsPermissions")}
                />
                <label className="col-3 form-label" htmlFor="reportsCheckbox">
                  Reports
                </label>
              </div>

              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="walletStockCheckCheckbox"
                  name="stockCheck"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.stockCheck}
                  onChange={() => handleCheckboxChange("stockCheck")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="walletStockCheckCheckbox"
                >
                  Wallet Stock Check
                </label>

                <input
                  className="form-check-input ms-5"
                  type="checkbox"
                  id="dealerMpinResetCheckbox"
                  name="dealerMpinReset"
                  checked={checkboxValues.dealerMpinReset}
                  style={{ transform: "scale(0.8)" }}
                  onChange={() => handleCheckboxChange("dealerMpinReset")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="dealerMpinResetCheckbox"
                >
                  Dealer Mpin Reset
                </label>

                <input
                  className="form-check-input"
                  type="checkbox"
                  id="franchiseAddBalanceCheckbox"
                  name="franchiseAddBalance"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.franchiseAddBalance}
                  onChange={() => handleCheckboxChange("franchiseAddBalance")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="franchiseAddBalanceCheckbox"
                >
                  Franchise Add Balance
                </label>
              </div>
              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="bulkRechargeCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="bulkRecharge"
                  checked={checkboxValues.bulkRecharge}
                  onChange={() => handleCheckboxChange("bulkRecharge")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="bulkRechargeCheckbox"
                >
                  Bulk Recharge
                </label>
                <input
                  className="form-check-input ms-5"
                  type="checkbox"
                  id="VarepReportsCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="varepReports"
                  checked={checkboxValues.varepReports}
                  onChange={() => handleCheckboxChange("varepReports")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="Checkbox"
                >
                  Varep
                </label>
                <input
                  className="form-check-input "
                  type="checkbox"
                  id="UserReportsCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="userActivityReports"
                  checked={checkboxValues.userActivityReports}
                  onChange={() => handleCheckboxChange("userActivityReports")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="UserReportsCheckbox"
                >
                  User Activity Reports
                </label>
              </div>

              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="bulkRechargeCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="dealerStatus"
                  checked={checkboxValues.dealerStatus}
                  onChange={() => handleCheckboxChange("dealerStatus")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="bulkRechargeCheckbox"
                >
                  Dealer Status
                </label>
                <input
                  className="form-check-input ms-5"
                  type="checkbox"
                  id="TranscationStatusCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="transactionStatus"
                  checked={checkboxValues.transactionStatus}
                  onChange={() => handleCheckboxChange("transactionStatus")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="Checkbox"
                >
                  Transaction Status
                </label>
                <input
                  className="form-check-input ms-0"
                  type="checkbox"
                  id="mobileAppCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="mobileApp"
                  checked={checkboxValues.mobileApp}
                  onChange={() => handleCheckboxChange("mobileApp")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="mobileAppCheckbox"
                >
                  App usercreation
                </label>
              </div>
              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="simInventoryCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="simInventory"
                  checked={checkboxValues.simInventory}
                  onChange={() => handleCheckboxChange("simInventory")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="simInventoryCheckbox"
                >
                  Sim Inventory
                </label>
                <input
                  className="form-check-input ms-5"
                  type="checkbox"
                  id="topupReversalCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="topupReversal"
                  checked={checkboxValues.topupReversal}
                  onChange={() => handleCheckboxChange("topupReversal")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="SimInventoryCheckbox"
                >
                  Topup Reversal
                </label>
                <input
                  className="form-check-input ms-0"
                  type="checkbox"
                  id="simSaleUploadCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="simSaleUpload"
                  checked={checkboxValues.simSaleUpload}
                  onChange={() => handleCheckboxChange("simSaleUpload")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="SimInventoryCheckbox"
                >
                  Sim Sale
                </label>
              </div>



              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="e_auctionCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="e_auction"
                  checked={checkboxValues.e_auction}
                  onChange={() => handleCheckboxChange("e_auction")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="screenPermissionsCheckbox"
                >
                  E-Auction
                </label>
              </div>
            </div>

          )}
          {input.roleId === "3" && showcheckbox1 && (
            <div
              className="card mt-2 m-2"
              style={{ background: "lightgray" }}
            >
              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="dealerManagementCheckbox"
                  name="dealerPermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.dealerPermissions} // Set checked attribute based on state
                  onChange={() => handleCheckboxChange("dealerPermissions")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="dealerManagementCheckbox"
                >
                  Dealer Management
                </label>

                <input
                  className="form-check-input  ms-5"
                  type="checkbox"
                  id="reportsCheckbox"
                  name="reportsPermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.reportsPermissions}
                  onChange={() => handleCheckboxChange("reportsPermissions")}
                />
                <label className="col-3 form-label" htmlFor="reportsCheckbox">
                  Reports
                </label>

                <input
                  className="form-check-input"
                  type="checkbox"
                  id="walletStockCheckCheckbox"
                  name="stockCheck"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.stockCheck}
                  onChange={() => handleCheckboxChange("stockCheck")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="walletStockCheckCheckbox"
                >
                  Wallet Stock Check
                </label>
              </div>

              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="bulkRechargeCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="bulkRecharge"
                  checked={checkboxValues.bulkRecharge}
                  onChange={() => handleCheckboxChange("bulkRecharge")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="bulkRechargeCheckbox"
                >
                  Bulk Recharge
                </label>
                <input
                  className="form-check-input ms-5"
                  type="checkbox"
                  id="VarepReportsCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="varepReports"
                  checked={checkboxValues.varepReports}
                  onChange={() => handleCheckboxChange("varepReports")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="Checkbox"
                >
                  Varep
                </label>

                {/* <input
                   className="form-check-input "
                   type="checkbox"
                   id="screenPermissionsCheckbox3"
                   style={{ transform: "scale(0.8)" }}
                   name="screen_permissions"
                   checked={checkboxValues.screen_permissions}
                   onChange={() => handleCheckboxChange("screen_permissions")}
                 />
                 <label
                   className="col-3 form-label"
                   htmlFor="screenPermissionsCheckbox3"
                 >
             Screen Permissions
                 </label> */}

                <input
                  className="form-check-input"
                  type="checkbox"
                  id="frcStvCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="frcStv"
                  checked={checkboxValues.frcStv}
                  onChange={() => handleCheckboxChange("frcStv")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="sfrcStvCheckbox"
                >
                  FRC/STV
                </label>

              </div>

              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="simUpgradeCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="simUpgrade"
                  checked={checkboxValues.simUpgrade}
                  onChange={() => handleCheckboxChange("simUpgrade")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="simUpgradeCheckbox"
                >
                  Sim Upgrade
                </label>
                <input
                  className="form-check-input ms-5"
                  type="checkbox"
                  id="deferredCommissionCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="deferredCommission"
                  checked={checkboxValues.deferredCommission}
                  onChange={() => handleCheckboxChange("deferredCommission")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="deferredCommissionCheckbox"
                >
                  Deferred Commission
                </label>
                <input
                  className="form-check-input ms-0"
                  type="checkbox"
                  id="cbpCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="cbp"
                  checked={checkboxValues.cbp}
                  onChange={() => handleCheckboxChange("cbp")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="SimInventoryCheckbox"
                >
                  CBP
                </label>
              </div>

              <div className="row m-2">
                <input
                  className="form-check-input ms-3"
                  type="checkbox"
                  id="mnpCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="mnp"
                  checked={checkboxValues.mnp}
                  onChange={() => handleCheckboxChange("mnp")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="mnpCheckbox"
                >
                  MNP
                </label>



                <input
                  className="form-check-input ms-5"
                  type="checkbox"
                  id="mnpCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="caf_postpaid"
                  checked={checkboxValues.caf_postpaid}
                  onChange={() => handleCheckboxChange("caf_postpaid")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="mnpCheckbox"
                >
                  CAF
                </label>





              </div>





              <div className="row m-2">

              </div>
            </div>
          )}
          {input.roleId === "4" && showcheckbox4 && (
            <div
              className="card mt-2 m-2"
              style={{ background: "lightgray" }}
            >
              <div className="row m-2">

                <input
                  className="form-check-input"
                  type="checkbox"
                  id="TranscationStatusCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="transactionStatus"
                  checked={checkboxValues.transactionStatus}
                  onChange={() => handleCheckboxChange("transactionStatus")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="Checkbox"
                >
                  Transaction Status
                </label>


                <input
                  className="form-check-input  ms-5"
                  type="checkbox"
                  id="walletStockCheckCheckbox"
                  name="stockCheck"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.stockCheck}
                  onChange={() => handleCheckboxChange("stockCheck")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="walletStockCheckCheckbox"
                >
                  Wallet Stock Check
                </label>
                <input
                  className="form-check-input ms-5"
                  type="checkbox"
                  id="VarepReportsCheckbox"
                  style={{ transform: "scale(0.8)" }}
                  name="varepReports"
                  checked={checkboxValues.varepReports}
                  onChange={() => handleCheckboxChange("varepReports")}
                />
                <label
                  className="col-3 form-label"
                  htmlFor="Checkbox"
                >
                  Varep
                </label>

              </div>


            </div>
          )}
          {input.roleId === "5" && showcheckbox5 && (
            <div
              className="card mt-2 m-2"
              style={{ background: "lightgray" }}
            >
              <div className="row m-2">

                <input
                  className="form-check-input  ms-5"
                  type="checkbox"
                  id="reportsCheckbox"
                  name="reportsPermissions"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.reportsPermissions}
                  onChange={() => handleCheckboxChange("reportsPermissions")}
                />
                <label className="col-3 form-label" htmlFor="reportsCheckbox">
                  Reports
                </label>

              </div>


            </div>

          )}
           {input.roleId === "7" && showcheckbox7 && (
            <div
              className="card mt-2 m-2"
              style={{ background: "lightgray" }}
            >
              <div className="row m-2">

                <input
                  className="form-check-input  ms-5"
                  type="checkbox"
                  id="fosCreationCheckbox"
                  name="FOSCreation"
                  style={{ transform: "scale(0.8)" }}
                  checked={checkboxValues.FOSCreation}
                  onChange={() => handleCheckboxChange("FOSCreation")}
                />
                <label className="col-3 form-label" htmlFor="fosCreationCheckbox">
                  FOS Creation
                </label>

              </div>


            </div>

          )}



          <div className="row mt-2  me-4">
            <div className=" col  me-5 d-flex justify-content-end">
              <button
                style={{ backgroundColor: " #FE7235" }}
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
                style={{ backgroundColor: " #FE7235" }}
                className=" buton btn text-white me-4"
                type="button"
                onClick={handleCancelChange}
                disabled={showPopup || showPopup1}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
        <div className="col-5 mt-4">
          {showPopup && (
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
          {showPopup1 && (
            <div className="popup ">
              <div
                className="popup-content  d-flex justify-content-center align-items-center"
                style={{
                  boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #fc692a",
                }}
              >
                <p>{usercreation}</p>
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
    </div>
  );
};

export default UserCreation;