import React, { useEffect, useState } from "react";
import { getDeffered } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import MessagePopup from "../common/MessagePopup";
import { val, rs, rsGroupNum } from "../common/displayValue";

function DIfferedInvoiceunregistered() {
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [errors, setErrors] = useState({});
  const [months, setMonths] = useState([]);
  const [remarks, setRemarks] = useState({});
  const [franchise, setFranchise] = useState([]);
  const [cats, setCats] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [differurl, setDifferurl] = useState("");
  const [loading, setLoading] = useState(false);
  const [approving, setApproving] = useState(false);
  const [approvalData, setApprovalData] = useState([]);
  const [hasFetched, setHasFetched] = useState(false);
const [selectedCircle, setSelectedCircle] = useState("");
     const [circle, setCircles] = useState([]);
  const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
  const username = localStorage.getItem("username")?.replace(/"/g, "") || "";
  const circleId = localStorage.getItem("circleId")?.replace(/"/g, "") || "";


  useEffect(() => {
    const fetchDealerUrl = async () => {
      try {
        const url = await getDeffered();
        setDifferurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
    fetchDealerUrl();
  }, []);

  useEffect(() => {
    if (!differurl) return;
    fetchCategory();
    fetchCircle();
  }, [differurl]);

  const fetchPendingMonths = async (categoryId) => {
    try {
      const response = await fetch(
        `${differurl}/api/v1/ssa/unregistered/pending-months?ssaId=${Ssaid}&categoryId=${categoryId}`
      );
      const data = await response.json();
      setMonths(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching months:", error);
    }
  };

    const fetchCircle = async () => {
  try {
    const response = await fetch(`${differurl}/api/v1/master/circles?circleId=${circleId}`
    );

    const result = await response.json();

    console.log("Pending Months Response:", result);

    setCircles(Array.isArray(result) ? result : []);
  } catch (error) {
    console.error("Error fetching months:", error);
  }
};

  const fetchCategory = async () => {
    try {
      const response = await fetch(
        `${differurl}/api/v1/ssa/unregistered/categories?ssaId=${Ssaid}`
      );
      const data = await response.json();
      setCats(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const HandlemonthChange = (e) => {
    const value = e.target.value;
    setSelectedMonth(value);
    if (value) {
      fetchPendingFranchise(value, selectedCat);
    }
  };

  const fetchPendingFranchise = async (month, categoryId , selectedCircle) => {
    try {
      const response = await fetch(
        `${differurl}/api/v1/ssa/unregistered/pending-franchises?ssaId=${Ssaid}&month=${month}&categoryId=${categoryId}&circle_id=${selectedCircle}`
      );
      const data = await response.json();
      setFranchise(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching franchises:", error);
    }
  };

  const clearAllData = () => {
    setSelectedMonth("");
    setSelectedFranchise("");
    setSelectedCat("");
    setMonths([]);
    setFranchise([]);
    setApprovalData([]);
    setInvoiceGenerated("");
    setRemarks({});
    setHasFetched(false);
    window.location.reload();
  };

  const generateInvoice = async (wf) => {
    if (!wf.invoiceNumber) {
      setAlertPopupMsg("Invoice number not found");
      setAlertPopupType("warning");
      setShowAlertPopup(true);
      return;
    }
    try {
      setApproving(true);
      const response = await fetch(
        `${differurl}/api/v1/ssa/unregistered/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
             status: "APPROVED",
            remarks: remarks[wf.invoiceNumber] || "",
            invoiceNumber: wf.invoiceNumber,
            ssaId: parseInt(Ssaid),
            ssaUserUnregisterHrmsId: hrmsId,
            ssaUnregisterUsername: username,
            month: selectedMonth,
            categoryId: selectedCat,
            circleId:selectedCircle
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAlertPopupType("success");
        setAlertPopupMsg(data.message);
        setShowAlertPopup(true);
      } else {
        setAlertPopupType("warning");
        setAlertPopupMsg(data.message);
        setShowAlertPopup(true);
      }
    } catch (error) {
      console.error(error);
      setAlertPopupType("error");
      setAlertPopupMsg("Something went wrong");
      setShowAlertPopup(true);
    } finally {
      setApproving(false);
    }
  };

  const handleButtonClick = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!selectedCat) newErrors.selectedCat = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (!selectedFranchise) newErrors.selectedFranchise = "Franchise is required";
     if (!selectedCircle) newErrors.selectedCircle = "Circle id is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      setLoading(true);
      setHasFetched(false);

      const response = await fetch(
        `${differurl}/api/v1/ssa/unregistered/reviews?commissionMonth=${selectedMonth}&ssaId=${Ssaid}&franchiseMsisdn=${selectedFranchise}&categoryId=${selectedCat}&circle_id=${selectedCircle}`,
        {
          method: "GET",
        }
      );

      const deData = await response.json();

      if (response.ok) {
        const dataArray = Array.isArray(deData) ? deData : [];
        setApprovalData(dataArray);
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
      setHasFetched(true);
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setInvoiceGenerated("");
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>Invoice Generation for Deferred Un-Registered</h3>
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
                value={selectedCat || ""}
                onChange={(e) => {
                  const categoryId = e.target.value;
                  setSelectedCat(categoryId);
                  fetchPendingMonths(categoryId);
                  setErrors((prev) => ({ ...prev, selectedCat: "" }));
                }}
              >
                <option value="">Select Category</option>
                {cats?.map((item) => (
                  <option
                    key={item?.categoryId}
                    value={item?.categoryId}
                  >
                    {item?.categoryShortname}
                  </option>
                ))}
              </select>
              {errors.selectedCat ? <p style={{ color: "#fc692a" }}>{errors.selectedCat}</p> : ''}
            </div>

            <div className="col mb-3">
              <label className="form-label fw-bold">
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
                    <option key={index} value={item.msisdn}>
                      {item.name}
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
  <div className="col-4 mb-3">
              <label className="form-label fw-bold">
                Select Circle
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                disabled={showAlertPopup}
                value={selectedCircle}
                onChange={(e) => {
                  setSelectedCircle(e.target.value);
                  setErrors((prev) => ({
      ...prev,
      selectedCircle: ""
    }));
                }}
              >
                <option value="">Select Circle</option>
                                    {circle?.length > 0 ? (
       circle.map((item) => (
      <option key={item.circleId} value={item.circleId}>
        {item.stateName}
      </option>
    ))
) : (
  <option disabled>No Circle</option>
)}
              </select>
              {errors.selectedCircle ? <p style={{ color: "#fc692a" }}>{errors.selectedCircle}</p> : ''}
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

      {showPopup && (
        <div className="popupDIFF">
          <div className="popup-contentdIFF p-4 text-center">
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

      {loading ? (
        <div className="text-center mt-5 mb-4">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : approvalData.length > 0 ? (
        approvalData.map((workflow, index) => (
          <div className="card shadow-sm mb-4 mx-2" key={index}>
            <div className="card-header bg-light d-flex justify-content-between align-items-center border-bottom">
              <div>
                <h5 className="text-dark mb-0 fw-normal" style={{ fontSize: '1.05rem' }}>
                  Commission Month : <span className="fw-semibold">{val(workflow.commissionMonth)}</span>
                </h5>
                <div className="text-muted mt-1" style={{ fontSize: '0.8rem' }}>
                  Invoice No: <strong className="text-dark">{val(workflow.invoiceNumber)}</strong>
                </div>
              </div>
              <span className="badge bg-info-subtle text-info border border-info-subtle px-2 py-1 rounded-pill">
                {val(workflow.status)}
              </span>
            </div>

            <div className="card-body p-4 bg-white">
              <div className="row g-4 mb-4 pb-3 border-bottom text-start" style={{ fontSize: '0.85rem', lineHeight: '1.5' }}>
                <div className="col-md-6 border-end">
                  <p className="mb-1"><strong className="text-uppercase">From:</strong></p>
                  <p className="mb-1"><strong>FRANCHISE/DEALER:</strong> {val(workflow.franchiseName)}</p>
                  <p className="mb-1 text-muted">{val(workflow.franchiseAddress)}</p>
                  <p className="mb-1"><strong>MSISDN:</strong> {val(workflow.franchiseMsisdn)}</p>
                  <p className="mb-1"><strong>GSTIN No :</strong> {val(workflow.franchiseGstin)} {workflow.franchisePan && `| PAN: ${workflow.franchisePan}`}</p>
                  <p className="mb-0"><strong>HSN Code :</strong> {val(workflow.hsnCode)}</p>
                </div>
                <div className="col-md-6 ps-md-4">
                  <p className="mb-1"><strong className="text-uppercase">To:</strong></p>
                  <p className="mb-1"><strong>{val(workflow.bsnlName)}</strong></p>
                  <p className="mb-1 text-muted">{val(workflow.bsnlAddress)}</p>
                  <p className="mb-0"><strong>GSTIN No :</strong> {val(workflow.bsnlGstin)}</p>
                </div>
              </div>

              <div className="table-responsive text-start" style={{ fontSize: '0.85rem' }}>
                <table className="table table-sm align-middle text-center mb-0 invoice-table">
                  <thead>
                    <tr className="text-muted border-bottom" style={{ fontSize: '0.75rem', fontWeight: '600' }}>
                      <th className="pb-2">SR NO.</th>
                      <th className="pb-2">SERVICE TYPE</th>
                      <th className="pb-2">ELIGIBLE MONTH</th>
                      <th className="pb-2">INCENTIVE TAXABLE AMOUNT (Rs.)</th>
                      <th className="pb-2">TDS AMOUNT (Rs.)</th>
                      {/* <th className="p-0 border-bottom-0">
                        <div className="pb-1 border-bottom">CGST</div>
                        <div className="d-flex justify-content-around py-1" style={{ fontSize: '0.7rem' }}>
                          <span>RATE (%)</span>
                          <span>AMOUNT (Rs.)</span>
                        </div>
                      </th>
                      <th className="p-0 border-bottom-0">
                        <div className="pb-1 border-bottom">SGST</div>
                        <div className="d-flex justify-content-around py-1" style={{ fontSize: '0.7rem' }}>
                          <span>RATE (%)</span>
                          <span>AMOUNT (Rs.)</span>
                        </div>
                      </th> */}
                      <th className="pb-2">INVOICE AMOUNT (Rs.)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-bottom-0 fw-semibold text-dark" style={{ fontSize: '0.9rem' }}>
                      <td className="py-3 text-muted fw-normal">1</td>
                      <td className="py-3 fw-bold">{val(workflow.commissionType)}</td>
                      <td className="py-3 text-muted fw-normal">{val(workflow.commissionMonth)}</td>
                      <td className="py-3">{rs(workflow.taxableAmount)}</td>
                      <td className="py-3">{rs(workflow.tdsAmount)}</td>
                      {/* <td className="py-3 p-0">
                        <div className="d-flex justify-content-around fw-normal">
                          <span>{workflow.cgstRate}%</span>
                          <span className="fw-semibold">₹{workflow.cgstAmount?.toFixed(2)}</span>
                        </div>
                      </td>
                      <td className="py-3 p-0">
                        <div className="d-flex justify-content-around fw-normal">
                          <span>{workflow.secondaryGstRate}%</span>
                          <span className="fw-semibold">₹{workflow.secondaryGstAmount?.toFixed(2)}</span>
                        </div>
                      </td> */}
                       <td className="py-3">{rs(workflow.invoiceAmount)}</td>
                    
                    </tr>


                    <tr className="border-top">
                      <td colSpan="4" className="text-start ps-3 py-3 align-top">
                        
                        
                        <div className="mb-1 text-muted">Recovery Remarks: <span className="text-dark fw-bold">{val(workflow.recoveryRemarks)}</span></div>
                        <div className="mb-1 text-muted">Recovery Amount(Rs.): <span className="text-dark fw-bold">{rs(workflow.recoveryAmount)}</span></div>
                        {/* <div className="text-muted">GST TDS: <span className="text-dark fw-semibold">{workflow.gstTdsRate}% = ₹{workflow.gstTdsAmount?.toFixed(2)}</span></div> */}
                      </td>
                      {/* <td colSpan="4" className="text-end pe-4 py-3 align-middle">
                        <div className="fw-bold text-dark">Total GST: ₹{workflow.totalGstAmount?.toFixed(2)}</div>
                      </td> */}
                    </tr>
                
                  </tbody>
                </table>
              </div>

              <div className="text-end pe-4 py-2 border-top border-bottom text-uppercase fw-bold text-dark" style={{ fontSize: '0.82rem', letterSpacing: '0.5px' }}>
                Advance Incentive Paid: <span className="me-4">{rs(workflow.advanceIncentivePaid)}</span> Due Amount: {rs(workflow.dueAmount)}
              </div>

              <div className="d-flex justify-content-between align-items-center bg-light border p-2 px-3 my-3 rounded-2" style={{ fontSize: '0.9rem' }}>
                <div className="fw-bold text-dark">
                  Net Invoice amount : <span className="text-muted fw-normal">(Invoice amount - recovery amount)</span>
                </div>
                <div className="fw-bold" style={{ color: '#d97706', fontSize: '1.05rem' }}>
                  Rs. {rsGroupNum(workflow.netInvoiceAmount)}
                </div>
                 
              </div>
                 <div className="mt-3">
                    <label className="form-label fw-bold mb-1">Remarks</label>
                    <textarea
                      className="form-control form-control-sm"
                      placeholder="Enter approval remarks..."
                      rows="2"
                      value={remarks[workflow.invoiceNumber] || ""}
                      onChange={(e) =>
                        setRemarks({ ...remarks, [workflow.invoiceNumber]: e.target.value })
                      }
                    />
                  </div>

              <div className="text-end pt-2">
                <button
                  className="btn btn-primary px-4 py-2 border-0 fw-semibold"
                  style={{ fontSize: '0.85rem', borderRadius: '6px', backgroundColor: '#1e5474' }}
                  onClick={() => generateInvoice(workflow)}
                  disabled={approving || showPopup}
                >
                  {approving ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Processing...
                    </>
                  ) : (
                    "Generate Invoice"
                  )}
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        hasFetched && !loading && (
          <div className="alert alert-warning mx-2">
            No Pending Approvals Found
          </div>
        )
      )}

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={() => { setShowAlertPopup(false); clearAllData(); }}
      />
    </div>
  );
}

export default DIfferedInvoiceunregistered;
