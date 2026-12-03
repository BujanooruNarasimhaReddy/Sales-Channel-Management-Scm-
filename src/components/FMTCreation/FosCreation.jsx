import React, { useEffect, useState } from "react";
import { getFosUrl } from "../../ConfigLoader";
import MessagePopup from "../common/MessagePopup";

const CREATE_FOS_ENDPOINT = "/api/fos-management/fos";
const VALIDATE_CTOPUP_ENDPOINT = "/api/fos-management/fos/validate-ctopup";
const SSAS_ENDPOINT = "/api/fos-management/ssas";

function FosCreation() {
  const [formData, setFormData] = useState({
    ssaName: "",
    franchiseeCode: "",
    fosName: "",
    startDate: "",
    outletsCovered: "",
    franchiseMsisdn: "",
    mobileNumber: "",
    ctopupNumber: "",
    commissionBy: "FRANCHISEE",
  });

  const [ssas, setSsas] = useState([]);
  const [errors, setErrors] = useState({});
  const [FOSurl, setFOSurl] = useState("");
  const [configError, setConfigError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [validating, setValidating] = useState(false);
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");

  const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";

  useEffect(() => {
    const fetchBaseUrl = async () => {
      try {
        const url = await getFosUrl();
        if (!url) {
          const msg = "FOS service URL not found in config.json. Please contact administrator.";
          setConfigError(msg);
          console.error(msg);
          return;
        }
        setFOSurl(url);
      } catch (error) {
        const msg = "Failed to load FOS service configuration.";
        setConfigError(msg);
        console.error(msg, error);
      }
    };
    fetchBaseUrl();
  }, []);

  useEffect(() => {
    if (!FOSurl) return;
    const fetchSsas = async () => {
      try {
        const res = await fetch(`${FOSurl}${SSAS_ENDPOINT}`);
        const data = await res.json();
        const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
        setSsas(list);
        if (list.length > 0) {
          const match = list.find((s) => String(s.ssaId) === String(Ssaid));
          setFormData((prev) => ({
            ...prev,
            ssaName: match ? String(match.ssaId) : "",
          }));
        }
      } catch (error) {
        console.error("Error fetching SSAs:", error);
      }
    };
    fetchSsas();
  }, [FOSurl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.ssaName.trim()) newErrors.ssaName = "SSA is required";
    if (!formData.franchiseeCode.trim()) newErrors.franchiseeCode = "Franchisee Code is required";
    if (!formData.fosName.trim()) newErrors.fosName = "FOS Name is required";
    if (!formData.startDate) newErrors.startDate = "Start Date is required";
    if (!formData.franchiseMsisdn.trim()) newErrors.franchiseMsisdn = "Franchise MSISDN is required";
    else if (!/^\d{10}$/.test(formData.franchiseMsisdn.trim())) newErrors.franchiseMsisdn = "Enter a valid 10-digit franchise MSISDN";
    if (!formData.outletsCovered) newErrors.outletsCovered = "Retailers covered is required";
    else if (Number(formData.outletsCovered) < 0) newErrors.outletsCovered = "Retailers covered must be zero or more";
    if (!formData.mobileNumber.trim()) newErrors.mobileNumber = "Mobile Number is required";
    else if (!/^\d{10}$/.test(formData.mobileNumber.trim())) newErrors.mobileNumber = "Enter a valid 10-digit mobile number";
    if (!formData.ctopupNumber.trim()) newErrors.ctopupNumber = "CTOPUP Number is required";
    if (!formData.commissionBy) newErrors.commissionBy = "Commission By is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      ssaName: "",
      franchiseeCode: "",
      fosName: "",
      startDate: "",
      outletsCovered: "",
      franchiseMsisdn: "",
      mobileNumber: "",
      ctopupNumber: "",
      commissionBy: "FRANCHISEE",
    });
    setErrors({});
  };

  const handleValidate = async () => {
    if (!formData.ctopupNumber.trim()) {
      setErrors((prev) => ({ ...prev, ctopupNumber: "CTOPUP Number is required" }));
      return;
    }
    setValidating(true);
    try {
      const res = await fetch(
        `${FOSurl}${VALIDATE_CTOPUP_ENDPOINT}?ctopupNumber=${encodeURIComponent(formData.ctopupNumber.trim())}`
      );
      const data = await res.json();
      const valid = res.ok && (data?.valid ?? true);
      setAlertPopupType(valid ? "success" : "warning");
      setAlertPopupMsg(data?.message || (valid ? "CTOPUP number is valid." : "Invalid CTOPUP number."));
      setShowAlertPopup(true);
    } catch (error) {
      console.error("Error validating CTOPUP:", error);
      setAlertPopupType("error");
      setAlertPopupMsg("Something went wrong");
      setShowAlertPopup(true);
    } finally {
      setValidating(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const payload = {
        ssaId: Number(formData.ssaName) || Number(Ssaid) || 0,
        dealerCode: formData.franchiseeCode.trim(),
        franchiseMsisdn: formData.franchiseMsisdn.trim(),
        fosName: formData.fosName.trim(),
        startDate: formData.startDate,
        retailersCovered: Number(formData.outletsCovered),
        mobileNumber: formData.mobileNumber.trim(),
        ctopupNumber: formData.ctopupNumber.trim(),
        commissionBy: (formData.commissionBy || "FRANCHISEE").toUpperCase(),
      };

      const res = await fetch(`${FOSurl}${CREATE_FOS_ENDPOINT}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok) {
        setAlertPopupType("success");
        setAlertPopupMsg(data?.message || "FOS created successfully.");
        setShowAlertPopup(true);
        resetForm();
      } else {
        setAlertPopupType("error");
        setAlertPopupMsg(data?.message || "Failed to create FOS.");
        setShowAlertPopup(true);
      }
    } catch (error) {
      console.error("Error creating FOS:", error);
      setAlertPopupType("error");
      setAlertPopupMsg("Something went wrong");
      setShowAlertPopup(true);
    } finally {
      setSubmitting(false);
    }
  };

  const styles = {
    wrapper: {
      backgroundColor: "#f4f4f6",
      padding: "40px 20px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    },
    container: {
      maxWidth: "900px",
      margin: "0 auto",
    },
    title: {
      fontSize: "24px",
      fontWeight: "500",
      color: "#111",
      marginBottom: "20px",
    },
    card: {
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      padding: "30px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "20px",
    },
    formGroup: {
      display: "flex",
      flexDirection: "column",
    },
    label: {
      fontSize: "14px",
      color: "#333",
      marginBottom: "6px",
      fontWeight: "500",
    },
    required: {
      color: "#ff5722",
      marginLeft: "2px",
    },
    input: {
      height: "42px",
      padding: "0 12px",
      border: "1px solid #e0e0e0",
      borderRadius: "8px",
      backgroundColor: "#ffffff",
      fontSize: "14px",
      color: "#333",
      outline: "none",
    },
    inputWithButton: {
      display: "flex",
      gap: "8px",
    },
    validateBtn: {
      backgroundColor: "#78909c",
      color: "white",
      border: "none",
      borderRadius: "6px",
      padding: "0 12px",
      fontSize: "12px",
      cursor: "pointer",
      whiteSpace: "nowrap",
    },
    radioGroup: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      height: "42px",
    },
    radioOption: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      cursor: "pointer",
    },
    link: {
      fontSize: "12px",
      color: "#2196f3",
      textDecoration: "underline",
      cursor: "pointer",
      marginLeft: "auto",
    },
    actions: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "12px",
      marginTop: "30px",
    },
    btn: {
      padding: "10px 24px",
      borderRadius: "6px",
      fontSize: "14px",
      fontWeight: "500",
      border: "none",
      cursor: "pointer",
      backgroundColor: "#ff5722",
      color: "white",
    },
    note: {
      marginTop: "15px",
      color: "#d32f2f",
      fontSize: "13px",
      fontWeight: "500",
    },
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>FOS Creation</h3>
      </div>

      {configError && (
        <div className="alert alert-danger">{configError}</div>
      )}

      <div style={styles.wrapper}>
        <div style={styles.container}>
          <div style={styles.card}>
            <form onSubmit={handleSubmit}>
              <div style={styles.grid}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    SSA <span style={styles.required}>*</span>
                  </label>
                  <select
                    name="ssaName"
                    value={formData.ssaName}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="">Select SSA</option>
                    {ssas.length > 0 ? (
                      ssas.map((s, idx) => (
                        <option key={idx} value={s.ssaId}>
                          {s.ssaName}
                        </option>
                      ))
                    ) : (
                      <option value={Ssaid}>{Ssaid || "No SSAs"}</option>
                    )}
                  </select>
                  {errors.ssaName && <small style={{ color: "#fc692a" }}>{errors.ssaName}</small>}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Franchisee Code <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    name="franchiseeCode"
                    placeholder="Enter Franchisee Code"
                    value={formData.franchiseeCode}
                    onChange={handleChange}
                    style={styles.input}
                  />
                  {errors.franchiseeCode && <small style={{ color: "#fc692a" }}>{errors.franchiseeCode}</small>}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    FOS Name <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    name="fosName"
                    placeholder="Enter FOS Name"
                    value={formData.fosName}
                    onChange={handleChange}
                    style={styles.input}
                  />
                  {errors.fosName && <small style={{ color: "#fc692a" }}>{errors.fosName}</small>}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Start Date <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    style={styles.input}
                  />
                  {errors.startDate && <small style={{ color: "#fc692a" }}>{errors.startDate}</small>}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    No. of Retailers(outlets) covered <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="number"
                    name="outletsCovered"
                    placeholder="Enter Retailer Count"
                    value={formData.outletsCovered}
                    onChange={handleChange}
                    style={styles.input}
                  />
                  {errors.outletsCovered && <small style={{ color: "#fc692a" }}>{errors.outletsCovered}</small>}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Franchise MSISDN <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    name="franchiseMsisdn"
                    placeholder="Enter Franchise MSISDN"
                    value={formData.franchiseMsisdn}
                    onChange={handleChange}
                    style={styles.input}
                  />
                  {errors.franchiseMsisdn && <small style={{ color: "#fc692a" }}>{errors.franchiseMsisdn}</small>}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Mobile Number <span style={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    name="mobileNumber"
                    placeholder="Enter Mobile Number"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    style={styles.input}
                  />
                  {errors.mobileNumber && <small style={{ color: "#fc692a" }}>{errors.mobileNumber}</small>}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    CTOPUP Number <span style={styles.required}>*</span>
                  </label>
                  <div style={styles.inputWithButton}>
                    <input
                      type="text"
                      name="ctopupNumber"
                      placeholder="Enter CTOPUP Number"
                      value={formData.ctopupNumber}
                      onChange={handleChange}
                      style={{ ...styles.input, width: "100%" }}
                    />
                    <button type="button" style={styles.validateBtn} onClick={handleValidate} disabled={validating}>
                      {validating ? "Validating..." : "Validate"}
                    </button>
                  </div>
                  {errors.ctopupNumber && <small style={{ color: "#fc692a" }}>{errors.ctopupNumber}</small>}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Commission By <span style={styles.required}>*</span>
                  </label>
                  <div style={styles.radioGroup}>
                    <label style={styles.radioOption}>
                      <input
                        type="radio"
                        name="commissionBy"
                        value="FRANCHISEE"
                        checked={formData.commissionBy === "FRANCHISEE"}
                        onChange={handleChange}
                      />
                      Franchisee
                    </label>
                    <label style={styles.radioOption}>
                      <input
                        type="radio"
                        name="commissionBy"
                        value="BSNL"
                        checked={formData.commissionBy === "BSNL"}
                        onChange={handleChange}
                      />
                      BSNL
                    </label>
                    <a href="#order-copy" style={styles.link}>
                      Order Copy
                    </a>
                  </div>
                  {errors.commissionBy && <small style={{ color: "#fc692a" }}>{errors.commissionBy}</small>}
                </div>
              </div>

              <div style={styles.actions}>
                <button type="submit" style={styles.btn} disabled={submitting}>
                  {submitting ? "Submitting..." : "Submit"}
                </button>
                <button type="button" style={styles.btn} onClick={resetForm} disabled={submitting}>
                  Cancel
                </button>
              </div>
            </form>
          </div>

          <p style={styles.note}>
            Note: Addition of FOS can be done from 1st to 7th of the given Month Only.
          </p>
        </div>
      </div>

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={() => setShowAlertPopup(false)}
      />
    </div>
  );
}

export default FosCreation;
