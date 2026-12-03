import React, { useEffect, useState } from "react";
import { getFosUrl } from "../../ConfigLoader";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";

const STAGES = [
  { key: "SSA_INITIAL", label: "Bill Approval", step: 1, remarksFields: ["initial_ssa_remarks", "initialSsaRemarks"] },
  { key: "FRANCHISE", label: "Invoice Generation", step: 2, remarksFields: ["franchise_remarks", "franchiseRemarks", "ssa_unregistered_remarks", "ssaUnregisteredRemarks"] },
  { key: "SSA_FINAL", label: "SSA Final Approval", step: 3, remarksFields: ["final_ssa_remarks", "finalSsaRemarks"] },
  { key: "ERP", label: "ERP Approval", step: 4, remarksFields: ["erp_remarks", "erpRemarks"] },
];

const REMARKS_LABELS = {
  initial_ssa_remarks: "SSA Initial Remarks",
  initialSsaRemarks: "SSA Initial Remarks",
  franchise_remarks: "Franchise Remarks",
  franchiseRemarks: "Franchise Remarks",
  ssa_unregistered_remarks: "SSA Unregistered Remarks",
  ssaUnregisteredRemarks: "SSA Unregistered Remarks",
  final_ssa_remarks: "Final SSA Remarks",
  finalSsaRemarks: "Final SSA Remarks",
  erp_remarks: "ERP Remarks",
  erpRemarks: "ERP Remarks",
};

const ssaId = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";

const hasValue = (v) =>
  typeof v === "string" ? v.trim() !== "" && v.trim().toUpperCase() !== "NULL" : !!v;

const firstOf = (obj, keys) => {
  for (const key of keys) {
    const value = obj?.[key];
    if (hasValue(value)) return value;
  }
  return "";
};

function getCurrentStep(invoice) {
  if (!invoice) return 0;
  const erpApprovedAt = firstOf(invoice, ["erp_approved_at", "erpApprovedAt"]);
  const finalSsaStatus = (firstOf(invoice, ["final_ssa_status", "finalSsaStatus"]) || "").toUpperCase();
  const franchiseStatus = (firstOf(invoice, ["franchise_status", "franchiseStatus"]) || "").toUpperCase();
  const ssaUnregisteredStatus = (firstOf(invoice, ["ssa_unregistered_status", "ssaUnregisteredStatus"]) || "").toUpperCase();
  const initialSsaStatus = (firstOf(invoice, ["initial_ssa_status", "initialSsaStatus"]) || "").toUpperCase();

  if (erpApprovedAt) return 5;
  if (finalSsaStatus === "APPROVED") return 4;
  if (franchiseStatus === "APPROVED" || ssaUnregisteredStatus === "APPROVED") return 3;
  if (initialSsaStatus === "APPROVED") return 2;
  return 1;
}

function isErpRejected(invoice) {
  return (firstOf(invoice, ["erp_status", "erpStatus"]) || "").toUpperCase() === "REJECTED";
}

function canReassign(invoice) {
  return isErpRejected(invoice) ||
    (firstOf(invoice, ["final_ssa_status", "finalSsaStatus"]) || "").toUpperCase() === "APPROVED";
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
          .filter((r) => hasValue(r.value));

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

function FosTracker() {
  const [FOSurl, setFOSurl] = useState("");
  const [months, setMonths] = useState([]);
  const [categories, setCategories] = useState([]);
  const [invoiceNumbers, setInvoiceNumbers] = useState([]);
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
        const url = await getFosUrl();
        setFOSurl(url);
      } catch (error) {
        console.error("Error fetching FOS URL:", error);
      }
    };
    loadUrl();
  }, []);

  useEffect(() => {
    if (!FOSurl) return;
    fetchCategories();
  }, [FOSurl]);

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${FOSurl}/api/tracker/invoice-categories?ssaId=${ssaId}`);
      const data = await res.json();
      setCategories(
        Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []
      );
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchMonths = async (catId) => {
    if (!catId) return;
    try {
      const res = await fetch(`${FOSurl}/api/tracker/invoice-elg-months?ssaId=${ssaId}&categoryId=${catId}`);
      const data = await res.json();
      setMonths(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching months:", error);
    }
  };

  const fetchInvoiceNumbers = async (month, categoryId) => {
    if (!month || !categoryId) return;
    try {
      const res = await fetch(
        `${FOSurl}/api/tracker/invoice-numbers?ssaId=${ssaId}&categoryId=${categoryId}&elgMonth=${month}`
      );
      const data = await res.json();
      const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
      setInvoiceNumbers(list);
    } catch (error) {
      console.error("Error fetching invoice numbers:", error);
      setInvoiceNumbers([]);
    }
  };

  const getCategoryLabel = (value) => {
    if (!value && value !== 0) return "";
    const category = categories.find((item) =>
      String(firstOf(item, ["categoryId", "category_id", "id"]) || item) === String(value)
    );
    return (category && firstOf(category, ["categoryShortName", "categoryShortname", "categoryName", "name"])) || value;
  };

  const getInvoiceNumber = (item) => {
    if (typeof item === "string" || typeof item === "number") return String(item);
    return firstOf(item, ["invoiceNumber", "invoice_number", "invoiceNo", "billNumber"]) || String(item?.value || "");
  };

  const getInvoiceLabel = (item) => {
    if (typeof item === "string" || typeof item === "number") return String(item);
    return firstOf(item, ["invoiceNumber", "invoice_number", "invoiceNo", "billNumber", "label", "value"]) || "";
  };

  const handleClosePopup = () => {
    setShowErppop(false);
  };

  const resubmitToSSA = async (inv) => {
    if (canReassign(inv)) {
      setShowErppop(false);
      try {
        setFetching(true);
        const res = await fetch(`${FOSurl}/erp/reassign/review`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            invoiceNo: firstOf(inv, ["invoice_number", "invoiceNumber", "invoiceNo", "billNumber"]),
          }),
        });
        const data = await res.json();
        if (res.ok) {
          setAlertPopupMsg("Reassigned to Final SSA successfully");
          setAlertPopupType("success");
          setShowAlertPopup(true);
          handleTrack({ preventDefault: () => {} });
        } else {
          setAlertPopupMsg(data.message || "Reassign failed");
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
    } else {
      setShowErppop(true);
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
      const url = `${FOSurl}/api/tracker/invoice?ssaId=${ssaId}&categoryId=${selectedCategory}&elgMonth=${selectedMonth}`;
      const res = await fetch(url);
      const data = await res.json();

      if (res.ok) {
        let list = Array.isArray(data?.data)
          ? data.data
          : data?.data
          ? [data.data]
          : Array.isArray(data)
          ? data
          : [];
        if (selectedInvoice) {
          list = list.filter((inv) => {
            const invNo = firstOf(inv, ["invoice_number", "invoiceNumber", "invoiceNo", "billNumber"]);
            return invNo === selectedInvoice;
          });
        }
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
        <h3>FOS Tracker</h3>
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
              <label className="form-label fw-bold">
                Select Category
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setSelectedMonth("");
                  setSelectedInvoice("");
                  setInvoiceNumbers([]);
                  setInvoices([]);
                  fetchMonths(e.target.value);
                  setErrors((prev) => ({ ...prev, selectedCategory: "" }));
                }}
              >
                <option value="">Select Categories</option>
                {categories.length > 0 ? (
                  categories.map((item, idx) => (
                    <option key={idx} value={firstOf(item, ["categoryId", "category_id", "id"]) || item}>
                      {firstOf(item, ["categoryShortName", "categoryShortname", "categoryName", "name"]) || ""}
                    </option>
                  ))
                ) : (
                  <option disabled>No Categories</option>
                )}
              </select>
              {errors.selectedCategory ? <p style={{ color: "#fc692a" }}>{errors.selectedCategory}</p> : ""}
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
                  setSelectedInvoice("");
                  setInvoices([]);
                  setErrors((prev) => ({ ...prev, selectedMonth: "" }));
                  if (value) fetchInvoiceNumbers(value, selectedCategory);
                }}
              >
                <option value="">Select Month</option>
                {months.length > 0 ? (
                  months.map((item, idx) => (
                    <option key={idx} value={`${item}`}>
                      {`${item}`}
                    </option>
                  ))
                ) : (
                  <option disabled>No Months</option>
                )}
              </select>
              {errors.selectedMonth ? <p style={{ color: "#fc692a" }}>{errors.selectedMonth}</p> : ""}
            </div>

            <div className="col mb-3">
              <label className="form-label fw-bold">Select Invoice</label>
              <select
                className="form-select"
                value={selectedInvoice}
                onChange={(e) => {
                  setSelectedInvoice(e.target.value);
                  setErrors((prev) => ({ ...prev, selectedInvoice: "" }));
                }}
              >
                <option value="">Select Invoice</option>
                {invoiceNumbers.length > 0 ? (
                  invoiceNumbers.map((item, idx) => (
                    <option key={idx} value={getInvoiceNumber(item)}>
                      {getInvoiceLabel(item)}
                    </option>
                  ))
                ) : (
                  <option disabled>No Invoices Available</option>
                )}
              </select>
              {errors.selectedInvoice ? <p style={{ color: "#fc692a" }}>{errors.selectedInvoice}</p> : ""}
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
                style={{ backgroundColor: "#FE7235" }}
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
                  <strong>{val(firstOf(inv, ["franchise_name", "franchiseName", "franchiseUserName", "dealerName"]))}</strong>
                  <span className="ms-3 text-muted small">
                    {val(firstOf(inv, ["franchise_msisdn", "franchiseMsisdn", "franchiseUserMsisdn"]))}
                  </span>
                </div>
                <span
                  className="badge"
                  style={{
                    backgroundColor:
                      (firstOf(inv, ["initial_ssa_status", "initialSsaStatus"]) || "").toUpperCase() === "APPROVED" ||
                      (firstOf(inv, ["workflow_status", "workflowStatus"]) || "").toUpperCase() === "PAID"
                        ? "#28a745"
                        : (firstOf(inv, ["workflow_status", "workflowStatus"]) || "").toUpperCase() === "SSA_VERIFIED"
                        ? "#17a2b8"
                        : "#ffc107",
                    color: "#fff",
                    padding: "6px 14px",
                    fontSize: "13px",
                  }}
                >
                  {firstOf(inv, ["workflow_status", "workflowStatus"]) || (isErpRejected(inv) ? "ERP Rejected" : "In Progress")}
                </span>
              </div>

              <div className="card-body">
                <div className="row">
                  <div className="col-md-4" style={{ borderRight: "1px solid #eee" }}>
                    <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Invoice Details</small>
                    <div className="mt-2">
                      <div className="mb-2">
                        <small className="text-muted">Invoice No</small>
                        <p className="mb-0 fw-semibold">{val(firstOf(inv, ["invoice_number", "invoiceNumber", "invoiceNo", "billNumber"]))}</p>
                      </div>
                      <div className="mb-2">
                        <small className="text-muted">Amount</small>
                        <p className="mb-0 fw-semibold">{rs(firstOf(inv, ["total_invoice_value", "totalInvoiceValue", "invoiceAmount"]))}</p>
                      </div>
                      <div className="mb-2">
                        <small className="text-muted">Commission Month</small>
                        <p className="mb-0">{val(selectedMonth)}</p>
                      </div>
                      <div className="mb-2">
                        <small className="text-muted">Category</small>
                        <p className="mb-0">{val(getCategoryLabel(selectedCategory))}</p>
                      </div>
                    
                      <div className="mb-2">
                        <small className="text-muted">Commission</small>
                        <p className="mb-0">
                        FOS
                        </p>
                      </div>
                      {/* <div className="mb-2">
                        <small className="text-muted">SSA</small>
                        <p className="mb-0">{firstOf(inv, ["ssaName", "ssa_name", "ssaCode"]) || `SSA-${ssaId}`}</p>
                      </div> */}
                      <div>
                        <small className="text-muted">Dealer Type</small>
                        <p className="mb-0">{inv.is_gst_registered ?? inv.isGstRegistered ?? inv.isGstRegisteredDealer ? "Registered" : "Un-Registered"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-4" style={{ borderRight: "1px solid #eee", padding: "0 16px" }}>
                    <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Status</small>
                    <div className="mt-2">
                      <StatusStepper invoice={inv} />
                    </div>
                  </div>

                  <div className="col-md-4" style={{ padding: "0 16px" }}>
                    <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Remarks</small>
                    <div className="mt-2" style={{ fontSize: "12px", color: "#555" }}>
                      {[
                        { label: "Bill Generation Remarks", value: inv.initial_ssa_remarks || inv.initialSsaRemarks },
                        { label: "Franchise Remarks", value: inv.franchise_remarks || inv.franchiseRemarks },
                        { label: "SSA Unregistered Remarks", value: inv.ssa_unregistered_remarks || inv.ssaUnregisteredRemarks },
                        { label: "Final SSA Remarks", value: inv.final_ssa_remarks || inv.finalSsaRemarks },
                        { label: "ERP Remarks", value: inv.erp_remarks || inv.erpRemarks },
                      ]
                        .filter((r) => hasValue(r.value))
                        .map((r, i) => (
                          <div key={i} style={{ marginBottom: "6px" }}>
                            <strong style={{ fontSize: "11px" }}>{r.label}:</strong>
                            <div style={{ color: "#777", marginTop: "1px" }}>{r.value}</div>
                          </div>
                        ))}
                      {[
                        inv.initial_ssa_remarks,
                        inv.initialSsaRemarks,
                        inv.franchise_remarks,
                        inv.franchiseRemarks,
                        inv.ssa_unregistered_remarks,
                        inv.ssaUnregisteredRemarks,
                        inv.final_ssa_remarks,
                        inv.finalSsaRemarks,
                        inv.erp_remarks,
                        inv.erpRemarks,
                      ].every((v) => !hasValue(v)) && (
                        <small className="text-muted">No remarks available</small>
                      )}
                    </div>

                    {canReassign(inv) && (
                      <div className="mt-3 pt-3 border-top">
                        <div className="mb-2">
                          <input
                            type="text"
                            className="form-control form-control-sm p-3"
                            placeholder="Enter remarks for reassign..."
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                          />
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm text-white"
                          style={{ backgroundColor: "#FE7235" }}
                          onClick={() => resubmitToSSA(inv)}
                          disabled={fetching}
                        >
                          {fetching ? "Processing..." : "Resubmit to SSA"}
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

export default FosTracker;