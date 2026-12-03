import React, { useEffect, useState } from "react";
import { getFosUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import { val, rs } from "../common/displayValue";

const normalizePreview = (raw, categoryName) => {
  const recoveryAmount = raw.recoveryAmount ?? raw.recoveryamount ?? null;
  return {
    invoiceNumber: raw.invoiceNumber,
    invoiceRefno: raw.invoiceRefno || raw.invoiceNumber,
    commissionMonth: raw.commissionMonth || raw.elgMonth,
    elgMonth: raw.elgMonth || raw.commissionMonth,
    status: raw.status || raw.franchiseStatus || "PENDING",
    commissionType: raw.commissionType || raw.categoryShortname || categoryName,
    franchiseName: raw.franchiseName || raw.dealerName,
    franchiseAddress: raw.franchiseAddress || raw.dealerAddress,
    franchiseMsisdn: raw.franchiseMsisdn || raw.msisdn,
    franchiseGstin: raw.franchiseGstin || raw.dealerGstin,
    franchisePan: raw.franchisePan || raw.panno,
    dealercode: raw.dealercode,
    hsnCode: raw.hsnCode,
    bsnlName: raw.bsnlName,
    bsnlAddress: raw.bsnlAddress,
    bsnlGstin: raw.bsnlGstin,
    taxableAmount: raw.taxableAmount ?? raw.grossamount,
    tdsAmount: raw.tdsAmount,
    invoiceAmount: raw.invoiceAmount,
    recoveryRemarks: raw.recoveryRemarks,
    recoveryAmount,
    advanceIncentivePaid: raw.advanceIncentivePaid,
    dueAmount: raw.dueAmount,
    netInvoiceAmount:
      raw.netInvoiceAmount ?? raw.invoiceAmount - (recoveryAmount ?? 0),
  };
};

function FosInvoiceunreg() {
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [errors, setErrors] = useState({});
  const [months, setMonths] = useState([]);
  const [franchise, setFranchise] = useState([]);
  const [cats, setCats] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [selectedCircle, setSelectedCircle] = useState("");
  const [FOSurl, setFOSurl] = useState("");
  const [configError, setConfigError] = useState("");
  const [loading, setLoading] = useState(false);
  const [approvalData, setApprovalData] = useState([]);
  const [hasFetched, setHasFetched] = useState(false);
  const [remarks, setRemarks] = useState({});
  const [gstCircles, setGstCircles] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [generationSuccess, setGenerationSuccess] = useState(false);

  const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
  const username = localStorage.getItem("username")?.replace(/"/g, "") || "";

  useEffect(() => {
    const fetchBaseUrl = async () => {
      try {
        const url = await getFosUrl();
        if (!url) {
          const msg = "FOS service URL not found in config.json. Please contact administrator.";
          setConfigError(msg);
          console.error(msg);
          return;
        }
        setFOSurl(url);
      } catch (error) {
        const msg = "Failed to load FOS service configuration.";
        setConfigError(msg);
        console.error(msg, error);
      }
    };
    fetchBaseUrl();
  }, []);

  useEffect(() => {
    if (!FOSurl) return;
    fetchCategory();
    fetchGstCircles();
  }, [FOSurl]);

  const fetchGstCircles = async () => {
    try {
      const response = await fetch(`${FOSurl}/api/gst-circle-states`);
      const data = await response.json();
      setGstCircles(
        Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []
      );
    } catch (error) {
      console.error("Error fetching GST circle states:", error);
    }
  };

  const fetchCategory = async () => {
    try {
      const response = await fetch(
        `${FOSurl}/api/unregistered-invoice/filters/categories?ssaId=${Ssaid}`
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
        `${FOSurl}/api/unregistered-invoice/filters/commission-months?ssaId=${Ssaid}&categoryId=${categoryId}`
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
        `${FOSurl}/api/unregistered-invoice/filters/franchises?ssaId=${Ssaid}&categoryId=${categoryId}&commissionMonth=${month}`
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
    const cat = cats.find(
      (item) =>
        String(item?.categoryId ?? item?.id) === String(value)
    );
    setCategoryName(cat?.categoryShortname ?? cat?.categoryName ?? cat?.name ?? "");
    setSelectedMonth("");
    setSelectedFranchise("");
    setSelectedInvoice("");
    setMonths([]);
    setFranchise([]);
    setInvoices([]);
    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedCat: "" }));
    if (value) {
      fetchCommissionMonths(value);
    }
  };

  const handleCircleChange = (e) => {
    setSelectedCircle(e.target.value);
    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedCircle: "" }));
  };

  const handleMonthChange = (e) => {
    const value = e.target.value;
    setSelectedMonth(value);
    setSelectedFranchise("");
    setSelectedInvoice("");
    setFranchise([]);
    setInvoices([]);
    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedMonth: "" }));
    if (selectedCat && value) {
      fetchFranchises(selectedCat, value);
    }
  };

  const handleFranchiseChange = (e) => {
    const value = e.target.value;
    setSelectedFranchise(value);
    setSelectedInvoice("");
    setInvoices([]);
    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedFranchise: "" }));
    if (value && selectedCat && selectedMonth) {
      fetchPendingInvoices(value);
    }
  };

  const fetchPendingInvoices = async (franchiseMsisdn) => {
    try {
      setLoading(true);
      setHasFetched(false);
      const franchiseValue = franchiseMsisdn || selectedFranchise;

      const params = new URLSearchParams({
        ssaId: Ssaid,
        categoryId: selectedCat,
        commissionMonth: selectedMonth,
        franchiseMsisdn: franchiseValue,
      });

      const response = await fetch(
        `${FOSurl}/api/unregistered-invoice/filters/invoices?${params.toString()}`,
        { method: "GET" }
      );

      const deData = await response.json();

      if (response.ok) {
        const dataArray = Array.isArray(deData?.data)
          ? deData.data
          : Array.isArray(deData)
          ? deData
          : [];
        setInvoices(dataArray.map((w) => w?.invoiceNumber).filter(Boolean));
        setHasFetched(true);
      } else {
        setInvoices([]);
        setGenerationSuccess(false);
        setInvoiceGenerated(deData.message || "No data found");
        setShowPopup(true);
        setHasFetched(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setInvoices([]);
      setGenerationSuccess(false);
      setShowPopup(true);
      setInvoiceGenerated("Something went wrong");
      setHasFetched(true);
    } finally {
      setLoading(false);
    }
  };

  const handleInvoiceChange = (e) => {
    const value = e.target.value;
    setSelectedInvoice(value);
    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedInvoice: "" }));
  };

  const getGstCircleId = () => {
    if (!selectedCircle) return 0;
    const found = gstCircles.find(
      (item) =>
        String(item?.gstCircleId ?? item?.circleId ?? item?.id) ===
          String(selectedCircle) ||
        String(item?.gstCircleName ?? item?.circleName ?? item?.stateName ?? item?.name) ===
          String(selectedCircle)
    );
    if (found) {
      const id = Number(found?.gstCircleId ?? found?.circleId ?? found?.id);
      if (!Number.isNaN(id)) return id;
    }
    const parsed = Number(selectedCircle);
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  const handlePreviewClick = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!selectedCat) newErrors.selectedCat = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (!selectedFranchise) newErrors.selectedFranchise = "Franchise is required";
    if (!selectedCircle) newErrors.selectedCircle = "Circle is required";
    if (!selectedInvoice) newErrors.selectedInvoice = "Invoice is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      setLoading(true);
      setHasFetched(false);
      setApprovalData([]);

      const response = await fetch(
        `${FOSurl}/api/unregistered-invoice/${selectedInvoice}/generate-invoice-preview`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ssaId: Ssaid,
            ssaUsername: username,
            ssaUserHrmsId: hrmsId,
            remarks: remarks[selectedInvoice] || "",
            gstCircleId: getGstCircleId(),
          }),
        }
      );

      const deData = await response.json();

      if (response.ok) {
        const rawData = Array.isArray(deData?.data)
          ? deData.data
          : deData?.data
          ? [deData.data]
          : [];
        setApprovalData(rawData.map((item) => normalizePreview(item, categoryName)).filter(Boolean));
        setHasFetched(true);
      } else {
        setGenerationSuccess(false);
        setInvoiceGenerated(deData.message || "No data found");
        setShowPopup(true);
        setHasFetched(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setGenerationSuccess(false);
      setShowPopup(true);
      setInvoiceGenerated("Something went wrong");
      setHasFetched(true);
    } finally {
      setLoading(false);
    }
  };



  const handleClosePopup = () => {
    if (generationSuccess) {
      window.location.reload();
      return;
    }
    setShowPopup(false);
    setInvoiceGenerated("");
    setGenerationSuccess(false);
  };

  const handleGenerate = async (workflow) => {
    if (!workflow.invoiceNumber) {
      setGenerationSuccess(false);
      setInvoiceGenerated("Invoice number not found");
      setShowPopup(true);
      return;
    }
    try {
      setGenerating(true);
      const response = await fetch(
        `${FOSurl}/api/unregistered-invoice/${workflow.invoiceNumber}/generate-invoice`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ssaId: Ssaid,
            ssaUsername: username,
            ssaUserHrmsId: hrmsId,
            remarks: remarks[workflow.invoiceNumber] || "",
            gstCircleId: getGstCircleId(),
          }),
        }
      );
      const data = await response.json();
      if (response.ok) {
        setGenerationSuccess(true);
        setInvoiceGenerated(data.message || "Invoice generated successfully");
        setShowPopup(true);
      } else {
        setGenerationSuccess(false);
        setInvoiceGenerated(data.message || "Generation failed");
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setGenerationSuccess(false);
      setInvoiceGenerated("Something went wrong");
      setShowPopup(true);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>FOS Invoice Un-Registered</h3>
      </div>

      <div
        className="card p-4"
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
        }}
      >
        <form onSubmit={handlePreviewClick}>
          <div className="row mb-3">
            <div className="col-4 mb-3">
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
                    <option key={index} value={item?.categoryId ?? item?.id}>
                      {item?.categoryShortname ?? item?.categoryName ?? item?.name}
                    </option>
                  ))
                ) : (
                  <option disabled>
                    {configError ? "Unable to load categories" : "No Category"}
                  </option>
                )}
              </select>
{errors.selectedCat ? <p style={{ color: "#fc692a" }}>{errors.selectedCat}</p> : ""}
            </div>

            <div className="col-4 mb-3">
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

            <div className="col-4 mb-3">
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

          <div className="row mb-3">
                <div className="col-4 mb-3">
              <label className="form-label fw-bold">
                Select Invoice
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                value={selectedInvoice}
                onChange={handleInvoiceChange}
                disabled={!selectedFranchise}
              >
                <option value="">Select Invoice</option>
                {invoices?.length > 0 ? (
                  invoices.map((num, index) => (
                    <option key={index} value={num}>
                      {num}
                    </option>
                  ))
                ) : (
                  <option disabled>
                    {selectedFranchise ? "No Invoices" : "Select Franchise First"}
                  </option>
                )}
              </select>
              {errors.selectedInvoice ? <p style={{ color: "#fc692a" }}>{errors.selectedInvoice}</p> : ""}
            </div>
            <div className="col-4 mb-3">
              <label className="form-label fw-bold">
                Select Circle
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                value={selectedCircle}
                onChange={handleCircleChange}
              >
                <option value="">Select Circle</option>
                {gstCircles?.length > 0 ? (
                  gstCircles.map((item, index) => (
                    <option key={index} value={item?.gstCircleId ?? item?.circleId ?? item?.id}>
                      {item?.gstCircleName ?? item?.circleName ?? item?.stateName ?? item?.name}
                    </option>
                  ))
                ) : (
                  <option disabled>No Circle</option>
                )}
              </select>
              {errors.selectedCircle ? <p style={{ color: "#fc692a" }}>{errors.selectedCircle}</p> : ""}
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
            {loading ? "Fetching..." : "Fetch Invoice Preview"}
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
                  Commission Month : <span className="fw-semibold">{workflow.elgMonth || workflow.commissionMonth}</span>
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
                  <p className="mb-1"><strong>FRANCHISEE/DEALER:</strong> {val(workflow.franchiseName)}</p>
                  <p className="mb-1 text-muted">{val(workflow.franchiseAddress)}</p>
                  <p className="mb-1 text-muted">Dealer Code: {val(workflow.dealercode)}</p>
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
                      <th className="pb-2">INVOICE AMOUNT (Rs.)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-bottom-0 fw-semibold text-dark" style={{ fontSize: '0.9rem' }}>
                      <td className="py-3 text-muted fw-normal">1</td>
                      <td className="py-3 fw-bold">{val(workflow.commissionType)}</td>
                      <td className="py-3 text-muted fw-normal">{val(workflow.commissionMonth || workflow.elgMonth)}</td>
                      <td className="py-3">{rs(workflow.taxableAmount)}</td>
                      <td className="py-3">{rs(workflow.tdsAmount)}</td>
                      <td className="py-3">{rs(workflow.invoiceAmount)}</td>
                    </tr>

                    <tr className="border-top">
                      <td colSpan="6" className="text-start ps-3 py-3 align-top">
                        <div className="mb-1 text-muted">Recovery Remarks: <span className="text-dark fw-bold">{val(workflow.recoveryRemarks)}</span></div>
                        <div className="mb-1 text-muted">Recovery Amount(Rs.): <span className="text-dark fw-bold">{rs(workflow.recoveryAmount)}</span></div>
                      </td>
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
                  {rs(workflow.netInvoiceAmount)}
                </div>
              </div>

              <div className="row mt-3 mb-3">
                <div className="col mb-2">
                  <label className="form-label fw-bold mb-1" style={{ fontSize: '0.85rem' }}>Remarks</label>
                  <textarea
                    className="form-control form-control-sm"
                    placeholder="Enter remarks..."
                    rows="1"
                    value={remarks[workflow.invoiceNumber] || ""}
                    onChange={(e) =>
                      setRemarks({ ...remarks, [workflow.invoiceNumber]: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="text-end pt-2 d-flex justify-content-end gap-2">
              
                <button
                  className="btn btn-primary px-4 py-2 border-0 fw-semibold"
                  style={{ fontSize: '0.85rem', borderRadius: '6px', backgroundColor: '#1e5474' }}
                  onClick={() => handleGenerate(workflow)}
                  disabled={generating || showPopup}
                >
                  {generating ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Generating...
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
        hasFetched && !loading && !showPopup && (
          <div className="alert alert-warning mx-2">
            No Pending Approvals Found
          </div>
        )
      )}

    </div>
  );
}

export default FosInvoiceunreg;
