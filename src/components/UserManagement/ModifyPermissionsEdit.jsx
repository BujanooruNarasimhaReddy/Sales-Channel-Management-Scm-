import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getUserurl, getbaseurlotp } from "../../ConfigLoader";
import "./user.css";
const ModifyPermissionsEdit = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { apiData } = location.state || {};
  const mod = apiData?.data || {};

  const [Userurl, setUserurl] = useState("");
  const [baseurlotp, setbaseurlotp] = useState("");

  useEffect(() => {
    const fetchUserurl = async () => {
      try {
        const url = await getUserurl();
        setUserurl(url);
      } catch (error) {
        console.error("Error fetching User URL:", error);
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
        console.error("Error fetching base OTP URL:", error);
      }
    };
    fetchbaseurlotp();
  }, []);

  // Clean phone number from localStorage safely
  const [Name, setName] = useState("");
  useEffect(() => {
    const firstName = localStorage.getItem("firstName");
    const FirstName = firstName ? firstName.replace(/"/g, "") : "";
    setName(FirstName);
  }, []);
  const rawMsisdn = localStorage.getItem("mssdin") || "";
  const cleanedPhoneNumber = rawMsisdn.replace(/"/g, "");
  const mobileNumber = cleanedPhoneNumber;
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits
    ? last4Digits.padStart(mobileNumber.length, "*")
    : "";

  const username1 = localStorage.getItem("username") || "";
  const username2 = username1.replace(/"/g, "");

  // Initialize modData from mod (fall back to defaults)
  const [modData, setModData] = useState({
    username: mod.username || "",
    dealerPermissions: mod.dealerPermissions ? 1 : 0,
    walletPermissions: mod.walletPermissions ? 1 : 0,
    userPermissions: mod.userPermissions ? 1 : 0,
    commissionPermissions: mod.commissionPermissions ? 1 : 0,
    plansNumberpermissions: mod.plansNumberpermissions ? 1 : 0,
    reportsPermissions: mod.reportsPermissions ? 1 : 0,
    stockCheck: mod.stockCheck ? 1 : 0,
    dealerStatus: mod.dealerStatus ? 1 : 0,
    transactionStatus: mod.transactionStatus ? 1 : 0,
    bulkRecharge: mod.bulkRecharge ? 1 : 0,
    // bulk_purge: mod.bulk_purge ? 1 : 0,
    dealerMpinReset: mod.dealerMpinReset ? 1 : 0,
    franchiseAddBalance: mod.franchiseAddBalance ? 1 : 0,
    userActivityReports: mod.userActivityReports ? 1 : 0,
    varepReports: mod.varepReports ? 1 : 0,
    simInventory: mod.simInventory ? 1 : 0,
    simSaleUpload: mod.simSaleUpload ? 1 : 0,
    topupReversal: mod.topupReversal ? 1 : 0,
    mobileApp: mod.mobileApp ? 1 : 0,
    pendingClearence: mod.pendingClearence ? 1 : 0,
    inReconsilation: mod.inReconsilation ? 1 : 0,
    cbp: mod.cbp ? 1 : 0,
    mnp: mod.mnp ? 1 : 0,
    deferredCommission: mod.deferredCommission ? 1 : 0,
    simUpgrade: mod.simUpgrade ? 1 : 0,
    frcStv: mod.frcStv ? 1 : 0,
    e_auction: mod.e_auction ? 1 : 0,
    caf_postpaid: mod.caf_postpaid ? 1 : 0,
    denominations: mod.denominations ? 1 : 0,
    prepaidCommissions: mod.prepaidCommissions ? 1 : 0,
    postpaidCommissions: mod.postpaidCommissions ? 1 : 0,
    landlineCommissions: mod.landlineCommissions ? 1 : 0,

    // screenPermissions: mod.screenPermissions ? 1 : 0,
  });

  const [message, setMessage] = useState("");
  const [showPopup1, setShowPopup1] = useState(false); // result popup
  const [modifypermissions, setModifypermissions] = useState("");

  const [showPopup2, setShowPopup2] = useState(false); // OTP popup visible
  const [otp, setOtp] = useState("");
  const [otppop, setOtppop] = useState(false); // show otp error
  const [otpmessage, setOtpMessage] = useState("");

  // role-based checkbox UI flags based on mod.roleId
  const [checkboxrole1, setCheckboxRole1] = useState(false);
  const [checkboxrole2, setCheckboxRole2] = useState(false);
  const [checkboxrole3, setCheckboxRole3] = useState(false);
  const [checkboxrole4, setCheckboxRole4] = useState(false);
  const [checkboxrole5, setCheckboxRole5] = useState(false);
  const [checkboxrole6, setCheckboxRole6] = useState(false);
  const [checkboxrole7, setCheckboxRole7] = useState(false);

  // Timer state
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const intervalRef = useRef(null);

  // When mod.roleId changes, set UI role flags
  useEffect(() => {
    const RoleId = mod.roleId;
    setCheckboxRole1(RoleId === 1);
    setCheckboxRole2(RoleId === 2);
    setCheckboxRole3(RoleId === 3);
    setCheckboxRole4(RoleId === 4);
    setCheckboxRole5(RoleId === 5);
    setCheckboxRole6(RoleId === 6);
    setCheckboxRole7(RoleId === 7);
  }, [mod.roleId]);

  // Timer effect
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (timerActive && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            setTimerActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [timerActive, seconds]);

  // Permission definitions per role (labels + optional descriptions)
  const rolePermissionsMap = {
    1: [
      {
        key: "userPermissions",
        label: "User Management",
        desc: "Create/modify users",
      },
      { key: "reportsPermissions", label: "Reports", desc: "View reports" },
      {
        key: "stockCheck",
        label: "Wallet Stock Check",
        desc: "Check wallet stocks",
      },
      { key: "mobileApp", label: "mobileApp", desc: "mobileApp" },
      // { key: "screenPermissions", label: "Screen Permissions", desc: "Modify screen permissions" },
      {
        key: "commissionPermissions",
        label: "Commission Configuration",
        desc: "Configure commissions",
      },
      {
        key: "plansNumberpermissions",
        label: "Plans & Number Configuration",
        desc: "Plans/number configuration",
      },

    ],
    2: [
      {
        key: "dealerPermissions",
        label: "Dealer Management",
        desc: "Manage dealers",
      },
      {
        key: "walletPermissions",
        label: "Wallet Management",
        desc: "Manage wallets",
      },
      {
        key: "userPermissions",
        label: "User Management",
        desc: "Create/modify users",
      },
      {
        key: "e_auction",
        label: "E-Auction",
        desc: "E-Auction",
      },

      {
        key: "stockCheck",
        label: "Wallet Stock Check",
        desc: "Check wallet stocks",
      },
      {
        key: "dealerMpinReset",
        label: "Dealer MPIN Reset",
        desc: "Reset dealer MPIN",
      },
      {
        key: "franchiseAddBalance",
        label: "Franchise Add Balance",
        desc: "Add balance to franchise",
      },
      {
        key: "commissionPermissions",
        label: "Commission Configuration",
        desc: "Configure commissions",
      },
      {
        key: "plansNumberpermissions",
        label: "Plans & Number Configuration",
        desc: "Plans/number configuration",
      },
      { key: "reportsPermissions", label: "Reports", desc: "View reports" },
      {
        key: "bulkRecharge",
        label: "Bulk Recharge",
        desc: "Perform bulk recharges",
      },
      // {
      //   key: "bulk_purge",
      //   label: "Bulk Purge",
      //   desc: "Bulk purge dealers",
      // },
      {
        key: "dealerStatus",
        label: "Dealer Status",
        desc: "Change dealer status",
      },
      {
        key: "userActivityReports",
        label: "User Activity Reports",
        desc: "User activity logs",
      },
      { key: "varepReports", label: "Varep", desc: "Varep reports" },
      { key: "mobileApp", label: "mobileApp", desc: "mobileApp" },
      {
        key: "transactionStatus",
        label: "Transaction Status",
        desc: "View transaction status",
      },
      {
        key: "simInventory",
        label: "Sim Inventory",
        desc: "Manage SIM inventory",
      },
      { key: "topupReversal", label: "Topup Reversal", desc: "Reverse topups" },
      { key: "simSaleUpload", label: "Sim Sale", desc: "Upload sim sale" },
    ],
    3: [
      { key: "dealerPermissions", label: "Dealer Management" },
      { key: "reportsPermissions", label: "Reports" },
      { key: "stockCheck", label: "Wallet Stock Check" },
      { key: "bulkRecharge", label: "Bulk Recharge" },
      { key: "varepReports", label: "Varep" },
        {
        key: "userPermissions",
        label: "User Management",
        desc: "Create/modify users",
      },
      { key: "cbp", label: "CBP" },
      { key: "mnp", label: "MNP" },
      { key: "deferredCommission", label: "Deferred Commission" },
      { key: "simUpgrade", label: "Sim Upgrade" },
      { key: "frcStv", label: "Frc Stv" },
      { key: "caf_postpaid", label: "CAF Postpaid" },
    ],
    4: [
      { key: "stockCheck", label: "Wallet Stock Check" },
      { key: "varepReports", label: "Varep" },
      { key: "transactionStatus", label: "Transaction Status" },
    ],
    5: [{ key: "reportsPermissions", label: "Reports" }],
    6: [
      { key: "dealerPermissions", label: "Dealer Management" },
      { key: "walletPermissions", label: "Wallet Management" },
      { key: "userPermissions", label: "User Management" },
      
      { key: "stockCheck", label: "Wallet Stock Check" },
      { key: "dealerMpinReset", label: "Dealer MPIN Reset" },
      { key: "commissionPermissions", label: "Commission Configuration" },
      { key: "plansNumberpermissions", label: "Plans & Number Configuration" },
      { key: "reportsPermissions", label: "Reports" },
      { key: "bulkRecharge", label: "Bulk Recharge" },
   
      { key: "dealerStatus", label: "Dealer Status" },
      { key: "pendingClearence", label: "pendingClearence" },
      { key: "inReconsilation", label: "inReconsilation" },
      { key: "dealerStatus", label: "Dealer Status" },
      { key: "userActivityReports", label: "User Activity Reports" },
      { key: "varepReports", label: "Varep" },
      { key: "transactionStatus", label: "Transaction Status" },
      { key: "cbp", label: "CBP" },
      { key: "mnp", label: "MNP" },
      { key: "deferredCommission", label: "Deferred Commission" },
      { key: "simUpgrade", label: "Sim Upgrade" },
      { key: "frcStv", label: "Frc Stv" },
      { key: "caf_postpaid", label: "CAF Postpaid" },
      { key: "denominations", label: "Denomination" },
      { key: "landlineCommissions", label: "LandlineCommission" },
      { key: "postpaidCommissions", label: "PostpaidCommission" },
      { key: "prepaidCommissions", label: "PrepaidCommission" },
    ],
    7: [
      { key: "FOSCreation", label: "FOS Creation", desc: "FOS Creation access" },
    ],
  };

  // Helper to toggle a permission (0/1)
  const handleCheckboxChange = (checkboxName) => {
    setModData((prev) => {
      const newValue = prev[checkboxName] === 1 ? 0 : 1;
      const updated = { ...prev, [checkboxName]: newValue };
      // debug log
      console.log(`Checkbox ${checkboxName} changed to: ${newValue}`);
      return updated;
    });
  };

  // OTP related handlers (kept same as your previous implementation)
  const handleOtpChange = (e) => {
    const { value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
    }
    setOtp(processedValue);
  };

  const fetchSendOtp = async () => {
    setOtpMessage("");
    setOtppop(false);

    if (!baseurlotp) {
      setOtpMessage("OTP base URL not loaded. Try again.");
      return;
    }
    if (!cleanedPhoneNumber) {
      setOtpMessage("No phone number available to send OTP.");
      return;
    }

    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        msisdn: cleanedPhoneNumber,
        operation: "10069",
        topic: "Modifyuserpermission",
      }),
    };

    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/sendOtp`,
        OPTIONS,
      );
      const data = await response.json();
      console.log("sendOtp response:", data);
      setOtpMessage(data.message || "");
      if (data.status === 200) {
        setShowPopup2(true);
        setTimerActive(true);
        setSeconds(60);
      } else {
        setShowPopup2(false);
        setTimerActive(false);
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      setOtpMessage("Error sending OTP. Try again later.");
      setShowPopup2(false);
      setTimerActive(false);
    }
  };

  const fetchValidateOtp = async () => {
    setOtpMessage("");
    setOtppop(false);

    if (!baseurlotp) {
      setOtpMessage("OTP base URL not loaded. Try again.");
      return;
    }
    if (!otp) {
      setMessage("OTP is required");
      return;
    }
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/validateOtp?otp=${encodeURIComponent(otp)}&operation=10069&msisdn=${encodeURIComponent(cleanedPhoneNumber)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        },
      );
      const data = await response.json();
      console.log("validateOtp response:", data);
      setOtpMessage(data.message || "");
      if (data.status === 200) {
        setShowPopup2(false);
        setOtppop(false);
        setOtpMessage("");
        setOtp("");
        await handlesubmit(); // call the final submit
      } else {
        setOtppop(true);
        setOtpMessage(data.message || "Invalid OTP");
        setOtp("");
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
      setOtpMessage("Error validating OTP. Try again.");
      setOtppop(true);
    }
  };

  // Resend OTP handler
  const ResendOtp = () => {
    setOtppop(false);
    setTimerActive(true);
    setSeconds(60);
    fetchSendOtp();
    setMessage("");
    setOtpMessage("");
  };

  const handleCancelPopup = () => {
    setOtp("");
    setShowPopup2(false);
    setMessage("");
    setOtpMessage("");
    setOtppop(false);
    setTimerActive(false);
    setSeconds(60);
  };

  const handleClosePopup = (e) => {
    e.preventDefault();
    if (otp && otp.trim() !== "") {
      setMessage("");
      fetchValidateOtp();
    } else {
      setMessage("OTP is required");
      setOtpMessage("");
    }
  };
  const otpInputRef = useRef(null);

  useEffect(() => {
    if (showPopup2 && otpInputRef.current) {
      otpInputRef.current.focus();
    }
  }, [showPopup2]);
  // initial submit starts OTP flow
  const handlesubmit1 = async (event) => {
    event.preventDefault();
    setOtppop(false);
    setTimerActive(true);
    setSeconds(60);
    setMessage("");
    setOtpMessage("");
    await fetchSendOtp();
  };

  // final submit after OTP validated
  const handlesubmit = async () => {
    // Build options and call Userurl API
    const OPTIONS = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(modData),
    };
    console.log("Request data:", JSON.stringify(modData));

    try {
      if (!Userurl) {
        setModifypermissions("User API URL not loaded. Try again.");
        setShowPopup1(true);
        return;
      }

      const response = await fetch(
        `${Userurl}/ctopup-user-api/modifyPermissions?guiUser=${encodeURIComponent(username2)}`,
        OPTIONS,
      );
      const data = await response.json();
      console.log("modify permissions response:", data);
      setModifypermissions(
        data.message ||
        (data.status === 200 ? "Permissions updated" : "Failed to update"),
      );
      setShowPopup1(true);
    } catch (error) {
      console.error("Error modifying permissions:", error);
      setModifypermissions("Error modifying permissions. Try again later.");
      setShowPopup1(true);
    }
  };

  const handleCancelChange = () => {
    navigate("/ModifyPermissions");
  };

  const handleOkPopup1 = () => {
    setShowPopup1(false);
    navigate("/ModifyPermissions");
  };

  // --- Styles copied from your RolePermissions UI for consistent look ---
  const styles = `
    .glass-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.2);
      box-shadow: 0 8px 32px rgba(0,0,0,0.08);
      overflow: hidden;
      padding: 18px;
    }
    .modern-table { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 6px 18px rgba(0,0,0,0.06); }
    .modern-table thead { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
    .modern-table th { padding: 12px 10px; font-weight: 700; text-transform: uppercase; font-size: 13px; }
    .modern-table td { padding: 12px 10px; vertical-align: middle; text-align: left; }
    .badge-modern { padding: 6px 12px; border-radius: 14px; font-weight: 600; font-size: 12px; }
    .permission-checkbox { transform: scale(0.9); }
  `;

  // Helper render function for a role table
  const renderRoleTable = (roleId) => {
    const perms = rolePermissionsMap[roleId] || [];
    if (!perms.length) return null;

    const grantedCount = perms.filter((p) => modData[p.key] === 1).length;
    const noneCount = perms.filter((p) => modData[p.key] === 0).length;

    return (
      <div className="mb-4" key={`role-table-${roleId}`}>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="mb-0">
            {" "}
            <b>Screen Permissions of {Name}</b>{" "}
          </h5>
          <div className="d-flex gap-2 align-items-center">
            <small className="text-muted">Granted: {grantedCount}</small>
            <small className="text-muted ms-2">Not Granted: {noneCount}</small>
            <small className="text-muted ms-2">Total: {perms.length}</small>
          </div>
        </div>
        <div className="d-flex">
          <div
            className="table-responsive modern-table-container"
            style={{
              height: "60vh",
              width: "100%",
              overflow: "auto",
              borderRadius: "10px",
            }}
          >
            <table className="table modern-table table-bordered">
              <thead>
                <tr>
                  <th style={{ width: "6%" }}>S.No</th>
                  <th style={{ width: "54%" }}>Page & Description</th>
                  <th style={{ width: "20%" }}>Status</th>
                  <th style={{ width: "20%" }}>Access Control</th>
                </tr>
              </thead>

              <tbody>
                {perms.map((p, idx) => {
                  const has = modData[p.key] === 1;
                  return (
                    <tr key={p.key}>
                      <td className="fw-bold text-primary">{idx + 1}</td>

                      <td>
                        <div className="fw-semibold">{p.label}</div>
                        {p.desc && (
                          <div className="text-muted small mt-1">{p.desc}</div>
                        )}
                      </td>

                      <td>
                        <span
                          className={`badge-modern ${has ? "bg-success" : "bg-danger"
                            } text-white`}
                          style={{ padding: "6px 10px" }}
                        >
                          {has ? "Granted" : "No Access"}
                        </span>
                      </td>

                      <td className="text-center">
                        <label className="switch">
                          <input
                            type="checkbox"
                            checked={has}
                            onChange={() => handleCheckboxChange(p.key)}
                            disabled={showPopup1 || showPopup2}
                          />
                          <span className="slider"></span>
                        </label>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="d-flex flex-column ms-3 mt-5 gap-3">
            <div
              className="card p-3 shadow-sm stat-card"
              style={{ height: "15vh", borderRadius: "10px", overflow: "auto" }}
            >
              <h6 className="fw-bold text-success">Granted</h6>
              <div className="fs-4 fw-bold">{grantedCount}</div>
            </div>

            <div
              className="card p-3 shadow-sm stat-card"
              style={{ height: "15vh", borderRadius: "10px", overflow: "auto" }}
            >
              <h6 className="fw-bold text-danger">Not Granted</h6>
              <div className="fs-4 fw-bold">{noneCount}</div>
            </div>

            <div
              className="card p-3 shadow-sm stat-card"
              style={{ height: "15vh", borderRadius: "10px", overflow: "auto" }}
            >
              <h6 className="fw-bold text-primary">Total</h6>
              <div className="fs-4 fw-bold">{perms.length}</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container">
      <style>{styles}</style>

      <div className="head mt-3">
        <h3>Manage Profile</h3>
      </div>

      <div className="glass-card mt-3 mb-4">
        <form onSubmit={handlesubmit1}>
          {/* Render the role permission tables (only the role the user belongs to) */}
          {checkboxrole1 && renderRoleTable(1)}
          {checkboxrole2 && renderRoleTable(2)}
          {checkboxrole3 && renderRoleTable(3)}
          {checkboxrole4 && renderRoleTable(4)}
          {checkboxrole5 && renderRoleTable(5)}
          {checkboxrole6 && renderRoleTable(6)}
          {checkboxrole7 && renderRoleTable(7)}

          <div
            className="row me-5 d-flex justify-content-flex-end"
            style={{ display: "flex", justifyContent: "flex-end" }}
          >
            <button
              style={{ backgroundColor: "#fc692a" }}
              className="buton btn text-white my-2 me-2 col-1"
              type="submit"
              disabled={showPopup2 || showPopup1}
            >
              Submit
            </button>
            <button
              style={{ backgroundColor: "#fc692a" }}
              className="buton btn text-white my-2 me-5 col-1"
              type="button"
              disabled={showPopup2 || showPopup1}
              onClick={handleCancelChange}
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Result popup */}
        {showPopup1 && (
          <div className="popup">
            <div
              className="popup-content d-flex justify-content-center align-items-center"
              ref={otpInputRef}
              style={{
                boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                border: "1px solid #fc692a",
              }}
            >
              <p>{modifypermissions}</p>
              <button
                className="border-0 rounded text-white m-3"
                onClick={handleOkPopup1}
              >
                OK
              </button>
            </div>
          </div>
        )}

        {/* OTP popup (unchanged) */}
        {showPopup2 && (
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
                ref={otpInputRef}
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
  );
};

export default ModifyPermissionsEdit;
