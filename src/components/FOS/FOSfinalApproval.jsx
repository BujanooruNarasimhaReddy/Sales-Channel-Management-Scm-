import React, { useEffect, useState } from "react";
import { getFosUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";

const normalizeInvoice = (raw) => {
  const recoveryAmount = raw.recoveryAmount ?? null;
  return {
    invoiceNumber: raw.invoiceNumber,
    invoiceRefno: raw.invoiceRefno || raw.invoiceNumber,
    invoiceDate: raw.invoiceDate,
    invoiceType: raw.invoiceType || raw.commissionType,
    commissionType: raw.commissionType || raw.invoiceType,
    hsnCode: raw.hsnCode,
    dealercode: raw.dealerCode || raw.dealercode,
    dealertype: raw.dealertype,
    panno: raw.panno,
    ctopupno: raw.ctopupno || raw.franchiseUserMsisdn || raw.msisdn,
    dealerGstin: raw.dealerGstin,
    franchiseUserName: raw.franchiseUserName || raw.dealerName,
    franchiseUserMsisdn: raw.franchiseUserMsisdn || raw.msisdn,
    bsnlName: raw.bsnlName,
    bsnlAddress: raw.bsnlAddress,
    bsnlGstin: raw.bsnlGstin,
    elgMonth: raw.elgMonth || raw.commissionMonth,
    commissionMonth: raw.commissionMonth || raw.elgMonth,
    franchiseStatus: raw.franchiseStatus,
    taxableAmount: raw.taxableAmount ?? raw.grossamount,
    tdsAmount: raw.tdsAmount,
    totalGstAmount: raw.totalGstAmount ?? raw.totalGst,
    gstTdsAmount: raw.gstTdsAmount,
    invoiceAmount: raw.invoiceAmount,
    totalInvoiceValue: raw.totalInvoiceValue ?? raw.invoiceAmount,
    recoveryAmount,
    netInvoiceAmount:
      raw.netInvoiceAmount ?? raw.invoiceAmount - (recoveryAmount ?? 0),
  };
};

function FOSfinalApproval() {
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [errors, setErrors] = useState({});
  const [months, setMonths] = useState([]);
  const [franchise, setFranchise] = useState([]);
  const [cats, setCats] = useState([]);
  const [remarks, setRemarks] = useState({});
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [FOSurl, setFOSurl] = useState("");
  const [loading, setLoading] = useState(false);
  const [approvalData, setApprovalData] = useState([]);
  const [hasFetched, setHasFetched] = useState(false);

  const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
  const username = localStorage.getItem("username")?.replace(/"/g, "") || "";

  const resetForm = () => {
    setSelectedMonth("");
    setSelectedFranchise("");
    setSelectedCat("");
    setRemarks({});
    setApprovalData([]);
    setHasFetched(false);
    setMonths([]);
    setFranchise([]);
  };

  useEffect(() => {
    const fetchBaseUrl = async () => {
      try {
        const url = await getFosUrl();
        if (!url) {
          const msg = "FOS service URL not found in config.json. Please contact administrator.";
          setInvoiceGenerated(msg);
          console.error(msg);
          return;
        }
        setFOSurl(url);
      } catch (error) {
        const msg = "Failed to load FOS service configuration.";
        setInvoiceGenerated(msg);
        console.error(msg, error);
      }
    };
    fetchBaseUrl();
  }, []);

  useEffect(() => {
    if (!FOSurl) return;
    fetchCategory();
  }, [FOSurl]);

  useEffect(() => {
    if (!FOSurl || !selectedCat) {
      setMonths([]);
      return;
    }
    fetchCommissionMonths(selectedCat);
  }, [FOSurl, selectedCat]);

  const fetchCategory = async () => {
    try {
      const response = await fetch(
        `${FOSurl}/api/ssa-approval/categories?ssaId=${Ssaid}`
      );
      const data = await response.json();
      setCats(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchCommissionMonths = async (categoryId) => {
    try {
      const response = await fetch(
        `${FOSurl}/api/ssa-approval/commission-months?ssaId=${Ssaid}&categoryId=${categoryId}`
      );
      const data = await response.json();
      setMonths(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching months:", error);
    }
  };

  const fetchFranchises = async (categoryId, month) => {
    try {
      const response = await fetch(
        `${FOSurl}/api/ssa-approval/franchises?ssaId=${Ssaid}&categoryId=${categoryId}&commissionMonth=${month}`
      );
      const data = await response.json();
      setFranchise(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching franchises:", error);
    }
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCat(value);
    setSelectedMonth("");
    setSelectedFranchise("");
    setMonths([]);
    setFranchise([]);
    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedCat: "" }));
  };

  const handleMonthChange = (e) => {
    const value = e.target.value;
    setSelectedMonth(value);
    setSelectedFranchise("");
    setFranchise([]);
    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedMonth: "" }));
    if (selectedCat && value) {
      fetchFranchises(selectedCat, value);
    }
  };

  const handleFranchiseChange = (e) => {
    setSelectedFranchise(e.target.value);
    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedFranchise: "" }));
  };

  const handleButtonClick = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!selectedCat) newErrors.selectedCat = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (!selectedFranchise) newErrors.selectedFranchise = "Franchise is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      setLoading(true);
      setHasFetched(false);

      const response = await fetch(
        `${FOSurl}/api/ssa-approval/invoices?ssaId=${Ssaid}&categoryId=${selectedCat}&commissionMonth=${selectedMonth}&franchiseMsisdn=${selectedFranchise}`,
        { method: "GET" }
      );

      const deData = await response.json();

      if (response.ok) {
        const rawList = Array.isArray(deData?.data)
          ? deData.data
          : deData?.data
          ? [deData.data]
          : [];
        setApprovalData(rawList.map(normalizeInvoice).filter(Boolean));
      } else {
        setInvoiceGenerated(deData.message || "No data found");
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

  const handleApprove = async (wf) => {
    if (!wf.invoiceNumber) {
      setAlertPopupMsg("Invoice number not found");
      setAlertPopupType("warning");
      setShowAlertPopup(true);
      return;
    }
    try {
      setLoading(true);
      const response = await fetch(
        `${FOSurl}/api/ssa-final-approval`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            invoiceNumber: wf.invoiceNumber,
            ssaId: parseInt(Ssaid),
            month: selectedMonth,
            status:"APPROVED",
            categoryId: selectedCat,
            remarks: remarks[wf.invoiceNumber] || "",
            hrmsId: hrmsId,
            username: username,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAlertPopupMsg(data.message);
        setAlertPopupType("success");
        setShowAlertPopup(true);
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

  const handleClosePopup = () => {
    setShowPopup(false);
    setInvoiceGenerated("");
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>FOS Final Approval</h3>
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
                value={selectedCat}
                onChange={handleCategoryChange}
              >
                <option value="">Select Category</option>
                {cats?.length > 0 ? (
                  cats.map((item, index) => (
                    <option key={index} value={item?.categoryId}>
                      {item?.categoryShortName || item?.categoryShortname || item?.categoryName}
                    </option>
                  ))
                ) : (
                  <option disabled>No Category</option>
                )}
              </select>
              {errors.selectedCat ? <p style={{ color: "#fc692a" }}>{errors.selectedCat}</p> : ""}
            </div>

            <div className="col mb-3">
              <label className="form-label fw-bold">
                Select Month
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                value={selectedMonth}
                onChange={handleMonthChange}
                disabled={!selectedCat}
              >
                <option value="">Select Month</option>
                {months?.length > 0 ? (
                  months.map((item, index) => (
                    <option key={index} value={item}>
                      {item}
                    </option>
                  ))
                ) : (
                  <option disabled>{selectedCat ? "No Pending Months" : "Select Category First"}</option>
                )}
              </select>
              {errors.selectedMonth ? <p style={{ color: "#fc692a" }}>{errors.selectedMonth}</p> : ""}
            </div>

            <div className="col mb-3">
              <label className="form-label fw-bold">
                Select Franchise
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                value={selectedFranchise}
                onChange={handleFranchiseChange}
                disabled={!selectedMonth}
              >
                <option value="">Select Franchise</option>
                {franchise?.length > 0 ? (
                  franchise.map((item, index) => (
                    <option key={index} value={item?.franchiseMsisdn ?? item?.msisdn}>
                      {item?.franchiseName ?? item?.name} - {item?.franchiseMsisdn ?? item?.msisdn}
                    </option>
                  ))
                ) : (
                  <option disabled>{selectedMonth ? "No Franchise" : "Select Month First"}</option>
                )}
              </select>
              {errors.selectedFranchise ? <p style={{ color: "#fc692a" }}>{errors.selectedFranchise}</p> : ""}
            </div>
          </div>

          <button
            type="submit"
            className="btn text-white"
            style={{
              backgroundColor: "#FE7235",
              minWidth: "120px",
            }}
            disabled={loading}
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
      ) : approvalData && approvalData.length > 0 ? (
        approvalData.map((wf, index) => (
          <div className="card shadow-sm mb-4 mt-3 border-secondary" key={index} style={{ backgroundColor: "#f8f9fa" }}>
            <div className="card-body p-4">

              <div className="text-danger fw-bold small mb-4 lh-base text-uppercase" style={{ letterSpacing: "0.5px" }}>
                <div>1. PLEASE BE SURE TO TAKE SIGN OF FRANCHISEE/DEALER ON PHYSICAL INVOICE COPY BEFORE CONFIRMING.</div>
                <div>2. ONCE CONFIRMED INVOICE WILL BE SENT TO ERP.</div>
                <div>3. Concerned Officer has to Generate ERP Document No. and Update the Same in Sancharsoft PAYMENT RELEASE option.</div>
                <div>4. After ERP DOCUMENT NO. UPDATE CONFIRMATION , PAYMENT WILL BE RELEASED</div>
              </div>

              <div className="table-responsive bg-white rounded shadow-sm border">
                <table className="table table-bordered mb-0 align-middle text-secondary" style={{ fontSize: "15px" }}>
                  <tbody>
                    <tr>
                      <td className="fw-bold bg-light" style={{ width: "20%" }}>Invoice Number</td>
                      <td style={{ width: "30%" }}>{val(wf.invoiceNumber)}</td>
                      <td className="fw-bold bg-light" style={{ width: "20%" }}>Dealer Code</td>
                      <td style={{ width: "30%" }}>{val(wf.dealercode)}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold bg-light">Commission Type</td>
                      <td>{val(wf.commissionType)}</td>
                      <td className="fw-bold bg-light">Eligible Month</td>
                      <td>{val(wf.elgMonth || wf.commissionMonth)}</td>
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

              <div className="text-center mt-4">
                <button
                  type="button"
                  className="btn btn-light border border-secondary px-4 py-1 shadow-sm text-dark fw-normal"
                  style={{ borderRadius: "4px", fontSize: "14px" }}
                  onClick={() => handleApprove(wf)}
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Confirm"}
                </button>
              </div>

              <div className="text-center text-success fw-bold mt-3 small">
                Note: Invoice amount=(Gross amount-TDS)+GST
              </div>

            </div>
          </div>
        ))
      ) : hasFetched && !loading && !showPopup ? (
        <div className="alert alert-warning mx-2">
          No Pending Approvals Found
        </div>
      ) : null}

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={() => {
          setShowAlertPopup(false);
          resetForm();
        }}
      />
    </div>
  );
}

export default FOSfinalApproval;
