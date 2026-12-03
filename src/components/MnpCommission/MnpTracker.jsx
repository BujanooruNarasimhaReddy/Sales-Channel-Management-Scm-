import React, { useEffect, useState } from "react";
import { getMNPUrl } from "../../ConfigLoader";
import MessagePopup from "../common/MessagePopup";

/*
|--------------------------------------------------------------------------
| Stage Configuration
|--------------------------------------------------------------------------
| REG:
|   1. Invoice Generation -> franchiseStatus
|   2. SSA Approval        -> finalSsaStatus
|   3. ERP Approval        -> erpStatus
|
| UN-REG:
|   1. Invoice Generation -> ssaUnregisteredStatus
|   2. SSA Approval        -> finalSsaStatus
|   3. ERP Approval        -> erpStatus
|--------------------------------------------------------------------------
*/

const REG_STAGES = [
  {
    key: "GENERATED",
    label: "Invoice Generation",
    step: 1,
    remarksFields: ["franchiseRemarks"],
  },
  {
    key: "SSA_VERIFIED",
    label: "SSA Approval",
    step: 2,
    remarksFields: ["finalSsaRemarks"],
  },
  {
    key: "APPROVED",
    label: "ERP Approval",
    step: 3,
    remarksFields: ["erpRemarks"],
  },
];

const UNREG_STAGES = [
  {
    key: "GENERATED",
    label: "Invoice Generation",
    step: 1,
    remarksFields: ["ssaUnregisteredRemarks"],
  },
  {
    key: "SSA_VERIFIED",
    label: "SSA Approval",
    step: 2,
    remarksFields: ["finalSsaRemarks"],
  },
  {
    key: "APPROVED",
    label: "ERP Approval",
    step: 3,
    remarksFields: ["erpRemarks"],
  },
];

const REMARKS_LABELS = {
  franchiseRemarks: "Franchise Approval Remarks",
  franchiseApprovalRemarks: "Franchise Approval Remarks",

  ssaUnregisteredRemarks: "SSA Unregistered Remarks",

  ssaApprovalRemarks: "SSA Approval Remarks",
  finalSsaRemarks: "Final SSA Remarks",

  erpRemarks: "ERP Remarks",
};

function upper(value) {
  return String(value || "").trim().toUpperCase();
}

function isRegInvoice(invoice) {
  return upper(invoice?.invoiceType) === "REG";
}

/*
|--------------------------------------------------------------------------
| REG Stage Logic
|--------------------------------------------------------------------------
*/

function getRegStageState(invoice) {
  const franchiseStatus = upper(invoice?.franchiseStatus);
  const finalSsaStatus = upper(invoice?.finalSsaStatus);
  const erpStatus = upper(invoice?.erpStatus);

  // ERP rejected
  if (
    erpStatus === "REJECTED" ||
    erpStatus === "ERP_REJECTED" ||
    erpStatus === "FAILED"
  ) {
    return {
      currentStep: 3,
      rejectedStep: 3,
      rejected: true,
    };
  }

  // ERP approved
  if (
    erpStatus === "APPROVED" ||
    erpStatus === "ERP_APPROVED" ||
    erpStatus === "SUCCESS"
  ) {
    return {
      currentStep: 4,
      rejectedStep: 0,
      rejected: false,
    };
  }

  // Final SSA approved
  if (
    finalSsaStatus === "APPROVED" ||
    finalSsaStatus === "SSA_APPROVED"
  ) {
    return {
      currentStep: 3,
      rejectedStep: 0,
      rejected: false,
    };
  }

  // Franchise approved
  if (
    franchiseStatus === "APPROVED" ||
    franchiseStatus === "FRANCHISE_APPROVED"
  ) {
    return {
      currentStep: 2,
      rejectedStep: 0,
      rejected: false,
    };
  }

  // Nothing approved yet
  return {
    currentStep: 1,
    rejectedStep: 0,
    rejected: false,
  };
}

/*
|--------------------------------------------------------------------------
| UN-REG Stage Logic
|--------------------------------------------------------------------------
*/

function getUnRegStageState(invoice) {
  const ssaUnregisteredStatus = upper(invoice?.ssaUnregisteredStatus);
  const finalSsaStatus = upper(invoice?.finalSsaStatus);
  const erpStatus = upper(invoice?.erpStatus);

  // ERP rejected
  if (
    erpStatus === "REJECTED" ||
    erpStatus === "ERP_REJECTED" ||
    erpStatus === "FAILED"
  ) {
    return {
      currentStep: 3,
      rejectedStep: 3,
      rejected: true,
    };
  }

  // ERP approved
  if (
    erpStatus === "APPROVED" ||
    erpStatus === "ERP_APPROVED" ||
    erpStatus === "SUCCESS"
  ) {
    return {
      currentStep: 4,
      rejectedStep: 0,
      rejected: false,
    };
  }

  // Final SSA approved
  if (
    finalSsaStatus === "APPROVED" ||
    finalSsaStatus === "SSA_APPROVED"
  ) {
    return {
      currentStep: 3,
      rejectedStep: 0,
      rejected: false,
    };
  }

  // SSA Unregistered approved
  if (
    ssaUnregisteredStatus === "APPROVED" ||
    ssaUnregisteredStatus === "SSA_APPROVED"
  ) {
    return {
      currentStep: 2,
      rejectedStep: 0,
      rejected: false,
    };
  }

  // First stage pending
  return {
    currentStep: 1,
    rejectedStep: 0,
    rejected: false,
  };
}

/*
|--------------------------------------------------------------------------
| Reassign Logic
|--------------------------------------------------------------------------
*/

function canReassign(invoice) {
  const erpStatus = upper(invoice?.erpStatus);
  const ssaApprovalStatus = upper(invoice?.ssaApprovalStatus);
  const finalSsaStatus = upper(invoice?.finalSsaStatus);

  return (
    erpStatus === "REJECTED" ||
    erpStatus === "ERP_REJECTED" ||
    ssaApprovalStatus === "APPROVED" ||
    finalSsaStatus === "APPROVED"
  );
}

/*
|--------------------------------------------------------------------------
| Status Stepper
|--------------------------------------------------------------------------
*/

function StatusStepper({ invoice }) {
  const isReg = isRegInvoice(invoice);

  const stages = isReg ? REG_STAGES : UNREG_STAGES;

  const stageState = isReg
    ? getRegStageState(invoice)
    : getUnRegStageState(invoice);

  const {
    currentStep,
    rejectedStep,
    rejected,
  } = stageState;

  // Determine if the overall path should show green progress
  const hasCompletedAny = currentStep > 1 || rejected;
  const allCompleted = currentStep > stages.length;

  // Choose line color based on progression state
  let overallLineColor = "#e0e0e0";
  if (rejected) {
    overallLineColor = "#dc3545";
  } else if (hasCompletedAny) {
    overallLineColor = "#28a745";
  }

  return (
    <div
      style={{
        position: "relative",
        padding: "12px 0",
      }}
    >
      {/* Continuous Absolute Background Line */}
      {stages.length > 1 && (
        <div
          style={{
            position: "absolute",
            left: "15.5px",
            top: "28px",
            bottom: "28px",
            width: "3px",
            backgroundColor: overallLineColor,
            borderRadius: "2px",
            zIndex: 0,
            transition: "background 0.3s",
          }}
        />
      )}

      {/* Stages List */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {stages.map((stage, idx) => {
          const stageRejected =
            rejected && rejectedStep === stage.step;

          const completed =
            !stageRejected && currentStep > stage.step;

          const active =
            !stageRejected && currentStep === stage.step;

          const showCheck =
            completed && !stageRejected;

          /*
          |--------------------------------------------------------------------------
          | Colors
          |--------------------------------------------------------------------------
          */

          let circleColor = "#e0e0e0";
          let textColor = "#999";

          if (stageRejected) {
            circleColor = "#dc3545";
            textColor = "#dc3545";
          } else if (completed) {
            circleColor = "#28a745";
            textColor = "#28a745";
          } else if (active) {
            circleColor = "#FE7235";
            textColor = "#FE7235";
          }

          /*
          |--------------------------------------------------------------------------
          | Remarks
          |--------------------------------------------------------------------------
          */

          const stageRemarks = stage.remarksFields
            .map((field) => ({
              label: REMARKS_LABELS[field] || field,
              value: invoice?.[field],
            }))
            .filter((item) => item.value);

          return (
            <div
              key={stage.key}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                marginBottom:
                  idx !== stages.length - 1 ? "20px" : "0",
              }}
            >
              {/* Circle */}
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  minWidth: "32px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  fontSize: "13px",
                  color:
                    stageRejected || completed || active
                      ? "#fff"
                      : "#999",
                  backgroundColor: circleColor,
                  border:
                    active && !stageRejected
                      ? "3px solid #FE7235"
                      : "none",
                  boxShadow:
                    active && !stageRejected
                      ? "0 0 0 3px rgba(254,114,53,0.3)"
                      : "none",
                  transition: "all 0.3s",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                {stageRejected
                  ? "✕"
                  : showCheck
                  ? "✓"
                  : stage.step}
              </div>

              {/* Stage Content */}
              <div
                style={{
                  flex: 1,
                  paddingTop: "4px",
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight:
                      active || completed || stageRejected
                        ? "600"
                        : "400",
                    color: textColor,
                    lineHeight: "1.2",
                  }}
                >
                  {stageRejected
                    ? "ERP Rejected"
                    : stage.label}
                </span>

                {/* Stage Remarks */}
                {stageRemarks.length > 0 && (
                  <div style={{ marginTop: "4px" }}>
                    {stageRemarks.map((remark, remarkIndex) => (
                      <div
                        key={remarkIndex}
                        style={{
                          fontSize: "11px",
                          color: "#777",
                          lineHeight: "1.4",
                          display: "flex",
                          gap: "4px",
                          alignItems: "flex-start",
                        }}
                      >
                        <span
                          style={{
                            fontWeight: "600",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {remark.label}:
                        </span>

                        <span>{remark.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| Main Component
|--------------------------------------------------------------------------
*/

function MnpTracker() {
  const ssaId =
    localStorage.getItem("ssaId")?.replace(/"/g, "") || "";

  const [MNPurl, setMNPurl] = useState("");
  const [months, setMonths] = useState([]);
  const [categories, setCategories] = useState([]);
  const [invoices, setInvoices] = useState([]);

  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [fetching, setFetching] = useState(false);
  const [showErppop, setShowErppop] = useState(false);

  const [remarks, setRemarks] = useState("");
  const [resubmitting, setResubmitting] = useState(false);

  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");

  const [errors, setErrors] = useState({});

  /*
  |--------------------------------------------------------------------------
  | Load MNP URL
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const loadUrl = async () => {
      try {
        const url = await getMNPUrl();
        setMNPurl(url);
      } catch (error) {
        console.error("Error fetching MNP URL:", error);
      }
    };

    loadUrl();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Load Categories
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!MNPurl) return;

    fetchCategories();
  }, [MNPurl]);

  /*
  |--------------------------------------------------------------------------
  | Fetch Months
  |--------------------------------------------------------------------------
  */

  const fetchMonths = async (catId) => {
    if (!catId || !MNPurl) {
      setMonths([]);
      return;
    }

    try {
      const res = await fetch(
        `${MNPurl}/approval/ssa/invoices/months?ssaId=${ssaId}&categoryId=${catId}`
      );

      const data = await res.json();

      setMonths(
        Array.isArray(data?.data)
          ? data.data
          : []
      );
    } catch (error) {
      console.error(
        "Error fetching months:",
        error
      );

      setMonths([]);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Fetch Categories
  |--------------------------------------------------------------------------
  */

  const fetchCategories = async () => {
    if (!MNPurl) return;

    try {
      const res = await fetch(
        `${MNPurl}/approval/ssa/invoices/categories?ssaId=${ssaId}`
      );

      const data = await res.json();

      setCategories(
        Array.isArray(data?.data)
          ? data.data
          : []
      );
    } catch (error) {
      console.error(
        "Error fetching categories:",
        error
      );

      setCategories([]);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Track Invoices
  |--------------------------------------------------------------------------
  */

  const handleTrack = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!selectedCategory) {
      newErrors.selectedCategory =
        "Category is required";
    }

    if (!selectedMonth) {
      newErrors.selectedMonth =
        "Month is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setInvoices([]);

    try {
      setFetching(true);

      const url =
        `${MNPurl}/approval/ssa/invoices` +
        `?ssaId=${ssaId}` +
        `&month=${encodeURIComponent(selectedMonth)}` +
        `${
          selectedCategory
            ? `&category=${encodeURIComponent(
                selectedCategory
              )}`
            : ""
        }`;

      console.log("MNP Tracker API:", url);

      const res = await fetch(url);

      const data = await res.json();

      console.log(
        "MNP Tracker Response:",
        data
      );

      if (res.ok) {
        const invoiceData = Array.isArray(data?.data)
          ? data.data
          : [];

        setInvoices(invoiceData);

        if (invoiceData.length === 0) {
          setAlertPopupMsg(
            "No invoices found for the selected filters"
          );

          setAlertPopupType("info");
          setShowAlertPopup(true);
        }
      } else {
        setAlertPopupMsg(
          data?.message ||
            "Failed to fetch invoices"
        );

        setAlertPopupType("error");
        setShowAlertPopup(true);

        setInvoices([]);
      }
    } catch (error) {
      console.error(
        "Error fetching invoices:",
        error
      );

      setAlertPopupMsg(
        "Something went wrong"
      );

      setAlertPopupType("error");
      setShowAlertPopup(true);

      setInvoices([]);
    } finally {
      setFetching(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Close ERP Popup
  |--------------------------------------------------------------------------
  */

  const handleClosePopup = () => {
    setShowErppop(false);
  };

  /*
  |--------------------------------------------------------------------------
  | Resubmit To SSA
  |--------------------------------------------------------------------------
  */

  const resubmitToSSA = async (inv) => {
    if (!canReassign(inv)) {
      setShowErppop(true);
      return;
    }

    setShowErppop(false);

    try {
      setResubmitting(true);

      const res = await fetch(
        `${MNPurl}/erp/invoice/re-assign`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            invoiceNo:
              inv.invoiceNumber,
            
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setAlertPopupMsg(
          "Reassigned to Final SSA successfully"
        );

        setAlertPopupType("success");
        setShowAlertPopup(true);

        setRemarks("");

        await handleTrack({
          preventDefault: () => {},
        });
      } else {
        setAlertPopupMsg(
          data?.message ||
            "Reassign failed"
        );

        setAlertPopupType("error");
        setShowAlertPopup(true);
      }
    } catch (error) {
      console.error(
        "Error reassigning:",
        error
      );

      setAlertPopupMsg(
        "Something went wrong"
      );

      setAlertPopupType("error");
      setShowAlertPopup(true);
    } finally {
      setResubmitting(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Render
  |--------------------------------------------------------------------------
  */

  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="head text-black mb-3">
        <h3>MNP Tracker</h3>
      </div>

      {/* Filter Card */}
      <div
        className="card p-4"
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
        }}
      >
        <form onSubmit={handleTrack}>
          <div className="row mb-3">
            {/* Category */}
            <div className="col mb-3">
              <label className="form-label fw-bold">
                Select Category{" "}
                <span
                  style={{
                    color: "#FE7235",
                  }}
                >
                  *
                </span>
              </label>

              <select
                className="form-select"
                value={selectedCategory}
                onChange={(e) => {
                  const value =
                    e.target.value;

                  setSelectedCategory(value);
                  setSelectedMonth("");
                  setInvoices([]);

                  fetchMonths(value);

                  setErrors((prev) => ({
                    ...prev,
                    selectedCategory: "",
                    selectedMonth: "",
                  }));
                }}
              >
                <option value="">
                  Select Category
                </option>

                {categories.length > 0 ? (
                  categories.map(
                    (item, idx) => (
                      <option
                        key={
                          item.categoryId ||
                          idx
                        }
                        value={
                          item.categoryId ||
                          item
                        }
                      >
                        {item.categoryShortName ||
                          item.categoryName ||
                          item}
                      </option>
                    )
                  )
                ) : (
                  <option disabled>
                    No Categories
                  </option>
                )}
              </select>

              {errors.selectedCategory && (
                <p
                  style={{
                    color: "#fc692a",
                    marginTop: "5px",
                  }}
                >
                  {errors.selectedCategory}
                </p>
              )}
            </div>

            {/* Month */}
            <div className="col mb-3">
              <label className="form-label fw-bold">
                Select Month{" "}
                <span
                  style={{
                    color: "#FE7235",
                  }}
                >
                  *
                </span>
              </label>

              <select
                className="form-select"
                value={selectedMonth}
                onChange={(e) => {
                  setSelectedMonth(
                    e.target.value
                  );

                  setErrors((prev) => ({
                    ...prev,
                    selectedMonth: "",
                  }));
                }}
              >
                <option value="">
                  Select Month
                </option>

                {months.length > 0 ? (
                  months.map(
                    (item, idx) => (
                      <option
                        key={idx}
                        value={item}
                      >
                        {item}
                      </option>
                    )
                  )
                ) : (
                  <option disabled>
                    No Months
                  </option>
                )}
              </select>

              {errors.selectedMonth && (
                <p
                  style={{
                    color: "#fc692a",
                    marginTop: "5px",
                  }}
                >
                  {errors.selectedMonth}
                </p>
              )}
            </div>

            {/* Track Button */}
            <div className="col d-flex align-items-end mb-3">
              <button
                type="submit"
                className="btn text-white"
                style={{
                  backgroundColor:
                    "#FE7235",
                  minWidth: "120px",
                }}
                disabled={fetching}
              >
                {fetching
                  ? "Tracking..."
                  : "Track"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* ERP Popup */}
      {showErppop && (
        <div className="popup mt-5">
          <div
            className="popup-content d-flex flex-column justify-content-center align-items-center p-4"
            style={{
              boxShadow:
                "10px 40px 60px rgba(0, 0, 0, 0.1)",
              border:
                "1px solid #fc692a",
              borderRadius: "8px",
            }}
          >
            <p className="mb-3 text-center">
              Please resubmit after the
              ERP rejection.
            </p>

            <button
              className="btn btn-warning text-white px-4"
              onClick={handleClosePopup}
              style={{
                backgroundColor:
                  "#FE7235",
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Invoice List */}
      {invoices &&
      invoices.length > 0 ? (
        <div className="mt-4">
          {invoices.map(
            (inv, idx) => {
              const isReg =
                isRegInvoice(inv);

              const remarkItems = isReg
                ? [
                    {
                      label:
                        "Franchise Approval Remarks",
                      value:
                        inv.franchiseApprovalRemarks ||
                        inv.franchiseRemarks,
                    },
                    {
                      label:
                        "SSA Approval Remarks",
                      value:
                        inv.ssaApprovalRemarks ||
                        inv.finalSsaRemarks,
                    },
                    {
                      label:
                        "ERP Remarks",
                      value:
                        inv.erpRemarks,
                    },
                  ]
                : [
                    {
                      label:
                        "SSA Unregistered Remarks",
                      value:
                        inv.ssaUnregisteredRemarks,
                    },
                    {
                      label:
                        "Final SSA Remarks",
                      value:
                        inv.finalSsaRemarks,
                    },
                    {
                      label:
                        "ERP Remarks",
                      value:
                        inv.erpRemarks,
                    },
                  ];

              const visibleRemarks =
                remarkItems.filter(
                  (remark) =>
                    remark.value
                );

              return (
                <div
                  className="card shadow-sm mb-3 border"
                  key={
                    inv.invoiceNumber ||
                    idx
                  }
                >
                  {/* Card Header */}
                  <div className="card-header bg-light d-flex justify-content-between align-items-center py-3">
                    <div>
                      <strong className="text-dark fs-5">
                        {inv.franchiseUserName ||
                          "N/A"}
                      </strong>

                      <span className="ms-3 text-muted small bg-white border px-2 py-1 rounded">
                        MSISDN:{" "}
                        {inv.franchiseUserMsisdn ||
                          "N/A"}
                      </span>

                      {/* Invoice Type */}
                      <span
                        className="ms-2 small border px-2 py-1 rounded"
                        style={{
                          backgroundColor:
                            isReg
                              ? "#e8f5e9"
                              : "#fff3e0",
                          color: isReg
                            ? "#28a745"
                            : "#FE7235",
                          fontWeight: "600",
                        }}
                      >
                        {inv.invoiceType ||
                          "N/A"}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="card-body">
                    <div className="row">
                      {/* Invoice Details */}
                      <div
                        className="col-md-4"
                        style={{
                          borderRight:
                            "1px solid #eee",
                        }}
                      >
                        <small
                          className="text-muted fw-bold text-uppercase"
                          style={{
                            fontSize:
                              "11px",
                          }}
                        >
                          Invoice Details
                        </small>

                        <div className="mt-2">
                          {/* Invoice Number */}
                          <div className="mb-2">
                            <small className="text-muted">
                              Invoice No
                            </small>

                            <p
                              className="mb-0 fw-semibold text-secondary text-truncate"
                              title={
                                inv.invoiceNumber
                              }
                            >
                              {inv.invoiceNumber ||
                                "-"}
                            </p>
                          </div>

                          {/* Invoice Type */}
                          <div className="mb-2">
                            <small className="text-muted">
                              Invoice Type
                            </small>

                            <p className="mb-0 fw-semibold">
                              {inv.invoiceType ||
                                "-"}
                            </p>
                          </div>

                          {/* Gross Taxable */}
                          <div className="mb-2">
                            <small className="text-muted">
                              Gross Taxable
                            </small>

                            <p className="mb-0 fw-semibold">
                              ₹
                              {inv.grossAmount ||
                                0}
                            </p>
                          </div>

                          {/* Net Invoice Amount */}
                          <div className="mb-2">
                            <small className="text-muted">
                              Net Invoice Amount
                            </small>

                            <p className="mb-0 fw-bold text-success">
                              ₹
                              {inv.invoiceAmount ||
                                0}
                            </p>
                          </div>

                          {/* Commission Month */}
                          <div className="mb-2">
                            <small className="text-muted">
                              Commission Month
                            </small>

                            <p className="mb-0">
                              {inv.elgMonth ||
                                "-"}
                            </p>
                          </div>

                          {/* Circle */}
                          <div className="mb-2">
                            <small className="text-muted">
                              Circle Code
                            </small>

                            <p className="mb-0 text-capitalize text-secondary">
                              {inv.circleCode ||
                                "-"}
                            </p>
                          </div>

                          {/* SSA */}
                          <div>
                            <small className="text-muted">
                              SSA
                            </small>

                            <p className="mb-0">
                              {inv.ssaName ||
                                "-"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Status Stepper */}
                      <div
                        className="col-md-4"
                        style={{
                          borderRight:
                            "1px solid #eee",
                          padding:
                            "0 16px",
                        }}
                      >
                        <small
                          className="text-muted fw-bold text-uppercase"
                          style={{
                            fontSize:
                              "11px",
                          }}
                        >
                          Status
                        </small>

                        <div className="mt-2">
                          <StatusStepper
                            invoice={inv}
                          />
                        </div>
                      </div>

                      {/* Remarks */}
                      <div
                        className="col-md-4"
                        style={{
                          padding:
                            "0 16px",
                        }}
                      >
                        <small
                          className="text-muted fw-bold text-uppercase"
                          style={{
                            fontSize:
                              "11px",
                          }}
                        >
                          Remarks
                        </small>

                        <div
                          className="mt-2"
                          style={{
                            fontSize:
                              "12px",
                            color:
                              "#555",
                          }}
                        >
                          {visibleRemarks.length >
                          0 ? (
                            visibleRemarks.map(
                              (
                                remark,
                                remarkIndex
                              ) => (
                                <div
                                  key={
                                    remarkIndex
                                  }
                                  style={{
                                    marginBottom:
                                      "6px",
                                  }}
                                >
                                  <strong
                                    style={{
                                      fontSize:
                                        "11px",
                                    }}
                                  >
                                    {
                                      remark.label
                                    }
                                    :
                                  </strong>

                                  <div
                                    style={{
                                      color:
                                        "#777",
                                      marginTop:
                                        "1px",
                                    }}
                                  >
                                    {
                                      remark.value
                                    }
                                  </div>
                                </div>
                              )
                            )
                          ) : (
                            <small className="text-muted">
                              No remarks
                              available
                            </small>
                          )}
                        </div>

                        {/* Reassign */}
                        {canReassign(
                          inv
                        ) && (
                          <div className="mt-3 pt-3 border-top">
                            <div className="mb-2">
                              <input
                                type="text"
                                className="form-control form-control-sm p-3"
                                placeholder="Enter remarks for reassign..."
                                value={
                                  remarks
                                }
                                onChange={(
                                  e
                                ) =>
                                  setRemarks(
                                    e.target
                                      .value
                                  )
                                }
                              />
                            </div>

                            <button
                              type="button"
                              className="btn btn-sm text-white"
                              style={{
                                backgroundColor:
                                  "#FE7235",
                              }}
                              onClick={() =>
                                resubmitToSSA(
                                  inv
                                )
                              }
                              disabled={
                                resubmitting
                              }
                            >
                              {resubmitting
                                ? "Processing..."
                                : "Resubmit to SSA"}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>
      ) : fetching ? (
        <div className="text-center mt-5">
          <div
            className="spinner-border text-warning"
            role="status"
          >
            <span className="visually-hidden">
              Loading...
            </span>
          </div>

          <p className="mt-2 text-muted fw-medium">
            Fetching invoices...
          </p>
        </div>
      ) : null}

      {/* Message Popup */}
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

export default MnpTracker;