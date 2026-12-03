import React, { useState, useEffect } from "react";
// import Baseurl from "../Baseurl";
import "../TransactionStatus/TransactionStatus.css";
// import Baseurl, { transactionurl , baseurlotp, PostpaidBaseurl, LandlineBaseurl} from "../Baseurl";
import {
  getLandlineUrl,
  getPostpaidurl,
  getbaseurlotp,
  getTransactionurl,
} from "../../ConfigLoader";
const Transactionstatus = () => {
  const [baseurlotp, setbaseurlotp] = useState("");
  const [transactionurl, settransactionurl] = useState("");
  const [PostpaidBaseurl, setPostpaidBaseurl] = useState("");
  const [LandlineBaseurl, setLandlineBaseurl] = useState("");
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
    const fetchtransactionurl = async () => {
      try {
        const url = await getTransactionurl();
        settransactionurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchtransactionurl();
  }, []);
  useEffect(() => {
    const fetchPostpaidurl = async () => {
      try {
        const url = await getPostpaidurl();
        setPostpaidBaseurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchPostpaidurl();
  }, []);
  useEffect(() => {
    const fetchLandlineurl = async () => {
      try {
        const url = await getLandlineUrl();
        setLandlineBaseurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchLandlineurl();
  }, []);

  const [transaction, setTransaction] = useState(null);
  const [transactionId, setTransactionId] = useState("");
  const [destmsisdn, setDestmsisdn] = useState("");
  const [transactiontype, setTransactiontype] = useState("");
  const [errors, setErrors] = useState({});
  const userupdated_by = localStorage.getItem("username");
  const update_gui_user = userupdated_by.replace(/"/g, "");
  const [showTable1, setShowTable1] = useState(false);
  const [showTable2, setShowTable2] = useState(false);
  const [showTable3, setShowTable3] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showotpPopup, setShowotpPopup] = useState(false);
  const [withMsisdn, setWithMsisdn] = useState(false);

  const [Message, setMessage] = useState("");
  const handleClick = () => {
    window.location.reload();
  };

  const handleTransaction = (e) => {
    const { value, type, name } = e.target;
    let v = value.trim();

    if (type === "tel") {
      v = v.replace(/\D/g, "").slice(0, 20);
    }

    if (name === "transactionId") {
      setTransactionId(v);
    } else if (name === "destmsisdn") {
      setDestmsisdn(v);
    }

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleChange1 = (e) => {
    const { value } = e.target;
    setTransactiontype(value);
    setErrors({ ...errors, transactiontype: "" });
  };

  const handleOkPopup = () => {
    window.location.reload("");
  };

  const handleSubmit1 = async (event, type) => {
    event.preventDefault();
    let formIsValid = true;
    const newErrors = {};

    // Validation
    if (!transactionId && !destmsisdn) {
      newErrors.transactionId = "Transaction Id or DestMsisdn is Required";
      formIsValid = false;
    }

    if (!transactiontype) {
      newErrors.transactiontype = "Transaction Type is Required";
      formIsValid = false;
    }

    setErrors(newErrors);
    if (!formIsValid) return;

    const OPTIONS = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };

    try {
      let url = "";

      // Prepaid
      if (transactiontype === "1") {
        url = transactionId
          ? `${transactionurl}/ctopup-transaction-api/transactionStatus?transactionId=${transactionId}&type=${transactiontype}&username=${update_gui_user}`
          : `${transactionurl}/ctopup-transaction-api/transactionStatusByMsisdn?destMsisdn=${destmsisdn}`;
      }

      // Postpaid
      else if (transactiontype === "2") {
        url = transactionId
          ? `${PostpaidBaseurl}/ctopup-postpaid-api/transactionStatus?transactionId=${transactionId}`
          : `${PostpaidBaseurl}/ctopup-postpaid-api/transactionStatusByMsisdn?destMsisdn=${destmsisdn}`;
      }

      // Landline
      else if (transactiontype === "3") {
        url = transactionId
          ? `${LandlineBaseurl}/landline-api/transactionStatus?transactionId=${transactionId}`
          : `${LandlineBaseurl}/landline-api/transactionStatusByMsisdn?destMsisdn=${destmsisdn}`;
      }

      console.log("Fetching URL:", url);

      const response = await fetch(url, OPTIONS);
      const data = await response.json();
      console.log("Transaction Response:", data);

      if (response.ok) {
        const transactions = data.data
          ? Array.isArray(data.data)
            ? data.data // already array
            : [data.data] // single object → wrap in array
          : [];
        if (!transactions || transactions.length === 0) {
          // No data returned
          setTransaction([]);
          setMessage("No transaction data found.");
          setShowPopup(true);
          setWithMsisdn(false);
          setShowTable1(false);
          setShowTable2(false);
          setShowTable3(false);
        } else {
          // Data exists
          setTransaction(transactions);
          setWithMsisdn(!!transactionId);
          setShowPopup(false);

          // Show correct table
          setShowTable1(transactiontype === "1");
          setShowTable2(transactiontype === "2");
          setShowTable3(transactiontype === "3");
        }
      } else {
        setTransaction("");
        setShowTable1(false);
        setShowTable2(false);
        setShowTable3(false);
        setMessage(data?.message || "No transaction data found.");
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error fetching transaction status:", error);
      setTransaction("");
      setShowTable1(false);
      setShowTable2(false);
      setShowTable3(false);
      setMessage("Something went wrong while fetching transaction status.");
      setShowPopup(true);
    }
  };

  const usermsdin = localStorage.getItem("mssdin");
  const cleanedPhoneNumber = usermsdin.replace(/"/g, "");
  //  const [msisdnv , setMsisdn] = useState([]);

  const mobileNumber = usermsdin.replace(/"/g, "");
  const [otpmessage, setOtpMessage] = useState("");
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
  const [otp, setOtp] = useState("");
  const [otppop, setOtppop] = useState(false);
  const [message, setmessage] = useState("");
  // Timer State ///

  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60); // 3 minutes in seconds
  const handleOtpChange = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  };
  const handleCancelPopup = () => {
    setOtp("");
    setShowotpPopup(false);
    setmessage("");
  };
  var timerId = "";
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

  const handleClosePopup = (event) => {
    event.preventDefault();
    if (otp !== "") {
      fetchValidateOtp(event);
      setmessage("");
    } else {
      setmessage("Otp Is Required");
      setOtpMessage("");
    }
  };

  const ResendOtp = (event) => {
    event.preventDefault();
    setOtppop(false);
    setTimerActive(true);
    setmessage(false);
    setOtp("");
    setSeconds(60);
    fetchotp();
    setOtpMessage(false);
  };
  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset states before validation
    setOtppop(false);
    setTimerActive(true);
    setmessage(false);
    setOtp("");
    setSeconds(60);
    setOtpMessage(false);

    const newErrors = {};

    // ✅ Either Transaction ID or DestMsisdn required
    if (!transactionId && !destmsisdn) {
      newErrors.transactionId = "Transaction ID or Dest Msisdn is required";
      newErrors.destmsisdn = "Transaction ID or Dest Msisdn is required";
    }

    if (!transactiontype) {
      newErrors.transactiontype = "Transaction Type is required";
    }

    setErrors(newErrors);

    // Stop if any errors
    if (Object.keys(newErrors).length > 0) return;

    // ✅ Safe to call API
    await fetchotp();
  };

  const fetchotp = async () => {
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        msisdn: cleanedPhoneNumber,
        operation: "10069",
        topic: "Transactionstatus",
      }),
    };
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/sendOtp`,
        OPTIONS
      );
      const data = await response.json();
      console.log(data);
      if (data.status == 200) {
        setShowotpPopup(true);
        setTimerActive(true);
      } else {
        setOtp("");
        setShowotpPopup(false);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  const fetchValidateOtp = async (event) => {
    event.preventDefault();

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
      console.log(data);
      setOtpMessage(data.message);

      if (data.status == 200) {
        handleSubmit1(event);
        setShowotpPopup(false);
        // setShowPopup1(true);
        setOtpMessage(false);
      } else {
        setShowotpPopup(true);
        setOtp("");
        setOtppop(true);
        // setShowPopup1(true);
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };
  return (
    <>
      <div className="heading-wallet mt-3">
        <h4>Transaction Status</h4>
      </div>
      <div className="card me-3   " style={{ background: "lightgray" }}>
        <form onSubmit={handleSubmit}>
          <div className="row m-2">
            <label className="form-label col-4 mt-3">
              Transaction Id <span style={{ color: "#fc692a" }}>*</span>
              <input
                type="tel"
                placeholder="Enter Transaction Id"
                className="form-input"
                name="transactionId"
                maxLength={20}
                onChange={handleTransaction}
                value={transactionId}
                disabled={showPopup}
              />
              {errors.transactionId && (
                <p style={{ color: "#fc692a" }}>{errors.transactionId}</p>
              )}
            </label>
            <label className="form-label col-4 mt-3">
              Dest Msisdn <span style={{ color: "#fc692a" }}>*</span>
              <input
                type="tel"
                placeholder="Enter Dest Msisdn"
                className="form-input"
                name="destmsisdn"
                maxLength={20}
                onChange={handleTransaction}
                value={destmsisdn}
                disabled={showPopup}
              />
              {errors.transactionId && (
                <p style={{ color: "#fc692a" }}>{errors.transactionId}</p>
              )}
            </label>
            <label className="form-label col-4 mt-3">
              Transaction Type <span style={{ color: "#fc692a" }}>*</span>
              <select
                className="form-select"
                onChange={handleChange1}
                value={transactiontype}
                name="transactiontype"
                disabled={showPopup}
              >
                <option value="">--Select--</option>
                <option value="1">Prepaid</option>
                <option value="2">Postpaid</option>
                <option value="3">Landline</option>
              </select>
              {errors.transactiontype && (
                <p style={{ color: "#fc692a" }}>{errors.transactiontype}</p>
              )}
            </label>
          </div>
          <div className="row m-2">
            <div className="col ms-1">
              <button
                className="border-0 rounded px-2 py-1 text-white m-1 my-3"
                style={{ fontSize: "0.9rem" }}
                type="submit"
              >
                Submit
              </button>
              <button
                className="border-0 rounded px-2 py-1 text-white m-1"
                style={{ fontSize: "0.9rem" }}
                type="submit"
                onClick={handleClick}
                // disabled={showPopup || showTable1 || showTable2 || showTable3}
              >
                Cancel
              </button>
            </div>
          </div>

          {showTable1 && (
            <div className="table-responsive scroll m-3">
              <table className="table table-bordered">
                <thead className="bordered-row">
                  <tr>
                    <th>Src msisdnss</th>
                    <th>Dest msisdn</th>
                    <th>Denomination</th>
                    <th>Txn id</th>
                    <th>Txn type</th>
                    <th> In Txn Id</th>
                    <th>Time stamp</th>
                    {/* <th>Channel type id</th> */}
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transaction.map((txn, index) => (
                    <tr key={txn.tid || index}>
                      <td>{txn?.srcMsisdn || "-"}</td>
                      <td>{txn?.destMsisdn || "-"}</td>
                      <td>{txn?.price ?? "-"}</td>
                      <td>{txn?.transactionId || "-"}</td>
                      <td>{txn?.serviceType || "-"}</td>
                      <td>{txn?.inTxnId || "-"}</td>
                      <td>{txn?.cdt || "-"}</td>
                      <td>{txn?.status || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {showTable2 && (
            <div className="table-responsive custom-scroll m-3">
              <table className="table table-bordered">
                <thead className="bordered-row">
                  <tr>
                    <th>Transaction Id</th>
                    <th>Account Num</th>
                    <th>Denomination</th>
                    <th>Src Msisdn</th>
                    <th>Dest Msisdn</th>
                    <th>Transaction Date & Time</th>
                    <th>Bill Number</th>
                    <th> Dealer before bal</th>
                    <th>Dealer after bal</th>
                    <th>Circle Id</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transaction.map((transaction, index) => (
                    <tr key={index}>
                      <td>{transaction?.transactionId || "-"}</td>
                      <td>{transaction?.accountNo || "-"}</td>
                      <td>{transaction?.amount ?? "-"}</td>
                      <td>{transaction?.srcMsisdn || "-"}</td>
                      <td>{transaction?.destMsisdn || "-"}</td>
                      <td>{transaction?.cdt || "-"}</td>
                      <td>{transaction?.billNo || "-"}</td>
                      <td>{transaction?.dealerBeforeBalance ?? "-"}</td>
                      <td>{transaction?.dealerAfterBalance ?? "-"}</td>
                      <td>{transaction?.circleId || "-"}</td>
                      <td>{transaction?.status || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {showTable3 && (
            <div className="table-responsive custom-scroll m-3">
              <table className="table table-bordered">
                <thead className="bordered-row">
                  <tr>
                    <th>Record id</th>
                    <th>Account Num</th>
                    <th>Denomination</th>
                    <th>Src Msisdn</th>
                    <th>Dest Landline</th>
                    <th>Txn id</th>
                    <th>Receipt number</th>
                    <th> Dealer before bal</th>
                    <th>Dealer after bal</th>
                    <th>Resp Status</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transaction.map((transaction, index) => (
                    <tr key={index}>
                      <td>{transaction?.recordId || "-"}</td>
                      <td>{transaction?.accountNumber || "-"}</td>
                      <td>{transaction?.amount ?? "-"}</td>
                      <td>{transaction?.srcMsisdn || "-"}</td>
                      <td>{transaction?.destMsisdn || "-"}</td>
                      <td>{transaction?.transactionId || "-"}</td>
                      <td>{transaction?.receiptNumber || "-"}</td>
                      <td>{transaction?.balanceBefore ?? "-"}</td>
                      <td>{transaction?.balanceAfter ?? "-"}</td>
                      <td>{transaction?.respStatus || "-"}</td>
                      <td>{transaction?.status || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </form>
        {showPopup && (
          <div className="popup mt-4" style={{ width: "370px" }}>
            <div
              className="popup-content  d-flex justify-content-center align-items-center"
              style={{
                boxShadow: "10px 40px 10px rgba(0, 0, 0, 0.1)",
                border: "1px solid #fc692a",
              }}
            >
              <p>{Message}</p>
              <button
                className="border-0 rounded text-white m-3 "
                onClick={handleOkPopup}
              >
                OK
              </button>
            </div>
          </div>
        )}
        <div className="col-5 mt-5">
          {showotpPopup && (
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
        </div>
      </div>
    </>
  );
};

export default Transactionstatus;
