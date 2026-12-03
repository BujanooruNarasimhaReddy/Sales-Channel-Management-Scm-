import React, { useEffect, useState } from "react";
import { getFrcUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import { Link } from "react-router-dom";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";
function Frcapproval() {
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [remarks, setRemarks] = useState({});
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
  
  const [FRcurl, setFRCurl] = useState("");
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
        const url = await getFrcUrl();
        setFRCurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchDealerUrl();
  }, []);

  // Fetch Pending Months
  useEffect(() => {
    if (!FRcurl) return;

   
     fetchCatgeory(Ssaid);
  }, [FRcurl]);

      const fetchPendingMonths = async (selectedcat ,Ssaid) => {
      try {
       const response = await fetch(
  `${FRcurl}/api/v1/frc-stv/ssa/pending-months?ssaId=${Ssaid}&categoryId=${selectedcat}`
);

const data = await response.json();

console.log("Pending Months:", data);

setMonths(Array.isArray(data) ? data : []);

      } catch (error) {
        console.error("Error fetching months:", error);
      }
    };
   const fetchCatgeory = async (Ssaid) => {
  try {
    const response = await fetch(
      `${FRcurl}/api/v1/frc-stv/ssa/categories?ssaId=${Ssaid}`
    );

    const data = await response.json();

    console.log("Categories:", data ? [data] : []);

    setCats(Array.isArray(data) ? data : []);

  } catch (error) {
    console.error("Error fetching categories:", error);
  }
};


    //   try {
    //     const response = await fetch(
    //       `${FRcurl}/api/v1/master/incentive-types`
    //     );

    //     const data = await response.json();

    //     console.log("Pending Months:", data);

    //     setIncentives(Array.isArray(data) ? data : []);
    //   } catch (error) {
    //     console.error("Error fetching months:", error);
    //   }
    // };
   
  const HandlemonthChange = (e) => {
  const value = e.target.value;
  
  setSelectedMonth(value);

if (value) {
  fetchPendingFranchise(value, selectedcat, Ssaid);
}
};
      const fetchPendingFranchise = async (selectedMonth , selectedcat , Ssaid) => {
      try {
        const response = await fetch(
          `${FRcurl}/api/v1/frc-stv/ssa/pending-franchises?ssaId=${Ssaid}&month=${selectedMonth}&categoryId=${selectedcat}`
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

  // FRANCHISE checkbox clicked
  if (contributor.entityRole === "FRANCHISE") {
    const allSelected = allIds.every((id) =>
      selectedIds.includes(id)
    );

    if (allSelected) {
      // uncheck all
      setSelectedIds([]);
    } else {
      // check all
      setSelectedIds(allIds);
    }

    return;
  }

  // Normal checkbox logic
  let updatedIds;

  if (selectedIds.includes(contributor.summaryId)) {
    updatedIds = selectedIds.filter(
      (id) => id !== contributor.summaryId
    );
  } else {
    updatedIds = [...selectedIds, contributor.summaryId];
  }

  // auto check/uncheck franchise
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
  if (!wf.invoiceNumber) {
    setAlertPopupMsg("Invoice number not found");
    setAlertPopupType("warning");
    setShowAlertPopup(true);
    return;
  }
  try {
    setLoading(true);
    const response = await fetch(
      `${FRcurl}/api/v1/frc-stv/ssa/invoices/approve`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: "APPROVED",
          invoiceNumber: wf.invoiceNumber,
          ssaId: Ssaid,
          month: selectedMonth,
          categoryId: selectedcat,
          remarks: remarks[wf.invoiceNumber] || "",
          ssaUserHrmsId: hrmsId,
          ssaUsername: username,
        }),
      }
    );

    const data = await response.json();
    console.log(data);
    
    if (response.ok) {
      setAlertPopupType("success");
      setAlertPopupMsg(data.message || "Invoice approved successfully.");
      setShowAlertPopup(true);
    } else {
      setAlertPopupType("warning");
      setAlertPopupMsg(data.message || "Failed to approve invoice.");
      setShowAlertPopup(true);
    }
  } catch (error) {
    console.error(error);
    setAlertPopupMsg("Server error");
    setAlertPopupType("error");
    setShowAlertPopup(true);
  } finally {
    setLoading(false);
  }
};

const clearAllData = () => {
  setSelectedMonth("");
  setSelectedFranchise("");
  setSelectedCat("");
  setSelectedIds([]);
  setSelectedIncent("");
  setRemarks({});
  setworkflow("");
  setMonths([]);
  setFranchise([]);
  setInvoiceData(null);
  setInvoiceGenerated("");
  window.location.reload();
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
        `${FRcurl}/api/v1/frc-stv/ssa/reviews?ssaId=${Ssaid}&month=${selectedMonth}&categoryId=${selectedcat}&franchiseMsisdn=${selectedFranchise}`,
        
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
        <h3>FRC Commission Approval</h3>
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
    fetchPendingMonths(categoryId, Ssaid);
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
  <option key={index} value={item}>
    {item}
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
              Select Frnachise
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
              <option value="">Select Frnachise</option>

{franchise?.length > 0 ? (
  franchise.map((item, index) => (
    <option
      key={index}
      value={item.franchiseMsisdn}
    >
      {item.franchiseName}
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
          <div className="card shadow-sm mb-4 mt-3 border-secondary" key={index} style={{ backgroundColor: "#f8f9fa" }}>
      <div className="card-body p-4">

        {/* Instructions Header Block */}
        <div className="text-danger fw-bold small mb-4 lh-base text-uppercase" style={{ letterSpacing: "0.5px" }}>
          <div>1. PLEASE BE SURE TO TAKE SIGN OF FRANCHISEE/DEALER ON PHYSICAL INVOICE COPY BEFORE CONFIRMING.</div>
          <div>2. ONCE CONFIRMED INVOICE WILL BE SENT TO ERP.</div>
          <div>3. Concerned Officer has to Generate ERP Document No. and Update the Same in Sancharsoft PAYMENT RELEASE option.</div>
          <div>4. After ERP DOCUMENT NO. UPDATE CONFIRMATION , PAYMENT WILL BE RELEASED</div>
        </div>

        {/* Structured Grid Info Table */}
        <div className="table-responsive bg-white rounded shadow-sm border">
          <table className="table table-bordered mb-0 align-middle text-secondary" style={{ fontSize: "15px" }}>
            <tbody>
              <tr>
                <td className="fw-bold bg-light" style={{ width: "20%" }}>Invoice Number</td>
                <td style={{ width: "30%" }}>{val(wf.invoiceNumber)}</td>
                <td className="fw-bold bg-light" style={{ width: "20%" }}>Dealer Code</td>
                <td style={{ width: "30%" }}>{val(wf.dealerCode)}</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Commission Type</td>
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
                <td className="fw-bold bg-light">Net Invoice Amount</td>
                <td colSpan="3" className="fw-semibold text-dark">{rs(wf.netInvoiceAmount)}</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">ERP Remarks</td>
                <td colSpan="3" className="fw-semibold text-dark">{val(wf.remarks)}</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Remarks</td>
                <td colSpan="3">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Enter approval remarks..."
                    value={remarks[wf.invoiceNumber] || ""}
                    onChange={(e) =>
                      setRemarks({ ...remarks, [wf.invoiceNumber]: e.target.value })
                    }
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Action Button */}
        <div className="text-center mt-4">
          <button
            type="button"
            className="btn btn-light border border-secondary px-4 py-1 shadow-sm text-dark fw-normal"
            style={{ borderRadius: "4px", fontSize: "14px" }}
            onClick={() => handleSubmit(wf)}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Confirm"}
          </button>
        </div>

        {/* Footnote Formula */}
        <div className="text-center text-success fw-bold mt-3 small">
          Note: Invoice amount=(Gross amount-TDS)+GST
        </div>

      </div>
    </div>
        ))
      ) : invoiceGenerated && !showPopup ? (
        <div className="alert alert-danger">
          <p className="mb-0">{invoiceGenerated}</p>
        </div>
      ) : null}
      <MessagePopup show={showAlertPopup} message={alertPopupMsg} type={alertPopupType} onClose={() => { setShowAlertPopup(false); clearAllData(); }} />
    </div>
  );
}

export default Frcapproval;
