import { getDealerUrl, getTransactionurl, getbaseurlotp } from "../../ConfigLoader";
import React, { useState, useEffect, useRef } from 'react';

const BulkRecharge = () => {
  const [bulk, setBulk] = useState("");
  const [showPopup1, setShowPopup1] = useState(false);
  const [errors, setErrors] = useState({});
  const [fileExtension, setFileExtension] = useState("");
  const [showResPopup, setShowResPopup] = useState(false);
  const [showProcPopup, setShowProcPopup] = useState(false);
const fileInputRef = useRef(null);

  // ✅ Initialize as object, not array
  const [count, setCount] = useState({
    "Failed Count": 0,
    "Success Count": 0
  });

  const usercreated_by1 = localStorage.getItem('username');
  const gui_username = usercreated_by1?.replace(/"/g, '');
  const [message, setMessage] = useState("");

  const [inputs, setInputs] = useState({
    src_msisdn: "",
    mpin: "",
    recharge_type: "",
    gui_username: gui_username,
    channelTypeId:"4"
  });

  const [baseurlotp, setbaseurlotp] = useState("");
  const [Transactionurl, setTransactionurl] = useState("");

  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const urlb = await getbaseurlotp();
        const urlt = await getTransactionurl();
        setbaseurlotp(urlb);
         setTransactionurl(urlt);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
    fetchUrls();
    
  }, [baseurlotp ,Transactionurl]);

 

  const [showPopup, setShowPopup] = useState(false);
  const [otpmessage, setOtpMessage] = useState("");
  const [otp, setOtp] = useState("");
  const [otppop, setOtppop] = useState(false);

  const usermsdin = localStorage.getItem("mssdin");
  const cleanedPhoneNumber = usermsdin?.replace(/"/g, "") || "";
  const mobileNumber = cleanedPhoneNumber;
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");

  // Timer State
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    let timerId;
    if (timerActive && seconds > 0) {
      timerId = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds - 1);
      }, 1000);
    } else {
      setTimerActive(false);
    }
    return () => clearInterval(timerId);
  }, [timerActive, seconds]);

  const ResendOtp = (event) => {
    event.preventDefault();
    setOtppop(false);
    setTimerActive(true);
    setMessage("");
    setOtp("");
    setSeconds(60);
    handleSubmit(event);
    setOtpMessage("");
  };

  const handleOtpChange = (e) => {
    const { value, type } = e.target;
    if (type === "tel") {
      setOtp(value.replace(/\D/g, ""));
    }
  };

  const handleClosePopup = (e) => {
    e.preventDefault();
    if (otp !== "") {
      fetchValidateOtp();
      setMessage("");
    } else {
      setMessage("Otp Is Required");
      setOtpMessage("");
    }
  };

  const handleCancelPopup = () => {
    setOtp("");
    setShowPopup(false);
    setMessage("");
    window.location.href = "/BulkRecharge";
  };

  const handleOkPopup1 = () => {
    setShowPopup1(false);
    setShowResPopup(false);
    window.location.reload();
  };

  const [selectedFile, setSelectedFile] = useState("");

  const handleCancelChange = () => {
    window.location.reload();
  };

  const fetchotp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msisdn: cleanedPhoneNumber, operation: '10069', topic: "Dealercreation" })
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      if (data.status === 200) {
        setShowPopup(true);
        setTimerActive(true);
      } else {
        setOtp("");
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
    }
  };

  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`,
        OPTIONS
      );
      const data = await response.json();
      setOtpMessage(data.message);

      if (data.status === 200) {
        setShowPopup(false);
        setOtpMessage("");
      } else {
        setShowPopup(true);
        setOtp("");
        setOtppop(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isEmpty = Object.values(inputs).some((value) => value.trimStart() === "");
    if (isEmpty) {
      const newErrors = {};
      for (const key in inputs) {
        const value = inputs[key];
        if (typeof value === 'string' && value.trimStart() === "") {
          newErrors[key] = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
        }
      }
      setErrors(newErrors);
      return;
    }

    if (!selectedFile) {
      setErrors(prev => ({ ...prev, file: "File is required" }));
      return;
    }

    const formsata = new FormData();
    formsata.append('file', selectedFile);
    for (const key in inputs) {
      if (inputs.hasOwnProperty(key)) {
        formsata.append(key, inputs[key]);
      }
    }

    const OPTIONS = {
      method: 'POST',
      body: formsata
    };

    try {
      setShowProcPopup(true);
      const response = await fetch(`${Transactionurl}/ctopup-transaction-api/prepaidRequestBulk`, OPTIONS);
      const data = await response.json();
      console.log("Response Data:", data);
      setBulk(data.message);

      if (data.success === true && Array.isArray(data.operations) && data.operations.length > 0) {
        console.log("Operations object keys:", Object.keys(data?.operations?.[0] || {}));

        const op = data.operations[0];
        console.log("Operation Object:", op);

        const failedCount = op["Failed Count"] ?? 0;
        const successCount = op["Success count"] ?? 0;

        console.log("Parsed Counts:", { failedCount, successCount });

        setCount({
          "Failed Count": failedCount,
          "Success Count": successCount
        });
      }

      setShowPopup1(true);
      setShowProcPopup(false);
    } catch (error) {
      console.error("Error fetching Bulk Recharge:", error);
      setBulk("Something went wrong. Please try again.");
      setShowPopup1(true);
      setShowProcPopup(false);
    }
  };

  const handleChange = (e) => {
    const { type , name, value } = e.target;
         let processedValue = value;
         processedValue =  processedValue.trim();
     if (type === "tel") {
           
              processedValue = value.replace(/\D/g, "");
              processedValue = processedValue.slice(0, 13);
            }
    setInputs(prevState => ({
      ...prevState,
      [name]: processedValue
    }));
    setErrors(prevErrors => ({
      ...prevErrors,
      [name]: processedValue.trim() !== "" ? "" : `${name.charAt(0).toUpperCase() + name.slice(1)} is required`,
    }));
  };

  useEffect(() => {
    setInputs((prevInputs) => ({
      ...prevInputs,
      gui_username: gui_username,
    }));
  }, [gui_username]);

const handleOkPopup = () => {
  setShowPopup1(false);
  setInputs({
    src_msisdn: "",
    mpin: "",
    recharge_type: "",
    gui_username: gui_username,
    channelTypeId:"4"
  });
  setSelectedFile("");
  if (fileInputRef.current) {
    fileInputRef.current.value = ""; // ✅ This clears the file input
  }
};
  const handleChange1 = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    const fileName = file.name;
    const ext = fileName.split('.').pop().toLowerCase();
    if (ext !== 'csv') {
      setMessage("Selected File should be in .CSV");
    } else {
      setMessage("");
    }
  };

  return (
    <div className="container">
      <div className="head mt-3">
        <h3>Bulk Recharge</h3>
      </div>

      <div className="card" style={{ background: 'lightgray' }}>
        <form onSubmit={handleSubmit}>
          <div className='row m-2 mt-3'>
            <div className='col-4'>
              <label className='form-label'>
                Source Msisdn <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className='form-control mt-1'
                  type="tel"
                  placeholder="Enter Source Msisdn"
                  maxLength={10}
                  minLength={10}
                  name="src_msisdn"
                   pattern="^[0-9]+$|^[^\s]+$"
                  value={inputs.src_msisdn}
                  onChange={handleChange}
                />
                {errors.src_msisdn && <p style={{ color: "#fc692a" }}>Src Msisdn is required</p>}
              </label>
            </div>

            <div className='col-4'>
              <label className='form-label'>
                Upload File <span style={{ color: '#fc692a' }}>*</span>
              <input
  className='form-control mt-1'
  type="file"
  accept=".csv"
  name="selectedFile"
  required
  onChange={handleChange1}
  ref={fileInputRef}
/>

                {errors.selectedFile && <p style={{ color: "#fc692a" }}>{errors.selectedFile}</p>}
                {message && <p>{message}</p>}
              </label>
            </div>

            <div className='col-4'>
              <label className='form-label'>
                Mpin <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className='form-control mt-1'
                  type="tel"
                  placeholder="Enter Mpin"
                  name="mpin"
                  value={inputs.mpin}
                  maxLength={8}
                   pattern="^[0-9]+$|^[^\s]+$"
                  onChange={handleChange}
                />
                {errors.mpin && <p style={{ color: "#fc692a" }}>{errors.mpin}</p>}
              </label>
            </div>
          </div>

          <div className='row m-2 mt-1'>
            <label className='form-label col-4'>
              Recharge Type <span style={{ color: '#fc692a' }}>*</span>
              <select
                className='form-select mt-1'
                name="recharge_type"
                value={inputs.recharge_type}
                onChange={handleChange}
              >
                <option value="">--Select--</option>
                <option value="RECHARGE">RECHARGE</option>
                <option value="TOPUP">TOPUP</option>
              </select>
              {errors.recharge_type && <p style={{ color: "#fc692a" }}>Recharge Type is required</p>}
            </label>
          </div>

          <div className='row m-2'>
            <div className='col-12'>
              <button
                style={{ backgroundColor: '#fc692a' }}
                className="btn text-white my-2 me-4 ms-3"
                type="submit"
              >
                Upload
              </button>
              <button
                style={{ backgroundColor: '#fc692a' }}
                className="btn text-white my-2 me-4"
                type="button"
                onClick={handleCancelChange}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>

        {/* ✅ Popup after upload */}
        {showPopup1 && (
          <div className="popup">
            <div className="popup-content d-flex justify-content-center align-items-center"
              style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              <div>
                <p>{bulk}</p>
               
                <button className='border-0 rounded text-white m-3' onClick={handleOkPopup}>OK</button>
              </div>
            </div>
          </div>
        )}

        {showProcPopup && (
          <div className="popup">
            <div className="popup-content d-flex justify-content-center align-items-center"
              style={{
                boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
                border: '1px solid #fc692a'
              }}>
              <p>Processing ......</p>
              <button className='border-0 rounded text-white m-3'>Please wait</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BulkRecharge;
