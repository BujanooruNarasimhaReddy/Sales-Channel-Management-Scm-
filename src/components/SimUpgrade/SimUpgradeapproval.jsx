import React, { useEffect, useState } from "react";
import { getSimUpgradeUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import { Link } from "react-router-dom";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";
function SimUpgradeapproval() {
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [months, setMonths] = useState([]);
  const [franchise, setFranchise] = useState([]);  
    const [cats, setCats] = useState([]);  
    const [Incentives, setIncentives] = useState([]);  
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedcat, setSelectedCat] = useState("");
   const [selectedIncent, setSelectedIncent] = useState("");
   const [workflow, setworkflow] = useState("");
   const [remarks, setRemarks] = useState("");
  
  const [SimUpgradeurl, setSimUpgradeUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);
  const [errors, setErrors] = useState({});
const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";

const hrmsid = localStorage.getItem("hrmsid");
const hrmsId = hrmsid?.replace(/"/g, "") || "";

const username1 = localStorage.getItem("username");
const username = username1?.replace(/"/g, "") || "";
  // Fetch Base URL
  useEffect(() => {
    const fetchDealerUrl = async () => {
      try {
        const url = await getSimUpgradeUrl();
        setSimUpgradeUrl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchDealerUrl();
  }, []);

  // Fetch Pending Months
  useEffect(() => {
    if (!SimUpgradeurl) return;

   
    fetchCatgeory();
  }, [SimUpgradeurl]);

      const fetchPendingMonths = async (selectedcat) => {
      try {
       const response = await fetch(
  `${SimUpgradeurl}/api/v1/frc-stv/ssa-approval/pending-months?ssaId=${Ssaid}&categoryId=${selectedcat}`
);

const data = await response.json();

console.log("Pending Months:", data);

setMonths(Array.isArray(data) ? data : []);

      } catch (error) {
        console.error("Error fetching months:", error);
      }
    };
   const fetchCatgeory = async () => {
  try {
    const response = await fetch(
      `${SimUpgradeurl}/api/v1/frc-stv/ssa-approval/categories?ssaId=${Ssaid}`
    );

    const data = await response.json();

    console.log("Categories:", data ? [data] : []);

    setCats(Array.isArray(data) ? data : []);

  } catch (error) {
    console.error("Error fetching categories:", error);
  }
};


  const HandlemonthChange = (e) => {
  const value = e.target.value;
  
  setSelectedMonth(value);

if (value) {
  fetchPendingFranchise(value, selectedcat);
}
};
      const fetchPendingFranchise = async (selectedMonth , selectedcat) => {
      try {
        const response = await fetch(
          `${SimUpgradeurl}/api/v1/frc-stv/ssa-approval/pending-franchises?ssaId=${Ssaid}&month=${selectedMonth}&categoryId=${selectedcat}`
        );
  const data = await response.json();

console.log("Franchise Response:", data);

setFranchise(
  Array.isArray(data) ? data : []
);
      } catch (error) {
        console.error("Error fetching months:", error);
      }
    };
    
const handleCheckboxChange = (contributor, contributors) => {
  const allIds = contributors.map((c) => c.summaryId);

  if (contributor.entityRole === "FRANCHISE") {
    const allSelected = allIds.every((id) =>
      selectedIds.includes(id)
    );

    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allIds);
    }

    return;
  }

  let updatedIds;

  if (selectedIds.includes(contributor.summaryId)) {
    updatedIds = selectedIds.filter(
      (id) => id !== contributor.summaryId
    );
  } else {
    updatedIds = [...selectedIds, contributor.summaryId];
  }

  const nonFranchiseIds = contributors
    .filter((c) => c.entityRole !== "FRANCHISE")
    .map((c) => c.summaryId);

  const allChildrenSelected = nonFranchiseIds.every((id) =>
    updatedIds.includes(id)
  );

  const franchise = contributors.find(
    (c) => c.entityRole === "FRANCHISE"
  );

  if (franchise) {
    if (allChildrenSelected) {
      updatedIds = [
        ...new Set([...updatedIds, franchise.summaryId]),
      ];
    } else {
      updatedIds = updatedIds.filter(
        (id) => id !== franchise.summaryId
      );
    }
  }

  setSelectedIds(updatedIds);
};

const handleSubmit = async (wf) => {
  try {
    const response = await fetch(
      `${SimUpgradeurl}/api/v1/ssa/invoices/approve`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status : "APPROVED",
          invoiceNumber: wf.invoiceNumber,
          ssaId: Ssaid,
          month: selectedMonth ,        
          remarks: remarks || "SSA verified, approved",
          ssaUserHrmsId : hrmsId ,
          ssaUsername: username,
        }),
      }
    );

    const data = await response.json();
    console.log(data);
    
    if (response.ok) {
      setAlertPopupType("success");
      setAlertPopupMsg(
        data.message || "Invoice approved successfully."
      );
      setShowAlertPopup(true);
      clearAllData();
    } else {
      setAlertPopupType("warning");
      setAlertPopupMsg(
        data.message || "Failed to approve invoice."
      );
      setShowAlertPopup(true);
      clearAllData();
    }
  




  } catch (error) {
    console.error(error);
  }
};

const clearAllData = () => {
  setSelectedMonth("");
  setSelectedFranchise("");
  setSelectedCat("");
  setSelectedIds([]);
  setSelectedIncent("");
  setworkflow("");
  setRemarks("");
  setMonths([]);
  setFranchise([]);
  setInvoiceData(null);
  setInvoiceGenerated("");
};

  // Submit Handler
  const handleButtonClick = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!selectedcat) newErrors.selectedcat = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (!selectedFranchise) newErrors.selectedFranchise = "Franchise is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      setLoading(true);

      const response = await fetch(
        `${SimUpgradeurl}/api/v1/frc-stv/ssa-approval/reviews?ssaId=${Ssaid}&month=${selectedMonth}&categoryId=${selectedcat}&franchiseMsisdn=${selectedFranchise}`,
        
        {
          method: "GET",
      
  
        }
      );

      const deData = await response.json();

      console.log("Generate Response:", deData);
if (response.ok) {
  const dataArray = Array.isArray(deData)
    ? deData
    : [];

  setInvoiceData(dataArray);

  if (dataArray.length > 0) {
    const wfId = dataArray[0].id || "";
    setworkflow(wfId);
  }
}
       else {
        setInvoiceGenerated(
          deData.message || "Failed to fetch invoice"
        );
      setShowPopup(true);

      }

    } catch (error) {
      console.error("Error:", error);

      setShowPopup(true);
      setInvoiceGenerated("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Close Popup
  const handleClosePopup = () => {
    setShowPopup(false);
    setInvoiceGenerated("");
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>SIM Upgrade Approval</h3>
      </div>

      <div
        className="card p-4"
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
        }}
      >
        <form onSubmit={handleButtonClick}>
           <div className="row mb-3">
                  <div className="col mb-3">
   <label className="form-label fw-bold">
              Select Category
              <span style={{ color: "#FE7235" }}> *</span>
            </label>
<select
  className="form-select"
  disabled={showAlertPopup}
  value={selectedcat || ""}
  onChange={(e) => {
    const categoryId = e.target.value;

    console.log("Selected:", categoryId);

    setSelectedCat(categoryId);
    fetchPendingMonths(categoryId);
    setErrors((prev) => ({ ...prev, selectedcat: "" }));
  }}
>
  <option value="">Select Category</option>

  {cats?.map((item) => (
    <option
      key={item?.categoryId}
      value={item?.categoryId}
    >
      {item?.categoryShortname || item?.categoryShortname }
    </option>
  ))}
</select>
{errors.selectedcat ? <p style={{ color: "#fc692a" }}>{errors.selectedcat}</p> : ''}
</div>
   <div className="col mb-3">
            <label className="form-label fw-bold ">
              Select Month
              <span style={{ color: "#FE7235" }}> *</span>
            </label>

           <select
  className="form-select"
  disabled={showAlertPopup}
  value={selectedMonth}
  onChange={(e) => {
    HandlemonthChange(e);
    setErrors((prev) => ({ ...prev, selectedMonth: "" }));
  }}
>
  <option value="">Select Month</option>

  {months?.length > 0 ? (
    months.map((item, index) => (
      <option key={index} value={item.elgMonth}>
        {item.elgMonth}
      </option>
    ))
  ) : (
    <option disabled>No Pending Months</option>
  )}
</select>
{errors.selectedMonth ? <p style={{ color: "#fc692a" }}>{errors.selectedMonth}</p> : ''}
             

           
          </div>
          <div className="col mb-3">
   <label className="form-label fw-bold">
              Select Franchise
              <span style={{ color: "#FE7235" }}> *</span>
            </label>
 <select
              className="form-select"
              disabled={showAlertPopup}
              value={selectedFranchise}
              onChange={(e) => {
                setSelectedFranchise(e.target.value);
                setErrors((prev) => ({ ...prev, selectedFranchise: "" }));
              }}
            >
              <option value="">Select Franchise</option>

{franchise?.length > 0 ? (
  franchise.map((item, index) => (
    <option
      key={index}
      value={item.franchiseMsisdn}
    >
      {item.franchiseName} - {item.franchiseMsisdn}
    </option>
  ))
) : (
  <option disabled>No Franchise</option>
)}
            </select>
{errors.selectedFranchise ? <p style={{ color: "#fc692a" }}>{errors.selectedFranchise}</p> : ''}
</div>

           </div>
    
          
        

          <button
            type="submit"
            className="btn text-white"
            style={{
              backgroundColor: "#FE7235",
              minWidth: "120px",
            }}
            disabled={loading || showAlertPopup}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup">
          <div className="popup-content p-4 text-center">
            <p className="mb-4">{invoiceGenerated}</p>
            <center>
  <button
              className="btn text-white"
              style={{ backgroundColor: "#FE7235" }}
              onClick={handleClosePopup}
            >
              OK
            </button>
            </center>
          
          </div>
        </div>
      )}

{invoiceData && invoiceData.length > 0 ? (
  invoiceData.map((wf, index) => (
    <div className="container my-4" key={index} style={{ maxWidth: "850px" }}>
      <div className="card p-4 shadow-sm bg-light border">
        
        {/* 1. Red Warning Instructions */}
        <div className="text-danger fw-bold mb-3 small" style={{ lineHeight: "1.5" }}>
          <p className="m-0">1. PLEASE BE SURE TO TAKE SIGN OF FRANCHISEE/DEALER ON PHYSICAL INVOICE COPY BEFORE CONFIRMING.</p>
          <p className="m-0">2. ONCE CONFIRMED INVOICE WILL BE SENT TO ERP.</p>
          <p className="m-0">3. Concerned Officer has to Generate ERP Document No. and Update the Same in Sancharsoft PAYMENT RELEASE option.</p>
          <p className="m-0">4. After ERP DOCUMENT NO. UPDATE CONFIRMATION , PAYMENT WILL BE RELEASED</p>
        </div>

        {wf.erpStatus === "ERP_APPROVED" && (
          <div className="mb-3">
            <span className="badge" style={{ backgroundColor: "#28a745", color: "#fff", padding: "6px 14px", fontSize: "13px" }}>
              Approved
            </span>
          </div>
        )}

        {/* 2. Invoice Data Grid Table mapped to JSON keys */}
        <div className="table-responsive bg-white">
          <table className="table table-bordered align-middle mb-2 text-secondary" style={{ fontSize: "14px" }}>
            <tbody>
              <tr>
                <td className="fw-bold bg-light" style={{ width: "20%" }}>Invoice Number</td>
                <td style={{ width: "30%" }}>{val(wf.invoiceNumber)}</td>
                <td className="fw-bold bg-light" style={{ width: "20%" }}>Dealer Code</td>
                <td style={{ width: "30%" }}>{val(wf.franchiseMsisdn)}</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Incentive Type</td>
                <td>{val(wf.commissionType)}</td>
                <td className="fw-bold bg-light">Eligible Month</td>
                <td>{val(wf.commissionMonth)}</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Gross Amount</td>
                <td>{rs(wf.taxableAmount)}</td>
                <td className="fw-bold bg-light">TDS</td>
                <td>{rs(wf.tdsAmount)}</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">GST</td>
                <td>{rs(wf.totalGstAmount)}</td>
                <td className="fw-bold bg-light">GST_TDS</td>
                <td>{rs(wf.gstTdsAmount)}</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Invoice Amount</td>
                <td>{rs(wf.invoiceAmount)}</td>
                <td className="fw-bold bg-light">Recovery Amount</td>
                <td>{rs(wf.recoveryAmount)}</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light" colSpan={2}>Net Invoice Amount</td>
                <td colSpan={2} className="fw-bold text-dark">
                  {rs(wf.netInvoiceAmount)}
                </td>
              </tr>
                 <tr>
                <td className="fw-bold bg-light" colSpan={1}>Remarks</td>
                <td colSpan={3} className="fw-bold text-dark">
                    <input
            type="text"
            className="form-control"
            placeholder="Enter remarks"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      

        {/* 3. Centered Confirm Action Button */}
        <div className="d-flex justify-content-center my-3">
          <button
            type="button"
            className="btn btn-sm btn-light border shadow-sm px-4 fw-semibold text-dark"
            style={{ fontSize: "14px", backgroundColor: "#f8f9fa" }}
            onClick={() => handleSubmit(wf)}
            disabled={loading || showAlertPopup}
          >
            {loading ? "Submitting..." : "Confirm"}
          </button>
        </div>

        {/* 4. Green Formula Footer Note */}
        <div className="text-center fw-bold text-success small">
          Note: Invoice amount=(Gross amount-TDS)+GST
        </div>

      </div>
    </div>
  ))
) : invoiceGenerated && !showPopup ? (
  <div className="alert alert-danger mx-auto mt-3" style={{ maxWidth: "850px" }}>
    <p className="mb-0">{invoiceGenerated}</p>
  </div>
) : null}
      <MessagePopup show={showAlertPopup} message={alertPopupMsg} type={alertPopupType} onClose={() => setShowAlertPopup(false)} />
    </div>
  );
}

export default SimUpgradeapproval;
