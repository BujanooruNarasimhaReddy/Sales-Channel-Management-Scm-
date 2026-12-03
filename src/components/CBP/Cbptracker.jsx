import React, { useEffect, useState } from "react";
import { getCbpUrl } from "../../ConfigLoader";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";

const STAGES = [
  { key: "SOURCE_IMPORTED", label: "Invoice Generated", step: 1 },
  { key: "ERP_PENDING", label: "ERP Pending", step: 2 },
];

function getCurrentStep(status) {
  if (!status) return 0;
  const s = status.toUpperCase();
  const stage = STAGES.find((st) => st.key === s);
  return stage ? stage.step : 0;
}

function StatusStepper({ invoiceStatus, workflowStatus }) {
  const getEffectiveStatus = () => {
    const upper = (v) => (v || "").toUpperCase();
    const inv = upper(invoiceStatus);
    const wf = upper(workflowStatus);

    if (wf && wf.startsWith("ERP_")) return "ERP_PENDING";
    if (inv === "SOURCE_IMPORTED" || inv === "GENERATED") return "SOURCE_IMPORTED";
    return "";
  };

  const currentStep = getCurrentStep(getEffectiveStatus());

  return (
    <div style={{ padding: "12px 0", display: "flex", flexDirection: "column" }}>
      {STAGES.map((stage, idx) => {
        const isLast = idx === STAGES.length - 1;
        const completed = currentStep > stage.step;
        const active = currentStep === stage.step;

        return (
          <React.Fragment key={stage.key}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "13px",
                    color: completed || active ? "#fff" : "#999",
                    backgroundColor: completed ? "#28a745" : active ? "#FE7235" : "#e0e0e0",
                    border: active ? "3px solid #FE7235" : "none",
                    boxShadow: active ? "0 0 0 3px rgba(254,114,53,0.3)" : "none",
                    transition: "all 0.3s",
                    flexShrink: 0,
                  }}
                >
                  {completed ? "✓" : stage.step}
                </div>
              </div>

              <div style={{ flex: 1, paddingTop: "4px" }}>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: active || completed ? "600" : "400",
                    color: active ? "#FE7235" : completed ? "#28a745" : "#999",
                    lineHeight: "1.2",
                  }}
                >
                  {stage.label}
                </span>
              </div>
            </div>

            {!isLast && (
              <div style={{ display: "flex", gap: "12px" }}>
                <div
                  style={{
                    width: "3px",
                    height: "24px",
                    backgroundColor: completed ? "#28a745" : "#e0e0e0",
                    marginLeft: "14.5px",
                    borderRadius: "2px",
                    transition: "background 0.3s",
                  }}
                />
                <div />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function Cbptracker() {
  const ssaId = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
  const [CBPurl, setCBPurl] = useState("");
  const [months, setMonths] = useState([]);
  const [categories, setCategories] = useState([]);
  const [invoices, setInvoices] = useState([]);

  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loadUrl = async () => {
      try {
        const url = await getCbpUrl();
        setCBPurl(url);
      } catch (error) {
        console.error("Error fetching CBP URL:", error);
      }
    };
    loadUrl();
  }, []);

  useEffect(() => {
    if (!CBPurl) return;
  
    fetchCategories();
  }, [CBPurl]);

  useEffect(() => {
    if (!CBPurl || !selectedCategory || !selectedMonth) return;
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        handleTrack({ preventDefault: () => {} });
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [CBPurl, selectedCategory, selectedMonth]);

  const fetchMonths = async (catId) => {
    if (!catId) return;
    try {
      const res = await fetch(`${CBPurl}/api/v1/cbp/ssa/track/${ssaId}/months/${catId}`);
      const data = await res.json();
      setMonths(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching months:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${CBPurl}/api/v1/cbp/ssa/track/categories?ssaId=${ssaId}`);
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!selectedCategory) newErrors.selectedCategory = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      setFetching(true);
      const url = `${CBPurl}/api/v1/cbp/ssa/track/${ssaId}/${selectedCategory}/${selectedMonth}`;
      const res = await fetch(url);
      const data = await res.json();

      if (res.ok) {
        const list = Array.isArray(data) ? data : Array.isArray(data.data) ? data.data : [];
        setInvoices(list);
        if (list.length === 0) {
          setAlertPopupMsg("No invoices found for the selected filters");
          setAlertPopupType("info");
          setShowAlertPopup(true);
        }
      } else {
        setAlertPopupMsg(data.message || "Failed to fetch invoices");
        setAlertPopupType("error");
        setShowAlertPopup(true);
        setInvoices([]);
      }
    } catch (error) {
      console.error("Error fetching invoices:", error);
      setAlertPopupMsg("Something went wrong");
      setAlertPopupType("error");
      setShowAlertPopup(true);
    } finally {
      setFetching(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>CBP Tracker</h3>
      </div>

      <div
        className="card p-4"
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
        }}
      >
        <form onSubmit={handleTrack}>
          <div className="row mb-3">
          

            <div className="col mb-3">
              <label className="form-label fw-bold">Select Category
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setSelectedMonth("");
                  setInvoices([]);
                  fetchMonths(e.target.value);
                  setErrors((prev) => ({ ...prev, selectedCategory: "" }));
                }}
              >
                <option value="">Select Category</option>
             {categories.length > 0 ? (
  categories.map((item, idx) => (
    <option key={idx} value={item.categoryId}>
      {val(item.categoryShortname || item.categoryName)}
    </option>
  ))
) : (
  <option disabled>No Categories</option>
)}
              </select>
              {errors.selectedCategory ? <p style={{ color: "#fc692a" }}>{errors.selectedCategory}</p> : ''}
            </div>

              <div className="col mb-3">
              <label className="form-label fw-bold">
                Select Month
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                value={selectedMonth}
                onChange={(e) => {
                  setSelectedMonth(e.target.value);
                  setErrors((prev) => ({ ...prev, selectedMonth: "" }));
                }}
              >
                <option value="">Select Month</option>
                {months.length > 0 ? (
                  months.map((item, idx) => (
                    <option key={idx} value={item}>
                      {item}
                    </option>
                  ))
                ) : (
                  <option disabled>No Months</option>
                )}
              </select>
              {errors.selectedMonth ? <p style={{ color: "#fc692a" }}>{errors.selectedMonth}</p> : ''}
            </div>

            <div className="col d-flex align-items-end mb-3">
              <button
                type="submit"
                className="btn text-white"
                style={{
                  backgroundColor: "#FE7235",
                  minWidth: "120px",
                }}
                disabled={fetching}
              >
                {fetching ? "Tracking..." : "Track"}
              </button>
            </div>
          </div>
        </form>
      </div>

{invoices && invoices.length > 0 ? (
  <div className="mt-4">
    {invoices.map((inv, idx) => (
      <div className="card shadow-sm mb-3 border" key={idx}>
        
        <div className="card-header bg-light d-flex justify-content-between align-items-center">
          <div>
            <strong className="text-dark fs-5">{val(inv.franchiseName)}</strong>
            <span className="ms-3 text-muted small bg-white border px-2 py-1 rounded">
              MSISDN: {val(inv.franchiseMsisdn)}
            </span>
          </div>
        </div>

        <div className="card-body">
          <div className="row">
            {/* Column 1: Invoice Details */}
            <div className="col-md-4" style={{ borderRight: "1px solid #eee" }}>
              <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Invoice Details</small>
              <div className="mt-2">
                <div className="mb-2">
                  <small className="text-muted">Invoice No</small>
                  <p className="mb-0 fw-semibold text-secondary text-truncate" title={inv.invoiceNumber}>
                    {val(inv.invoiceNumber)}
                  </p>
                </div>
                <div className="mb-2">
                  <small className="text-muted">Total Taxable</small>
                  <p className="mb-0 fw-semibold text-dark">{rs(inv.totalTaxableAmount)}</p>
                </div>
                <div className="mb-2">
                  <small className="text-muted">Total Invoice Value</small>
                  <p className="mb-0 fw-bold text-success">{rs(inv.totalInvoiceValue)}</p>
                </div>
                <div className="mb-2">
                  <small className="text-muted">Commission Month</small>
                  <p className="mb-0">{val(inv.transMonth)}</p>
                </div>
                <div>
                  <small className="text-muted">HSN Code</small>
                  <p className="mb-0 text-secondary">{val(inv.hsnCode)}</p>
                </div>
              </div>
            </div>

            {/* Column 2: Status Stepper */}
            <div className="col-md-4" style={{ borderRight: "1px solid #eee", padding: "0 16px" }}>
              <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Status</small>
              <div className="mt-2">
                <StatusStepper
                  invoiceStatus={inv.invoiceStatus}
                  workflowStatus={inv.workflowStatus}
                />
              </div>
            </div>

            {/* Column 3: Remarks */}
            <div className="col-md-4" style={{ padding: "0 16px" }}>
              <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Remarks</small>
              <div className="mt-2" style={{ fontSize: "12px", color: "#555" }}>
                <small className="text-muted">No remarks available</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
) : fetching ? (
  <div className="text-center mt-5">
    <div className="spinner-border text-warning" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
    <p className="mt-2 text-muted fw-medium">Fetching invoices...</p>
  </div>
) : null}

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={() => {setShowAlertPopup(false)
           window.location.reload();}
        }
      />
    </div>
  );
}

export default Cbptracker;




