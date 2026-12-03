import React, { useEffect, useState } from "react";
import { getCAFUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";

function CAFFinalapproval() {
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [errors, setErrors] = useState({});
  const [dealerCodes, setDealerCodes] = useState([]);
  const [remarks, setRemarks] = useState({});
  const [remarksError, setRemarksError] = useState({});
  const [invoiceNumbers, setInvoiceNumbers] = useState([]);
  const [cats, setCats] = useState([]);
  const [selectedDealerCode, setSelectedDealerCode] = useState("");
  const [selectedInvoiceNumber, setSelectedInvoiceNumber] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [CAFurl, setCAFurl] = useState("");
  const [loading, setLoading] = useState(false);
  const [approving, setApproving] = useState(false);
  const [approvalData, setApprovalData] = useState([]);
  const [hasFetched, setHasFetched] = useState(false);
  const [selectedCircle, setSelectedCircle] = useState("");
     const [circles, setCircles] = useState([]);
  const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
  const username = localStorage.getItem("username")?.replace(/"/g, "") || "";

  useEffect(() => {
    const fetchDealerUrl = async () => {
      try {
        const url = await getCAFUrl();
        setCAFurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
    fetchDealerUrl();
  }, []);

  useEffect(() => {
    if (!CAFurl) return;
    fetchCategory();
    
  }, [CAFurl]);

  const fetchDealerCodes = async (categoryId) => {
    try {
      const response = await fetch(
        `${CAFurl}/postpaid-caf/api/ssa/dealerCode?ssaId=${Ssaid}&categoryId=${categoryId}`
      );
      const data = await response.json();
      setDealerCodes(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching dealer codes:", error);
    }
  }


  const fetchCategory = async () => {
    try {
      const response = await fetch(
        `${CAFurl}/postpaid-caf/api/ssa/categories?ssaId=${Ssaid}`
      );
      const data = await response.json();
      setCats(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleDealerCodeChange = (e) => {
    const value = e.target.value;
    setSelectedDealerCode(value);
    if (value) {
      fetchInvoiceNumbers(value, selectedCat);
    }
  };

  const fetchInvoiceNumbers = async (dealerCode, categoryId) => {
    try {
      const response = await fetch(
        `${CAFurl}/postpaid-caf/api/ssa/invoice?ssaId=${Ssaid}&categoryId=${categoryId}&dealerCode=${dealerCode}`
      );
      const data = await response.json();
      setInvoiceNumbers(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching invoice numbers:", error);
    }
  };

  const clearAllData = () => {
    setSelectedDealerCode("");
    setSelectedInvoiceNumber("");
    setSelectedCat("");
    setDealerCodes([]);
    setInvoiceNumbers([]);
    setApprovalData([]);
    setInvoiceGenerated("");
    setRemarks({});
    setRemarksError({});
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
    if (!(remarks[wf.invoiceNumber] || "").trim()) {
      setRemarksError((prev) => ({ ...prev, [wf.invoiceNumber]: true }));
      return;
    }
    try {
      setApproving(true);
      const response = await fetch(
        `${CAFurl}/postpaid-caf/api/ssa/approve`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
           invoiceNo: wf.invoiceNumber,
           status: "APPROVED",
           remarks: remarks[wf.invoiceNumber] || "",
           ssaId: parseInt(Ssaid),
           categoryId: selectedCat,
           finalSsaUserHrmsId: hrmsId,
           finalSsaUsername: username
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
    if (!selectedDealerCode) newErrors.selectedDealerCode = "Dealer Code is required";
    if (!selectedInvoiceNumber) newErrors.selectedInvoiceNumber = "Invoice Number is required";
     
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      setLoading(true);
      setHasFetched(false);

      const response = await fetch(
        `${CAFurl}/postpaid-caf/api/ssa/pending?invoiceNumber=${selectedInvoiceNumber}&categoryId=${selectedCat}&dealerCode=${selectedDealerCode}&ssaId=${Ssaid}`,
        {
          method: "GET",
        }
      );

      const deData = await response.json();

      if (response.ok) {
        const dataArray = Array.isArray(deData?.data) ? deData.data : Array.isArray(deData) ? deData : [];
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
        <h3>Final Approval For CAF </h3>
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
                  fetchDealerCodes(categoryId);
                  setErrors((prev) => ({ ...prev, selectedCat: "" }));
                }}
              >
                <option value="">Select Category</option>
                {cats?.map((item) => (
                  <option
                    key={item?.categoryId}
                    value={item?.categoryId}
                  >
                    {item?.categoryShortName}
                  </option>
                ))}
              </select>
              {errors.selectedCat ? <p style={{ color: "#fc692a" }}>{errors.selectedCat}</p> : ''}
            </div>

            <div className="col mb-3">
              <label className="form-label fw-bold">
                Select Dealer Code
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                disabled={showAlertPopup}
                value={selectedDealerCode}
                onChange={(e) => {
                  handleDealerCodeChange(e);
                  setErrors((prev) => ({ ...prev, selectedDealerCode: "" }));
                }}
              >
                <option value="">Select Dealer Code</option>
                {dealerCodes?.length > 0 ? (
                  dealerCodes.map((item, index) => (
                    <option key={index} value={item.dealerCode}>
                      {item.dealerCode}
                    </option>
                  ))
                ) : (
                  <option disabled>No Dealer Code</option>
                )}
              </select>
              {errors.selectedDealerCode ? <p style={{ color: "#fc692a" }}>{errors.selectedDealerCode}</p> : ''}
            </div>

            <div className="col mb-3">
              <label className="form-label fw-bold">
                Select Invoice Number
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                disabled={showAlertPopup}
                value={selectedInvoiceNumber}
                onChange={(e) => {
                  setSelectedInvoiceNumber(e.target.value);
                  setErrors((prev) => ({ ...prev, selectedInvoiceNumber: "" }));
                }}
              >
                <option value="">Select Invoice Number</option>
                {invoiceNumbers?.length > 0 ? (
                  invoiceNumbers.map((item, index) => (
                    <option key={index} value={item.invoiceNo}>
                      {item.invoiceNo}
                    </option>
                  ))
                ) : (
                  <option disabled>No Invoice</option>
                )}
              </select>
              {errors.selectedInvoiceNumber ? <p style={{ color: "#fc692a" }}>{errors.selectedInvoiceNumber}</p> : ''}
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
                      <td style={{ width: "30%" }}>{val(workflow.invoiceNumber)}</td>
                      <td className="fw-bold bg-light" style={{ width: "20%" }}>Dealer Code</td>
                      <td style={{ width: "30%" }}>{val(workflow.dealerCode || workflow.franchiseMsisdn)}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold bg-light">Commission Type</td>
                      <td>{val(workflow.commissionType)}</td>
                      <td className="fw-bold bg-light">Eligible Month</td>
                      <td>{val(workflow.commissionMonth || workflow.elgMonth)}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold bg-light">Gross Amount</td>
                      <td>{rs(workflow.taxableAmount)}</td>
                      <td className="fw-bold bg-light">TDS</td>
                      <td>{rs(workflow.tdsAmount)}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold bg-light">GST</td>
                      <td>{rs(workflow.totalGstAmount)}</td>
                      <td className="fw-bold bg-light">GST_TDS</td>
                      <td>{rs(workflow.gstTdsAmount)}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold bg-light">Invoice Amount</td>
                      <td>{rs(workflow.invoiceAmount)}</td>
                      <td className="fw-bold bg-light">Recovery Amount</td>
                      <td>{rs(workflow.recoveryAmount)}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold bg-light">Net Invoice Amount</td>
                      <td colSpan="3" className="fw-semibold text-dark">{rs(workflow.netInvoiceAmount)}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold bg-light">Remarks</td>
                      <td colSpan="3">
                        <textarea
                          className="form-control form-control-sm"
                          rows="2"
                          placeholder="Enter approval remarks..."
                          value={remarks[workflow.invoiceNumber] || ""}
                          onChange={(e) => {
                            setRemarks({ ...remarks, [workflow.invoiceNumber]: e.target.value });
                            setRemarksError((prev) => ({ ...prev, [workflow.invoiceNumber]: false }));
                          }}
                        />
                        {remarksError[workflow.invoiceNumber] && (
                          <small className="text-danger fw-semibold">Remarks are required</small>
                        )}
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
                  onClick={() => generateInvoice(workflow)}
                  disabled={approving || showPopup}
                >
                  {approving ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Processing...
                    </>
                  ) : (
                    "Final Approval"
                  )}
                </button>
              </div>

              <div className="text-center text-success fw-bold mt-3 small">
                Note: Invoice amount=(Gross amount-TDS)+GST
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

export default CAFFinalapproval;
