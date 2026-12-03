import React, { useEffect, useState } from "react";
import { getScmUpgradeUrl } from "../../ConfigLoader";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";

const ssaId = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";

const STAGES = [
  { key: "INVOICE_GENERATED", label: "Invoice Generated", step: 1 },
  { key: "SSA_APPROVAL", label: "SSA Approval", step: 2 },
  { key: "ERP_APPROVAL", label: "ERP Approval", step: 3 },
];

function getCurrentStep(invoice) {
  if (!invoice) return 0;
  if (invoice.erpApprovalStatus === "COMPLETED") return 4;
  if (invoice.ssaApprovalStatus === "COMPLETED") return 3;
  if (invoice.invoiceGenerationStatus === "COMPLETED") return 2;
  return 1;
}

function isRejected(invoice) {
  return invoice?.erpApprovalStatus === "REJECTED";
}

function canReassign(invoice) {
  return isRejected(invoice) || invoice?.erpApprovalStatus === "COMPLETED";
}

function getBadgeColor(invoice) {
  if (isRejected(invoice)) return "#dc3545";
  if (invoice?.erpApprovalStatus === "COMPLETED") return "#28a745";
  if (invoice?.ssaApprovalStatus === "COMPLETED") return "#17a2b8";
  if (invoice?.invoiceGenerationStatus === "COMPLETED") return "#28a745";
  return "#ffc107";
}

function getBadgeText(invoice) {
  if (isRejected(invoice)) return "ERP Rejected";
  if (invoice?.erpApprovalStatus === "COMPLETED") return "ERP Completed";
  if (invoice?.ssaApprovalStatus === "COMPLETED") return "SSA Approved";
  if (invoice?.invoiceGenerationStatus === "COMPLETED") return "Invoice Generated";
  return "Invoice Generated";
}

function StatusStepper({ invoice }) {
  const currentStep = getCurrentStep(invoice);
  const rejected = isRejected(invoice);

  return (
    <div style={{ padding: "12px 0", display: "flex", flexDirection: "column" }}>
      {STAGES.map(function(stage, idx) {
        var isLast = idx === STAGES.length - 1;
        var completed = isLast && rejected ? false : currentStep > stage.step;
        var active = isLast && rejected ? false : currentStep === stage.step;
        var stepRejected = isLast && rejected;
        var showCheck = completed && !stepRejected;

        const circleColor = stepRejected ? "#dc3545" : completed ? "#28a745" : active ? "#FE7235" : "#e0e0e0";
        const lineColor = completed && !stepRejected ? "#28a745" : "#e0e0e0";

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
                    color: stepRejected ? "#fff" : completed || active ? "#fff" : "#999",
                    backgroundColor: circleColor,
                    border: active && !stepRejected ? "3px solid #FE7235" : "none",
                    boxShadow: active && !stepRejected ? "0 0 0 3px rgba(254,114,53,0.3)" : "none",
                    transition: "all 0.3s",
                    flexShrink: 0,
                  }}
                >
                  {stepRejected ? "✕" : showCheck ? "✓" : stage.step}
                </div>
              </div>

              <div style={{ flex: 1, paddingTop: "4px" }}>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: active || completed ? "600" : "400",
                    color: stepRejected ? "#dc3545" : active ? "#FE7235" : completed ? "#28a745" : "#999",
                    lineHeight: "1.2",
                  }}
                >
                  {stepRejected ? "ERP Rejected" : stage.label}
                </span>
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

function SimupgradeTracker() {
  const [SimUpgradeUrl, setSimUpgradeUrl] = useState("");
  const [months, setMonths] = useState([]);
  const [categories, setCategories] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [showErppop, setShowErppop] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [remarks, setRemarks] = useState("");
  const [fetching, setFetching] = useState(false);
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [errors, setErrors] = useState({});

  useEffect(function() {
    async function loadUrl() {
      try {
        var url = await getScmUpgradeUrl();
        setSimUpgradeUrl(url);
      } catch (error) {
        console.error("Error fetching SIM Upgrade URL:", error);
      }
    }
    loadUrl();
  }, []);

  useEffect(function() {
    if (!SimUpgradeUrl) return;
    fetchCategories();
  }, [SimUpgradeUrl]);

  var fetchMonths = async function(catId) {
    if (!catId) return;
    try {
      var res = await fetch(
        SimUpgradeUrl + "/api/v1/ssa/track/" + ssaId + "/months/" + catId
      );
      var data = await res.json();
      setMonths(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching months:", error);
    }
  };

  var fetchCategories = async function() {
    try {
      var res = await fetch(
        SimUpgradeUrl + "/api/v1/ssa/track/categories?ssaId=" + ssaId
      );
      var data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  function handleClosePopup() {
    setShowErppop(false);
  }

  var resubmitToSSA = async function(inv) {
    if (canReassign(inv)) {
      setShowErppop(false);
      try {
        setFetching(true);
        var hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
        var username = localStorage.getItem("username")?.replace(/"/g, "") || "";

        var res = await fetch(SimUpgradeUrl + "/api/v1/invoice/erp-rejected/assign", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            invoiceNo: inv.ctopupno,
            ssaId: (ssaId),
            finalSsaUsername: username,
            finalSsaHrmsId: hrmsId,
            month: inv.elgMonth,
            categoryId: parseInt(selectedCategory),
            franchiseMsisdn: inv.franchiseUserMsisdn,
            remarks: remarks || "ERP correction required"
          })
        });

        var data = await res.json();

        if (res.ok) {
          setAlertPopupMsg(data.message || "Reassigned to SSA successfully");
          setAlertPopupType("success");
          setShowAlertPopup(true);
          setRemarks("");
          loadInvoices(selectedCategory, selectedMonth);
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

  var loadInvoices = async function(categoryId, month) {
    try {
      setFetching(true);
      var url = SimUpgradeUrl + "/api/v1/ssa/track/" + ssaId + "/" + categoryId + "/" + month;
      var res = await fetch(url);
      var data = await res.json();

      if (res.ok) {
        var list = Array.isArray(data) ? data : Array.isArray(data.data) ? data.data : [];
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

  var handleTrack = async function(e) {
    e.preventDefault();
    var newErrors = {};
    if (!selectedCategory) newErrors.selectedCategory = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    loadInvoices(selectedCategory, selectedMonth);
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>SIM Upgrade Tracker</h3>
      </div>

      <div className="card p-4" style={{ backgroundColor: "#f5f5f5", borderRadius: "10px" }}>
        <form onSubmit={handleTrack}>
          <div className="row mb-3">
            <div className="col mb-3">
              <label className="form-label fw-bold">Select Category
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                value={selectedCategory}
                onChange={function(e) {
                  setSelectedCategory(e.target.value);
                  setSelectedMonth("");
                  setInvoices([]);
                  fetchMonths(e.target.value);
                  setErrors(function(prev) {
                    return Object.assign({}, prev, { selectedCategory: "" });
                  });
                }}
              >
                <option value="">Select Categories</option>
                {categories.length > 0 ?
                  categories.map(function(item, idx) {
                    return (
                      <option key={idx} value={item.categoryId}>
                        {val(item.categoryShortname || item.categoryName)}
                      </option>
                    );
                  })
                  :
                  <option disabled>No Categories</option>
                }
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
                onChange={function(e) {
                  setSelectedMonth(e.target.value);
                  setErrors(function(prev) {
                    return Object.assign({}, prev, { selectedMonth: "" });
                  });
                }}
              >
                <option value="">Select Month</option>
                {months.length > 0 ?
                  months.map(function(item, idx) {
                    return <option key={idx} value={item}>{item}</option>;
                  })
                  :
                  <option disabled>No Months</option>
                }
              </select>
              {errors.selectedMonth ? <p style={{ color: "#fc692a" }}>{errors.selectedMonth}</p> : ''}
            </div>

            <div className="col d-flex align-items-end mb-3">
              <button
                type="submit"
                className="btn text-white"
                style={{ backgroundColor: "#FE7235", minWidth: "120px" }}
                disabled={fetching}
              >
                {fetching ? "Tracking..." : "Track"}
              </button>
            </div>
          </div>
        </form>

        {showErppop &&
          <div className="popup mt-5">
            <div
              className="popup-content d-flex flex-column justify-content-center align-items-center p-4"
              style={{ boxShadow: "10px 40px 60px rgba(0,0,0,0.1)", border: "1px solid #fc692a", borderRadius: "8px" }}
            >
              <p className="mb-3 text-center">Please resubmit after the ERP rejection.</p>
              <button className="btn btn-warning text-white px-4" onClick={handleClosePopup} style={{ backgroundColor: "#FE7235" }}>
                OK
              </button>
            </div>
          </div>
        }
      </div>

      {invoices.length > 0 ?
        <div className="mt-4">
          {invoices.map(function(inv, idx) {
            return (
              <div className="card p-4 shadow-sm bg-light border mb-3" key={idx} style={{ borderRadius: "10px" }}>
                <div className="card-header bg-white d-flex justify-content-between align-items-center" style={{ borderTopLeftRadius: "8px", borderTopRightRadius: "8px", borderBottom: "1px solid #eee" }}>
                  <div>
                    <strong>{val(inv.dealerName)}</strong>
                    <span className="ms-3 text-muted small">{val(inv.franchiseUserMsisdn)}</span>
                  </div>
                  {/* <span className="badge" style={{ backgroundColor: getBadgeColor(inv), color: "#fff", padding: "6px 14px", fontSize: "13px" }}>
                    {getBadgeText(inv)}
                  </span> */}
                </div>

                <div className="card-body">
                  <div className="row g-0 align-items-stretch">
                    {/* Column 1: Invoice Details */}
                    <div className="col-md-4 d-flex flex-column" style={{ borderRight: "1px solid #eee", padding: "0 12px" }}>
                      <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Invoice Details</small>
                      <div className="mt-2">
                        <div className="mb-2">
                          <small className="text-muted">Invoice No</small>
                          <p className="mb-0 fw-semibold">{val(inv.ctopupno)}</p>
                        </div>
                        <div className="mb-2">
                          <small className="text-muted">Amount</small>
                          <p className="mb-0 fw-semibold">{rs(inv.invoiceNetAmount)}</p>
                        </div>
                        <div className="mb-2">
                          <small className="text-muted">Eligible Month</small>
                          <p className="mb-0">{val(inv.elgMonth)}</p>
                        </div>
                        <div className="mb-2">
                          <small className="text-muted">Category</small>
                          <p className="mb-0">{val(inv.upgradeType)}</p>
                        </div>
                        <div className="mb-2">
                          <small className="text-muted">SSA</small>
                          <p className="mb-0">{inv.ssaName || `SSA-${ssaId}`}</p>
                        </div>
                        <div>
                          <small className="text-muted">Dealer Type</small>
                          <p className="mb-0">{val(inv.invoiceDealerType)}</p>
                        </div>
                      </div>
                    </div>

                    {/* Column 2: Status Stepper */}
                    <div className="col-md-4 d-flex flex-column" style={{ borderRight: "1px solid #eee", padding: "0 16px" }}>
                      <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Status</small>
                      <div className="mt-2">
                        <StatusStepper invoice={inv} />
                      </div>
                    </div>

                    {/* Column 3: Remarks */}
                    <div className="col-md-4 d-flex flex-column" style={{ padding: "0 16px" }}>
                      <small className="text-muted fw-bold text-uppercase" style={{ fontSize: "11px" }}>Remarks</small>
                      <div className="mt-2" style={{ fontSize: "12px", color: "#555" }}>
                        {inv.remarks ? (
                          <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{val(inv.remarks)}</div>
                        ) : (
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
                              onChange={function(e) { setRemarks(e.target.value); }}
                            />
                          </div>
                          <button
                            type="button"
                            className="btn btn-sm text-white"
                            style={{ backgroundColor: "#FE7235" }}
                            onClick={function() { resubmitToSSA(inv); }}
                            disabled={fetching}
                          >
                            {fetching ? "Processing..." : "Reassign"}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        : fetching ?
          <div className="text-center mt-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2 text-muted fw-medium">Fetching invoices...</p>
          </div>
        : null
      }

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={function() {
          setShowAlertPopup(false);
        }}
      />
    </div>
  );
}

export default SimupgradeTracker;
