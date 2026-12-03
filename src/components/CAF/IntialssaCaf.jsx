import React, { useEffect, useState } from "react";
import { getCAFUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import { Link } from "react-router-dom";
import MessagePopup from "../common/MessagePopup";
import { val, rs, pct } from "../common/displayValue";

function IntialssaCaf() {
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [errors, setErrors] = useState({});
  const [months, setMonths] = useState([]);
  const [franchise, setFranchise] = useState([]);  
    const [cats, setCats] = useState([]);  
    const [remarks, setRemarks] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedcat, setSelectedCat] = useState("");
   
   const [workflow, setworkflow] = useState("");
  
  const [CAFurl, setCAFurl] = useState("");
  const [configError, setConfigError] = useState("");
  const [loading, setLoading] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);
  const [Insideinvoice, setInsideinvoice] = useState(null);
const itemId = (item) => item.summaryId ?? item.workflowId ?? item.billNo ?? item.ctopupNo;
const resetForm = () => {
  setSelectedMonth("");
  setSelectedFranchise("");
  setSelectedCat("");
  setRemarks("");
  setSelectedIds([]);
  
  setInvoiceData(null);
  setworkflow("");
  setMonths([]);
  setFranchise([]);
  // window.location.reload();
};

const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
const hrmsId =
  localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";

const username =
  localStorage.getItem("username")?.replace(/"/g, "") || "";
  // Fetch Base URL
  useEffect(() => {
    const fetchDealerUrl = async () => {
      try {
        const url = await getCAFUrl();
        if (!url) {
          const msg = "CAF service URL not found in config.json. Please contact administrator.";
          setConfigError(msg);
          console.error(msg);
          return;
        }
        setCAFurl(url);
      } catch (error) {
        const msg = "Failed to load CAF service configuration.";
        setConfigError(msg);
        console.error(msg, error);
      }
    };

    fetchDealerUrl();
  }, []);

  // Fetch Pending Months
  useEffect(() => {
    if (!CAFurl) return;
    fetchCategory();
  }, [CAFurl]);

      const fetchPendingMonths = async (selectedcat) => {
      try {
        const response = await fetch(
          `${CAFurl}/postpaid-caf/api/bill/approval-month?ssaId=${Ssaid}&categoryId=${selectedcat}`
        );
        const data = await response.json();
        setMonths(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching months:", error);
      }
    };
     const fetchCategory = async () => {
      try {
        const response = await fetch(
          `${CAFurl}/postpaid-caf/api/bill/approval-category?ssaId=${Ssaid}`
        );

        const data = await response.json();

        setCats(
  Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []
);
      } catch (error) {
        const msg = "Error fetching categories. Please try again.";
        console.error(msg, error);
        setConfigError(msg);
      }
    };

   

const handlecatchange = (e) => {
  const value = e.target.value;

  setSelectedCat(value);
  setSelectedMonth("");
  setSelectedFranchise("");

  if (value) {
    fetchPendingMonths(value);
  } else {
    setMonths([]);
     setFranchise([]);
  }

  setErrors((prev) => ({
    ...prev,
    selectedcat: "",
  }));
};

  const HandlemonthChange = (e) => {
  const value = e.target.value;
  
  setSelectedMonth(value);

  if (value) {
      fetchPendingFranchise(value, selectedcat);
    }
    else{
      setFranchise([]);
      setSelectedFranchise("");
    }
};




      const fetchPendingFranchise = async (selectedMonth, selectedcat) => {
      try {
        const response = await fetch(
          `${CAFurl}/postpaid-caf/api/bill/approval-dealercode?ssaId=${Ssaid}&categoryId=${selectedcat}&eligibleMonth=${selectedMonth}`
        );
        const data = await response.json();
       
      setFranchise(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching months:", error);
      }
    };
    
const handleCheckboxChange = (item) => {
  const billNo = itemId(item);
  setSelectedIds((prev) =>
    prev.includes(billNo) ? prev.filter((x) => x !== billNo) : [...prev, billNo]
  );
};
const Billapproval = async (contributors) => {
  try {
    setLoading(true);

    const selectedBillNos = invoiceData
      .filter((item) => selectedIds.includes(itemId(item)))
      .map((item) => item.billNo)
      .filter(Boolean);

    if (selectedBillNos.length === 0) {
      setAlertPopupMsg("Please select at least one bill");
      setAlertPopupType("warning");
      setShowAlertPopup(true);
      return;
    }

    const response = await fetch(
      `${CAFurl}/postpaid-caf/api/bill/approve`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
  billNo: selectedBillNos.join(","),
  status: "BILL_APPROVED",
  remarks: "All documents verified, approved for payout.",
  ssaId: parseInt(Ssaid),
  month: selectedMonth,
  hrmsId: hrmsId,
  categoryId: selectedcat,
  franchiseMsisdn: selectedFranchise,
  ssaUserName: username
        }),
      }
    );

    const data = await response.json();
if (response.ok) {
  setAlertPopupMsg(data.message);
  setAlertPopupType("success");
  setShowAlertPopup(true);
  resetForm();
  console.log(data);
} else {
  setAlertPopupMsg(data.message);
  setAlertPopupType("error");
  setShowAlertPopup(true);
}
  } catch (error) {
    console.error("Error:", error);
    setAlertPopupMsg("Server error");
    setAlertPopupType("error");
    setShowAlertPopup(true);
  } finally {
    setLoading(false);
  }
};

const ApproveAll = async () => {
  try {
    setLoading(true);

    const response = await fetch(
      `${CAFurl}/postpaid-caf/api/bill/approve-all`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          remarks: remarks || "Approved for payout",
          ssaId: Ssaid,
          month: selectedMonth,
          hrmsId: hrmsId,
          categoryId: selectedcat,
          franchiseMsisdn: selectedFranchise,
          ssaUserName: username
        }),
      }
    );

    const data = await response.json();
    if (response.ok) {
      setAlertPopupMsg(data.message);
      setAlertPopupType("success");
      setShowAlertPopup(true);
      resetForm();
    } else {
      setAlertPopupMsg(data.message);
      setAlertPopupType("error");
      setShowAlertPopup(true);
    }
  } catch (error) {
    console.error("Error:", error);
    setAlertPopupMsg("Server error");
    setAlertPopupType("error");
    setShowAlertPopup(true);
  } finally {
    setLoading(false);
  }
};

const Totalapproval = async () => {
  if (!workflow) {
    setAlertPopupMsg("Workflow ID not found");
    setAlertPopupType("warning");
    setShowAlertPopup(true);
    return;
  }
  try {
    setLoading(true);

    const response = await fetch(
      `${CAFurl}/ssa/reviews/approve`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: "APPROVED",
          remarks: remarks,
          franchiseMsisdn: selectedFranchise,
          ssaId: parseInt(Ssaid),
          month: selectedMonth,
          categoryId: selectedcat,
          summaryIds: selectedIds.length > 0 ? selectedIds : invoiceData?.map(itemId),
          initialSsaUserHrmsId: hrmsId,
          initialSsaUsername: username
        }),
      }
    );

    const data = await response.json();

  if (response.ok) {
  setAlertPopupMsg(data.message);
  setAlertPopupType("success");
  setShowAlertPopup(true);
  resetForm();
  console.log(data);
} else {
  setAlertPopupMsg(data.message);
  setAlertPopupType("error");
  setShowAlertPopup(true);
}
  } catch (error) {
    console.error("Error:", error);
    setAlertPopupMsg("Server error");
    setAlertPopupType("error");
    setShowAlertPopup(true);
  } finally {
    setLoading(false);
  }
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
      setInvoiceData([]);
      setInsideinvoice([]);
      return;
    }
    setErrors({});

    try {
      setLoading(true);

      const response = await fetch(
        `${CAFurl}/postpaid-caf/api/bill/pending?month=${selectedMonth}&franchiseMsisdn=${selectedFranchise}&ssaId=${Ssaid}&categoryId=${selectedcat}`,
        {
          method: "GET",
        }
      );

      const deData = await response.json();

      console.log("Generate Response:", deData);
      const rawList = Array.isArray(deData?.data) ? deData.data : Array.isArray(deData) ? deData : [];
      if (response.ok && deData?.statusCode === 2000) {
        setInvoiceData(rawList);
        setworkflow(rawList[0]?.workflowId ?? rawList[0]?.id ?? "");
      } else {
        setInvoiceGenerated(deData?.message || "No data found");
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

  const handleLinkclick = async (invoiceNo, franchiseMsisdn) => {
  try {
    setLoading(true);

    const response = await fetch(
      `${CAFurl}/postpaid-caf/api/bill/pending-invoice-details?invoiceNumber=${invoiceNo}&month=${selectedMonth}&franchiseMsisdn=${selectedFranchise}&ssaId=${Ssaid}&categoryId=${selectedcat}`,
      {
        method: "GET",
      }
    );

    const deData = await response.json();

    console.log("Generate Response:", deData);

    if (response.ok) {
      const rawList = Array.isArray(deData?.data) ? deData.data : Array.isArray(deData) ? deData : [];
      setInsideinvoice(rawList)
    } else {
      setInvoiceGenerated(deData.message);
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




  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>CAF Commission Bill Approval</h3>
      </div>

      {configError && (
        <div className="alert alert-warning shadow-sm rounded-3" role="alert">
          {configError}
        </div>
      )}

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
              value={selectedcat}
              onChange={handlecatchange}
 
            >
              <option value="">Select Category</option>

  {cats?.length > 0 ? (
    cats.map((item) => (
      <option key={item.categoryId} value={item.categoryId}>
        {item.categoryShortName}
      </option>
    ))
  ) : (
                <option disabled>{configError ? "Unable to load categories" : "No Pending Categories"}</option>
              )}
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
              Select Franchise
              <span style={{ color: "#FE7235" }}> *</span>
            </label>
 <select
              className="form-select"
              value={selectedFranchise}
              onChange={(e) => {
  setSelectedFranchise(e.target.value);
  setErrors((prev) => ({ ...prev, selectedFranchise: "" }));
}}
            >
              <option value="">Select Franchise</option>

            {franchise?.length > 0 ? (
  franchise.map((item, index) => (
    <option key={index} value={item.franchiseUserMsisdn}>
      {item.franchiseName} - {item.franchiseUserMsisdn}
    </option>
  ))
) : (
  <option disabled>No Franchise</option>
)}
            </select>
            {errors.selectedFranchise ? <p style={{ color: "#fc692a" }}>{errors.selectedFranchise}</p> : ''}
</div>
   
           </div>
      <div className="row mb-3">
      {/* <div className="col-4 mb-3 ">
   <label className="form-label fw-bold">
             Enter your Remarks
             
            </label>


<textarea
  className="form-control"
  value={remarks}
  onChange={(e) => setRemarks(e.target.value)}
  rows="3"
  placeholder="Enter customer remarks"
/>
</div> */}
     </div>
          
        

          <button
            type="submit"
            className="btn text-white"
            
            style={{
              backgroundColor: "#FE7235",
              minWidth: "120px",
            }}
            disabled={loading || Insideinvoice}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>
      </div>
   

     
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
     

     {invoiceData && invoiceData.length > 0 && !Insideinvoice?.length ? (
       <div className="card shadow-sm mb-5 mt-3 border-0 bg-white" style={{ borderRadius: "16px" }}>

         <div className="card-header bg-white pt-4 px-4 d-flex justify-content-between align-items-center border-bottom-0">
           <div>
             <span className="text-uppercase text-muted tracking-wider small fw-bold">Invoice / Statement</span>
             <h3 className="text-dark fw-bold mt-1">
               Month: <span className="text-primary">{selectedMonth}</span>
             </h3>
           </div>
           {/* <div>
             <button
               className="btn btn-success btn-md px-4 py-2 fw-semibold rounded-3 shadow-sm d-flex align-items-center"
               onClick={Totalapproval}
             >
               <span className="me-2">✓</span> Approve Entire Invoice
             </button>
           </div> */}
         </div>

         <div className="card-body px-4 pb-4">
           <h6 className="text-muted text-uppercase fw-bold small mb-3 tracking-wide">Pending Bills</h6>
           <div className="table-responsive rounded-3 border">
             <table className="table table-striped table-hover align-middle mb-0">
               <thead className="table-light text-uppercase font-monospace small">
                 <tr>
                   <th className="ps-3" style={{ width: "80px" }}>Select</th>
                   <th>Bill Number</th>
                 
                   <th>Eligible Month</th>
                  
                   <th>Dealer Code</th>
                
                   <th>CTopup No</th>
                   <th>Actual Amount</th>
                   <th className="text-end">Commission Amount</th>
                   <th className="text-end">Gross Amount</th>
                   <th className="text-end">Recovery Amount</th>
                   <th className="text-end">TDS Amount / Rate</th>
                   

                   <th className="text-end">View Details</th>
                 </tr>
               </thead>
               <tbody>
                 {invoiceData.map((item, idx) => (
                   <tr key={idx}>
                     <td className="ps-3">
                       <input
                         type="checkbox"
                         className="form-check-input border-secondary custom-checkbox"
                         style={{ transform: "scale(1.15)" }}
                         checked={selectedIds.includes(itemId(item))}
                         onChange={() => handleCheckboxChange(item)}
                       />
                     </td>
                     <td><code className="text-dark">{item.billNo}</code></td>
                    
                     <td>{val(item.elgMonth)}</td>

                     <td>{val(item.dealerCode)}</td>

                     <td>{val(item.ctopupNo)}</td>
                     <td>{val(item.actualAmount)}</td>
                     <td className="text-end fw-bold text-dark">{rs(item.commissionAmt)}</td>

                     <td className="text-end fw-bold text-dark">{rs(item.grossAmount)}</td>
                     <td className="text-end fw-bold text-dark">{rs(item.recoveryAmount)}</td>
                    <td className="text-end fw-bold text-dark">
  {rs(item.tdsAmount)} / {pct(item.tdsRate)}
</td>
                                         <td>
                       <Link
                         onClick={() =>
                           
                           handleLinkclick(
                             item.invoiceNo,
                            item.ctopupNo
                           )
                         }
                       >
                         Click Here
                       </Link>
                     </td>
                   </tr>
                 ))}
                 <tr>
                   <td colSpan="13">
                     <label className="form-label fw-bold">
                       Enter your Remarks
                     </label>

                     <textarea
                       className="form-control"
                       value={remarks}
                       onChange={(e) => setRemarks(e.target.value)}
                       rows="3"
                       placeholder="Enter customer remarks"
                     />
                   </td>
                 </tr>
               </tbody>
             </table>
           </div>

           <div className="text-center mt-4 pt-3 border-top">
             <button
               type="button"
               className="btn text-white fw-bold shadow-sm px-5 py-2.5 me-3"
               style={{
                 backgroundColor: "#FE7235",
                 minWidth: "180px",
                 borderRadius: "12px",
                 fontSize: "15px"
               }}
               onClick={Billapproval}
               disabled={loading || selectedIds.length === 0}
             >
               {loading ? (
                 <>
                   <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                   Submitting Selections...
                 </>
               ) : (
                 "Submit Selected Items"
               )}
             </button>
             <button
               type="button"
               className="btn btn-success fw-bold shadow-sm px-5 py-2.5"
               style={{
                 minWidth: "180px",
                 borderRadius: "12px",
                 fontSize: "15px"
               }}
               onClick={ApproveAll}
               disabled={loading || selectedIds.length > 0 || invoiceData.length === 0}
             >
               {loading ? (
                 <>
                   <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                   Approving...
                 </>
               ) : (
                 "Approve All"
               )}
             </button>
           </div>

         </div>
       </div>
     ) : invoiceGenerated && !showPopup ? (
       <div className="alert alert-danger shadow-sm rounded-3">
         <p className="mb-0 fw-medium">{invoiceGenerated}</p>
       </div>
     ) : null}

{Insideinvoice && Insideinvoice.length > 0 ? (
  <div>
    <button
      className="btn btn-outline-secondary btn-sm mb-3 mt-3"
      onClick={() => setInsideinvoice(null)}
    >
      ← Back to Invoice
    </button>

    {Insideinvoice.map((item, index) => (
      <div key={index} className="card border-0 shadow-sm rounded-4 overflow-hidden my-4">
        <div className="table-responsive" style={{ maxHeight: "500px", overflowY: "auto" }}>
          <table className="table table-hover align-middle mb-0" style={{ minWidth: "1200px" }}>
            <thead className="table-dark sticky-top" style={{ zIndex: 1 }}>
              <tr className="text-uppercase fs-7 tracking-wider">
                <th className="py-3 px-3">Bill No</th>
                <th className="py-3 px-3">Dealer Code</th>
                <th className="py-3 px-3">GSM Number</th>
                <th className="py-3 px-3">SIM Number</th>
                <th className="py-3 px-3">CTopup No</th>
                <th className="py-3 px-3 text-end">FMC Plan</th>
                <th className="py-3 px-3 text-end">FMC Amount</th>
                <th className="py-3 px-3 text-end">Total</th>
                <th className="py-3 px-3 text-end">Recovery Amount</th>
                <th className="py-3 px-3">Activation Date</th>
                <th className="py-3 px-3">Eligible Month</th>
                <th className="py-3 px-4">Commission Split</th>
              </tr>
            </thead>

            <tbody className="text-secondary fs-6">
              <tr className="border-bottom border-light">
                <td className="py-3 px-3 font-monospace"><code className="text-dark fw-semibold">{item.billNo}</code></td>
                <td className="py-3 px-3">{val(item.dealerCode)}</td>
                <td className="py-3 px-3 font-monospace">{val(item.gsmNumber)}</td>
                <td className="py-3 px-3 font-monospace">{val(item.simNumber)}</td>
                <td className="py-3 px-3 font-monospace">{val(item.ctopupNo)}</td>
                <td className="py-3 px-3 text-end fw-medium text-dark">{val(item.fmcPlan)}</td>
                <td className="py-3 px-3 text-end fw-medium text-dark">{rs(item.fmcAmount)}</td>
                <td className="py-3 px-3 text-end text-success fw-medium">{rs(item.total)}</td>
                <td className="py-3 px-3 text-end fw-medium text-dark">{rs(item.recoveryAmount)}</td>
                <td className="py-3 px-3">{val(item.activationDate)}</td>
                <td className="py-3 px-3">{val(item.eligibleMonth)}</td>
                <td className="py-3 px-4">
                  <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-1 rounded">FRC {rs(item.fmcFrc)}</span>{" "}
                  <span className="badge bg-success-subtle text-success border border-success-subtle px-2 py-1 rounded">RC {rs(item.fmcRc)}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    ))}
  </div>
) : invoiceGenerated && !showPopup ? (
  <div className="alert alert-danger border-0 shadow-sm rounded-3 d-flex align-items-center p-3" role="alert">
    <svg className="bi flex-shrink-0 me-2" width="24" height="24" role="img" aria-label="Danger:" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
    </svg>
    <div className="mb-0 fw-medium">{invoiceGenerated}</div>
  </div>
  ) : null}
      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={() => { setShowAlertPopup(false); resetForm();
            window.location.reload();
         }}
      />
   </div>
  
);
}
export default IntialssaCaf;