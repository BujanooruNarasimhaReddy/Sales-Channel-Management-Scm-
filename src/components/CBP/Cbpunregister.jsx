import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCbpUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import "./CbpInvoice.css";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

function Cbpunregister() {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [months, setMonths] = useState([]);
  const [franchise, setFranchise] = useState([]);
  const [cats, setCats] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [CBPurl, setCBPUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [approving, setApproving] = useState(false);
  const [approvalData, setApprovalData] = useState([]);
  const [hasFetched, setHasFetched] = useState(false);
  const [errors, setErrors] = useState({});
  const [selectedCircle, setSelectedCircle] = useState("");
  const [circle, setCircles] = useState([]);
  const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
  const username = localStorage.getItem("username")?.replace(/"/g, "") || "";

  useEffect(() => {
    const fetchDealerUrl = async () => {
      try {
        const url = await getCbpUrl();
        setCBPUrl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
    fetchDealerUrl();
  }, []);

  useEffect(() => {
    if (!CBPurl) return;
    fetchCategory(Ssaid);
    fetchCircle();
  }, [CBPurl]);

  const fetchPendingMonths = async (categoryId, ssaId) => {
    try {
      const response = await fetch(
        `${CBPurl}/api/v1/cbp/ssa/unregistered/pending-months?ssa_id=${ssaId}&categoryId=${categoryId}`
      );
      const data = await response.json();
      setMonths(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching months:", error);
    }
  };

  const fetchCircle = async () => {
    try {
      const response = await fetch(`${CBPurl}/franchise/circles`);
      const result = await response.json();
      setCircles(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error("Error fetching circles:", error);
    }
  };

  const fetchCategory = async (ssaId) => {
    try {
      const response = await fetch(
        `${CBPurl}/api/v1/cbp/ssa/categories?ssaId=${ssaId}`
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
      fetchPendingFranchise(value, selectedCat, Ssaid);
    }
  };

  const fetchPendingFranchise = async (month, categoryId, ssaId) => {
    try {
      const response = await fetch(
        `${CBPurl}/api/v1/cbp/ssa/unregistered/pending-franchises?month=${month}&ssa_id=${ssaId}&category_id=${categoryId}`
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
    setHasFetched(false);
  };

  const generateInvoice = async (wf) => {
    try {
      setApproving(true);
      const response = await fetch(
        `${CBPurl}/api/v1/cbp/ssa/unregistered/invoices/generate`,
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
            ssaUserMsisdn: selectedFranchise,
            remarks: "SSA verified, approved",
            ssaUserHrmsId: hrmsId,
            ssaUserName: username,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAlertPopupType("success");
        setAlertPopupMsg(data.message || "Invoice generated successfully.");
        setShowAlertPopup(true);
        clearAllData();
      } else {
        setAlertPopupType("warning");
        setAlertPopupMsg(data.message || "Failed to generate invoice.");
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
        `${CBPurl}/api/v1/cbp/ssa/unregistered/reviews?month=${selectedMonth}&category_id=${selectedCat}&&ssa_id=${Ssaid}&franchiseMsisdn=${selectedFranchise}`,
        {
          method: "GET",
        }
      );

      const deData = await response.json();

      if (response.ok) {
        const dataArray = Array.isArray(deData) ? deData : [];
        setApprovalData(dataArray);
      } else {
        setInvoiceGenerated(deData.message || "Failed to fetch invoice");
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
        <h3>CBP Un Registered</h3>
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
                  fetchPendingMonths(categoryId, Ssaid);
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
                onChange={HandlemonthChange}
              >
                <option value="">Select Month</option>
                {months?.length > 0 ? (
                  months.map((item, index) => (
                    <option key={index} value={item.month}>
                      {item.month}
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
                onChange={(e) => setSelectedFranchise(e.target.value)}
              >
                <option value="">Select Franchise</option>
                {franchise?.length > 0 ? (
                  franchise.map((item, index) => (
                    <option key={index} value={item.franchiseMsisdn}>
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
                  setErrors((prev) => ({ ...prev, selectedCircle: "" }));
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

      {loading ? (
        <div className="text-center mt-5 mb-4">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : approvalData.length > 0 ? (
        approvalData.map((workflow, index) => {
          const commissionDetails = workflow.commissionDetails || [];
          const invoiceSummary = workflow.invoiceSummary || {};
          const summary = workflow.summary || {};

          const landlineRows = commissionDetails.filter((d) => d.type === "LANDLINE");
          const gsmRows = commissionDetails.filter((d) => d.type === "GSM");
          const otherRows = commissionDetails.filter(
            (d) => d.type !== "LANDLINE" && d.type !== "GSM"
          );

          const typeGroups = [];
          if (landlineRows.length > 0) typeGroups.push({ type: "LANDLINE", rows: landlineRows });
          if (gsmRows.length > 0) typeGroups.push({ type: "GSM", rows: gsmRows });
          if (otherRows.length > 0) typeGroups.push({ type: otherRows[0].type, rows: otherRows });

          const totalCgstRate = commissionDetails.reduce((sum, d) => sum + (d.cgstRate ?? 0), 0);
          const totalCgstAmount = commissionDetails.reduce((sum, d) => sum + (d.cgstAmount ?? 0), 0);
          const totalSgstRate = commissionDetails.reduce((sum, d) => sum + (d.sgstRate ?? 0), 0);
          const totalSgstAmount = commissionDetails.reduce((sum, d) => sum + (d.sgstAmount ?? 0), 0);

          return (
            <div className="invoice-container" key={index}>

              {/* Invoice Header */}
              <div className="invoice-title">
                CBP COMMISSION PROVISIONAL INVOICE
              </div>

              <div className="invoice-header-row">
                <div className="invoice-number">
                  <label>INVOICE No:</label>
                  <input
                    type="text"
                    value={workflow.invoiceNumber}
                    readOnly
                  />
                  {/* <button
                    type="button"
                    className="invoice-generate-btn"
                    onClick={() => generateInvoice(workflow)}
                    disabled={approving || showPopup}
                  >
                    {approving ? "Processing..." : "Generate"}
                  </button> */}
                </div>

                <div className="invoice-date">
                  <strong>INVOICE Date:</strong>{" "}
                  {workflow.invoiceDate
                    ? new Date(workflow.invoiceDate).toLocaleString("en-GB")
                    : new Date().toLocaleString("en-GB")}
                </div>
              </div>

              {/* From / To Section */}
              <div className="invoice-party-section">
                <div className="party-column">
                  <div className="party-title">From:</div>
                  <div><strong>FRANCHISEE/DEALER:</strong> {val(workflow.franchiseName)}</div>
                  <div><strong>Address:</strong> {val(workflow.franchiseAddress)}</div>
                  <div><strong>MSISDN:</strong> {val(workflow.franchiseMsisdn)}</div>
                  <div><strong>GSTIN No:</strong> {val(workflow.franchiseGstin)}</div>
                  <div><strong>HSN Code:</strong> {val(workflow.hsnCode)}</div>
                </div>

                <div className="party-column to-column">
                  <div className="party-title">To:</div>
                  <div><strong>{val(workflow.bsnlName)}</strong></div>
                  <div>{val(workflow.bsnlAddress)}</div>
                  <div><strong>GSTIN No:</strong> {val(workflow.bsnlGstin)}</div>
                </div>
              </div>

              {/* Invoice Table */}
              <div className="invoice-table-wrapper">
                <table className="provisional-invoice-table">
                  <thead>
                    <tr>
                      <th rowSpan="2">SR.<br />NO.</th>
                      <th rowSpan="2">SERVICE TYPE</th>
                      <th rowSpan="2">ELIGIBLE<br />MONTH</th>
                      <th rowSpan="2">TYPE</th>
                      <th rowSpan="2">SLAB</th>
                      <th rowSpan="2">COMMISSION<br />AMOUNT<br />(TAXABLE) (A)</th>
                      <th rowSpan="2">TDS<br />AMOUNT (B)</th>
                      <th rowSpan="2">OTF Paid<br />(Advance<br />Payment) (A-B)</th>
                  
                    </tr>
                  
                  </thead>
                  <tbody>
                    {typeGroups.map((group, gIdx) => {
                      const isLastGroup = gIdx === typeGroups.length - 1;
                      return (
                        <React.Fragment key={group.type}>
                          {group.rows.map((detail, rIdx) => (
                            <tr key={`${group.type}-${rIdx}`}>
                              {rIdx === 0 && (
                                <td rowSpan={group.rows.length + 1}>{index + 1}</td>
                              )}
                              {rIdx === 0 && (
                                <td rowSpan={group.rows.length + 1} className="service-type">
                                  {detail.serviceType || workflow.commissionType}
                                </td>
                              )}
                              {rIdx === 0 && (
                                <td rowSpan={group.rows.length + 1}>
                                  {detail.eligibleMonth || workflow.commissionMonth}
                                </td>
                              )}
                              {rIdx === 0 && (
                                <td rowSpan={group.rows.length + 1}>{group.type}</td>
                              )}
                              <td>{val(detail.slab)}</td>
                              <td>{rs(detail.commissionAmount)}</td>
                              <td>{rs(detail.tdsAmount)}</td>
                              <td>{rs(num(detail.commissionAmount) - num(detail.tdsAmount))}</td>
                           
                            </tr>
                          ))}
                          <tr key={`${group.type}-total`}>
                            <td>Total</td>
                            <td>{rs(group.rows.reduce((s, d) => s + num(d.commissionAmount), 0))}</td>
                            <td>{rs(group.rows.reduce((s, d) => s + num(d.tdsAmount), 0))}</td>
                            <td>{rs(group.rows.reduce((s, d) => s + num(d.commissionAmount) - num(d.tdsAmount), 0))}</td>
                         
                          </tr>
                        </React.Fragment>
                      );
                    })}

                    {/* Recovery / Grand Total */}
                    <tr>
                      <td colSpan="5" className="recovery-cell">
                        <div>
                          Recovery Amount(Rs.):{" "}
                          <strong>{rs(workflow.recoveryAmount)}</strong>
                        </div>
                      </td>
                      <td className="total-label">TOTAL</td>
                      <td>{rs(workflow.tdsAmount)}</td>
                      <td>{rs(workflow.summary?.totalOtfPaid)}</td>
                    
                    
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Summary Table */}
              <table className="invoice-summary-table">
                <thead>
                  <tr>
                    <th>COMMISSION AMOUNT<br />(Rs.)</th>
                    {/* <th>GST<br />(Rs.)</th> */}
                    <th>INVOICE AMOUNT<br />(Rs.)</th>
                    <th>TDS<br />(Rs.)</th>
                    {/* <th>GST TDS<br />(Rs.)</th> */}
                    <th>GROSS PAYABLE<br />(Rs.)</th>
                    <th>ADVANCE PAYMENT<br />(Rs.)</th>
                    <th>NET PAYABLE<br />(Rs.)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{rs(invoiceSummary.commissionAmount)}</td>
                    {/* <td>₹{invoiceSummary.gstAmount?.toFixed(2)}</td> */}
                    <td>{rs(invoiceSummary.invoiceAmount)}</td>
                    <td>{rs(invoiceSummary.tdsAmount)}</td>
                    {/* <td>₹{invoiceSummary.gstTdsAmount?.toFixed(2)}</td> */}
                    <td>{rs(invoiceSummary.grossPayable)}</td>
                    <td>{rs(invoiceSummary.advancePayment)}</td>
                    <td>{rs(invoiceSummary.netPayable)}</td>
                  </tr>
                </tbody>
              </table>

              {/* Notes */}
              <div className="invoice-notes">
                <div><strong>NOTE:</strong></div>
                <div>
                  1. CBP provisional Invoice is provided in Sanchartsoft purely based on
                  the OTF Commission paid and TDS deducted by zonal Ctopup system.
                </div>
                <div>
                  2. SSA has to cross check the commission paid and TDS deduction rates
                  thoroughly before entering the provisional invoice details into ERP system.
                </div>
              </div>

              {/* Confirm Button */}
              <div className="invoice-confirm-section">
                <button
                  type="button"
                  className="invoice-confirm-btn"
                  onClick={() => generateInvoice(workflow)}
                  disabled={approving || showPopup}
                >
                  {approving ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                      ></span>
                      Processing...
                    </>
                  ) : (
                    "Confirm"
                  )}
                </button>
              </div>

            </div>
          );
        })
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
        onClose={() => {
          setShowAlertPopup(false);
          if (alertPopupType === "success") {
            navigate("/Cbpunregister");
          } else {
            window.location.reload();
          }
        }}
      />
    </div>
  );
}

export default Cbpunregister;
