import React, { useEffect, useState } from "react";
import { getDeffered } from "../../ConfigLoader";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";

const STAGES = [
  { key: "SSA_INITIAL", label: "Bill Approval", step: 1, remarksFields: ["initial_ssa_remarks"] },
  { key: "FRANCHISE", label: "Invoice Genration", step: 2, remarksFields: ["franchise_remarks", "ssa_unregistered_remarks"] },
  { key: "SSA_FINAL", label: "SSA Final Approval", step: 3, remarksFields: ["final_ssa_remarks"] },
  { key: "ERP", label: "ERP Approval", step: 4, remarksFields: ["erp_remarks"] },
];

const REMARKS_LABELS = {
  initial_ssa_remarks: "SSA Initial Remarks",
  franchise_remarks: "Franchise Remarks",
  ssa_unregistered_remarks: "SSA Unregistered Remarks",
  final_ssa_remarks: "Final SSA Remarks",
  erp_remarks: "ERP Remarks",
};

const ssaId = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";

function getCurrentStep(invoice) {
  if (!invoice) return 0;
  const {
    initial_ssa_status,
    franchise_status,
    final_ssa_status,
    ssa_unregistered_status,
    erp_status,
  } = invoice;

  if (erp_status === "APPROVED" ) return 5;
  if (final_ssa_status === "APPROVED" ) return 4;
  if (franchise_status === "APPROVED" || ssa_unregistered_status === "APPROVED") return 3;
  if (initial_ssa_status === "APPROVED") return 2;
  return 1;
}

function isErpRejected(invoice) {
  return invoice?.erp_status === "REJECTED";
}

function canReassign(invoice) {
  return isErpRejected(invoice) || invoice?.erp_status === "APPROVED";
}

function StatusStepper({ invoice }) {
  const currentStep = getCurrentStep(invoice);
  const erpRejected = isErpRejected(invoice);

  return (
    <div style={{ padding: "12px 0", display: "flex", flexDirection: "column" }}>
      {STAGES.map((stage, idx) => {
        const isLast = idx === STAGES.length - 1;
        const completed = isLast && erpRejected ? false : currentStep > stage.step;
        const active = isLast && erpRejected ? false : currentStep === stage.step;
        const rejected = isLast && erpRejected;
        const showCheck = completed && !rejected;

        const stageRemarks = stage.remarksFields
          .map((field) => ({ label: REMARKS_LABELS[field], value: invoice[field] }))
          .filter((r) => r.value);

        const circleColor = rejected ? "#dc3545" : completed ? "#28a745" : active ? "#FE7235" : "#e0e0e0";
        const lineColor = completed && !rejected ? "#28a745" : "#e0e0e0";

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
                    color: rejected ? "#fff" : completed || active ? "#fff" : "#999",
                    backgroundColor: circleColor,
                    border: active && !rejected ? "3px solid #FE7235" : "none",
                    boxShadow: active && !rejected ? "0 0 0 3px rgba(254,114,53,0.3)" : "none",
                    transition: "all 0.3s",
                    flexShrink: 0,
                  }}
                >
                  {rejected ? "✕" : showCheck ? "✓" : stage.step}
                </div>
              </div>

              <div style={{ flex: 1, paddingTop: "4px" }}>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: active || completed ? "600" : "400",
                    color: rejected ? "#dc3545" : active ? "#FE7235" : completed ? "#28a745" : "#999",
                    lineHeight: "1.2",
                  }}
                >
                  {rejected ? "ERP Rejected" : stage.label}
                </span>
                {stageRemarks.length > 0 && (
                  <div style={{ marginTop: "4px", paddingLeft: "0" }}>
                    {stageRemarks.map((r, ri) => (
                      <div
                        key={ri}
                        style={{
                          fontSize: "11px",
                          color: "#777",
                          lineHeight: "1.4",
                          display: "flex",
                          gap: "4px",
                        }}
                      >
                        <span style={{ fontWeight: "600", whiteSpace: "nowrap" }}>{r.label}:</span>
                        <span>{r.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {idx < STAGES.length - 1 && (
              <div style={{ display: "flex", gap: "12px" }}>
                <div
                  style={{
                    width: "3px",
                    height: "24px",
                    backgroundColor: lineColor,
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

function DefferTracker() {
  const [Defferurl, setDefferurl] = useState("");
  const [months, setMonths] = useState([]);
  const [categories, setCategories] = useState([]);
  const [invoice, setInvoice] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [showErppop, setShowErppop] = useState(false);

  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState("");
  const [remarks, setRemarks] = useState("");
  const [fetching, setFetching] = useState(false);

  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loadUrl = async () => {
      try {
        const url = await getDeffered();
        setDefferurl(url);
      } catch (error) {
        console.error("Error fetching Deffer URL:", error);
      }
    };
    loadUrl();
  }, []);

  useEffect(() => {
    if (!Defferurl) return;
  
    fetchCategories();

    
  }, [Defferurl]);

  

  const fetchMonths = async (catId) => {
    if (!catId) return;
    try {
      const res = await fetch(`${Defferurl}/workflow/available-months?ssaId=${ssaId}&categoryId=${catId}`);
      const data = await res.json();
      setMonths(Array.isArray(data.data) ? data.data : []);
    } catch (error) {
      console.error("Error fetching months:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${Defferurl}/workflow/available-categories?ssaId=${ssaId}`);
      const data = await res.json();
      setCategories(Array.isArray(data.data) ? data.data : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

const fetchInvoices = async (month, categoryId) => {
  if (!month || !categoryId) return;
  try {
    const res = await fetch(
      `${Defferurl}/workflow/available-invoices?ssaId=${ssaId}&categoryId=${categoryId}&month=${month}`
    );

    const data = await res.json();

    setInvoice(Array.isArray(data.data) ? data.data : []);
  } catch (error) {
    console.error("Error fetching invoices:", error);
    setInvoice([]);
  }
  };

    const handleClosePopup = async (inv) => {
setShowErppop(false);
    }
  

  const resubmitToSSA = async (inv) => {
console.log(inv.erp_status)
    if (canReassign(inv)){
      setShowErppop(false);
   try {
      setFetching(true);
  

      const res = await fetch(`${Defferurl}/erp/reassign/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoiceNo : inv.invoice_number,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setAlertPopupMsg(data.message);
        setAlertPopupType("success");
        setShowAlertPopup(true);
        fetchInvoices(selectedMonth, selectedCategory);
      } else {
        setAlertPopupMsg(data.message);
        setAlertPopupType("error");
        setShowAlertPopup(true);
      }
    } catch (error) {
      console.error("Error reassigning:", error);
      setAlertPopupMsg("Something went wrong");
      setAlertPopupType("error");
      setShowAlertPopup(true);
    } finally {
      setFetching(false);
    }
    }
    else{
      setShowErppop(true);
    }
 
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!selectedCategory) newErrors.selectedCategory = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
      // if (!selectedInvoice) newErrors.selectedInvoice = "Invoice is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      setFetching(true);
      const url = `${Defferurl}/workflow/status?month=${selectedMonth}&ssaId=${ssaId}&categoryId=${selectedCategory}&invoice_number=${selectedInvoice}`;
      const res = await fetch(url);
      const data = await res.json();

      if (res.ok) {
        setInvoices(Array.isArray(data.data) ? data.data : []);
        if (!data.data || data.data.length === 0) {
          setAlertPopupMsg("No invoices found for the selected filters");
          setAlertPopupType("info");
          setShowAlertPopup(true);
        }
      } else {
        setAlertPopupMsg(data.message);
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
        <h3>Deferred Tracker</h3>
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
                  setInvoice([]);
                  setInvoices([]);
                  fetchMonths(e.target.value);
                  setErrors((prev) => ({ ...prev, selectedCategory: "" }));
                }}
              >
                <option value="">Select Categories</option>
             {categories.length > 0 ? (
  categories.map((item, idx) => (
    <option key={idx} value={item.categoryId}>
      {item.categoryShortname || item.categoryName || ""}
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
                  const value = e.target.value;
                  setSelectedMonth(value);
                  setErrors((prev) => ({ ...prev, selectedMonth: "" }));
                  if (value) fetchInvoices(value, selectedCategory);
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
<div className="col mb-3">
  <label className="form-label fw-bold">Select Invoice</label>

  <select
    className="form-select"
    value={selectedInvoice}
    onChange={(e) => {
      setSelectedInvoice(e.target.value);
      setErrors((prev) => ({
        ...prev,
        selectedInvoice: "",
      }));
    }}
  >
    <option value="">Select Invoice</option>

  {invoice.length > 0 ? (
  invoice.map((item, idx) => (
    <option key={idx} value={item}>
      {item}
    </option>
  ))
) : (
  <option disabled>No Invoices Available</option>
)}
  </select>

  {errors.selectedInvoice && (
    <p style={{ color: "#fc692a" }}>
      {errors.selectedInvoice}
    </p>
  )}
</div>

            
          </div>
          <div className="col d-flex align-items-end mb-3 ms-3">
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
        </form>

{showErppop && (
  <div className="popup mt-5">
    <div
      className="popup-content d-flex flex-column justify-content-center align-items-center p-4"
      style={{
        boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
        border: "1px solid #fc692a",
        borderRadius: "8px",
      }}
    >
      <p className="mb-3 text-center">
        Please resubmit after the ERP rejection.
      </p>

      <button
        className="btn btn-warning text-white px-4"
        onClick={handleClosePopup}
        style={{ backgroundColor: "#FE7235", }}
      >
        OK
      </button>
    </div>
  </div>
)}

      </div>

      {invoices.length > 0 ? (
        <div className="mt-4">
          {invoices.map((inv, idx) => (
            <div className="card shadow-sm mb-3" key={idx}>
              <div className="card-header bg-light d-flex justify-content-between align-items-center">
                <div>
                  <strong>{val(inv.franchise_name)}</strong>
                  <span className="ms-3 text-muted small">
                    {val(inv.franchise_msisdn)}
                  </span>
                </div>
                <span
                  className="badge"
                  style={{
                    backgroundColor:
                      inv.initial_ssa_status === "APPROVED" || inv.workflow_status === "PAID"
                        ? "#28a745"
                        : inv.workflow_status === "SSA_VERIFIED"
                        ? "#17a2b8"
                        : "#ffc107",
                    color: "#fff",
                    padding: "6px 14px",
                    fontSize: "13px",
                  }}
                >
                  {val(inv.workflow_status)}
                </span>
              </div>

              <div className="card-body">
                <div className="row">
                  {/* Column 1: Invoice Details */}
                  <div className="col-md-4" style={{ borderRight: "1px solid #eee" }}>
                    <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Invoice Details</small>
                    <div className="mt-2">
                      <div className="mb-2">
                        <small className="text-muted">Invoice No</small>
                        <p className="mb-0 fw-semibold">{val(inv.invoice_number)}</p>
                      </div>
                      <div className="mb-2">
                        <small className="text-muted">Amount</small>
                        <p className="mb-0 fw-semibold">{rs(inv.total_invoice_value)}</p>
                      </div>
                      <div className="mb-2">
                        <small className="text-muted">Commission Month</small>
                        <p className="mb-0">{val(inv.elgMonth)}</p>
                      </div>
                      <div className="mb-2">
                        <small className="text-muted">Category</small>
                        <p className="mb-0">{val(inv.commission_type)}</p>
                      </div>
                      <div className="mb-2">
                        <small className="text-muted">SSA</small>
                        <p className="mb-0">{inv.ssaName || `SSA-${ssaId}`}</p>
                      </div>
                      <div>
                        <small className="text-muted">Invoice Type</small>
                        <p className="mb-0">{inv.is_gst_registered ? "Registered" : "Un-Registered"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Column 2: Status Stepper */}
                  <div className="col-md-4" style={{ borderRight: "1px solid #eee", padding: "0 16px" }}>
                    <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Status</small>
                    <div className="mt-2">
                      <StatusStepper invoice={inv} />
                    </div>
                  </div>

                  {/* Column 3: Remarks */}
                  <div className="col-md-4" style={{ padding: "0 16px" }}>
                    <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Remarks</small>
                    <div className="mt-2" style={{ fontSize: "12px", color: "#555" }}>
                      {[
                        { label: "Bill Generation Remarks", value: inv.initial_ssa_remarks },
                        { label: "Franchise Remarks", value: inv.franchise_remarks },
                        { label: "SSA Unregistered Remarks", value: inv.ssa_unregistered_remarks },
                        { label: "Final SSA Remarks", value: inv.final_ssa_remarks },
                        { label: "ERP Remarks", value: inv.erp_remarks },
                      ]
                        .filter((r) => r.value)
                        .map((r, i) => (
                          <div key={i} style={{ marginBottom: "6px" }}>
                            <strong style={{ fontSize: "11px" }}>{r.label}:</strong>
                            <div style={{ color: "#777", marginTop: "1px" }}>{r.value}</div>
                          </div>
                        ))}
                      {[
                        inv.initial_ssa_remarks,
                        inv.franchise_remarks,
                        inv.ssa_unregistered_remarks,
                        inv.final_ssa_remarks,
                        inv.erp_remarks,
                      ].every((v) => !v) && (
                        <small className="text-muted">No remarks available</small>
                      )}
                    </div>

                    {canReassign(inv) && (
                      <div className="mt-3 pt-3 border-top">
                       
                        <button
                          type="button"
                          className="btn btn-sm text-white"
                          style={{ backgroundColor: "#FE7235" }}
                          onClick={() => resubmitToSSA(inv)}
                          disabled={fetching}
                        >
                          {fetching ? "Processing..." : "Resubmit"}
                        </button>
                      </div>
                    )}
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
          <p className="mt-2 text-muted">Fetching invoices...</p>
        </div>
      ) : null}

    <MessagePopup
  show={showAlertPopup}
  message={alertPopupMsg}
  type={alertPopupType}
  onClose={() => {
    setShowAlertPopup(false);
  }}
/>
    </div>

  );
}

export default DefferTracker;





