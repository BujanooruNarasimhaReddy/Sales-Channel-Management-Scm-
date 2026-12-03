import React, { useEffect, useState } from "react";
import { getFosUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import MessagePopup from "../common/MessagePopup";
import { val, rs, rsGroup, rsGroupNum, pct } from "../common/displayValue";
import { Link } from "react-router-dom";

function FosBillApproval() {
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [errors, setErrors] = useState({});
  const [franchise, setFranchise] = useState([]);
  const [months, setMonths] = useState([]);
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [FOSurl, setFOSurl] = useState("");
  const [configError, setConfigError] = useState("");
  const [loading, setLoading] = useState(false);
  const [approving, setApproving] = useState(false);
  const [remarks, setRemarks] = useState("");
  const [approvalData, setApprovalData] = useState([]);
  const [hasFetched, setHasFetched] = useState(false);
  const [Insideinvoice, setInsideinvoice] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);
  const [ssaNames, setSsaNames] = useState([]);
  const [cats, setCats] = useState([]);
  const [selectedCat, setSelectedCat] = useState("");

  const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
  const username = localStorage.getItem("username")?.replace(/"/g, "") || "";

  const resetForm = () => {
    setSelectedMonth("");
    setSelectedFranchise("");
    setSelectedCat("");
    setRemarks("");
    setApprovalData([]);
    setMonths([]);
    setFranchise([]);
    setHasFetched(false);
    setSelectedRows([]);
    setInsideinvoice(null);
  };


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


    const fetchSsaNames = async () => {
      try {
        const res = await fetch(`${FOSurl}/api/fos-management/ssas`);
        const data = await res.json();
        const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
        setSsaNames(list);
      } catch (error) {
        console.error("Error fetching SSA names:", error);
      }
    };
    fetchSsaNames();
  }, [FOSurl]);

  const fetchCategory = async () => {
    try {
      const response = await fetch(
        `${FOSurl}/api/bills/pending/commission-categories?ssaId=${Ssaid}`
      );
      const data = await response.json();
      setCats(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching commission categories:", error);
    }
  };

  const fetchFranchises = async (categoryId) => {
    try {
      const url = categoryId
        ? `${FOSurl}/api/bills/pending/franchises?ssaId=${Ssaid}&category=${categoryId}`
        : `${FOSurl}/api/bills/pending/franchises?ssaId=${Ssaid}`;
      const response = await fetch(url);
      const data = await response.json();
      setFranchise(
        Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []
      );
    } catch (error) {
      const msg = "Error fetching franchises. Please try again.";
      console.error(msg, error);
      setConfigError(msg);
    }
  };

 

  const fetchCommissionMonths = async (franchiseMsisdn, categoryId) => {
    try {
      const response = await fetch(
        `${FOSurl}/api/bills/pending/commission-months?ssaId=${Ssaid}&franchiseMsisdn=${franchiseMsisdn}&category=${categoryId}`
      );
      const data = await response.json();
      setMonths(
        Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []
      );
    } catch (error) {
      console.error("Error fetching months:", error);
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
    if (value) {
      fetchFranchises(value);
    }
  };

  const handleFranchiseChange = (e) => {
    const value = e.target.value;
    setSelectedFranchise(value);
    setSelectedMonth("");

    if (value) {
      fetchCommissionMonths(value, selectedCat);
    } else {
      setMonths([]);
    }

    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedFranchise: "" }));
    setSelectedRows([]);
  };

  const handleMonthChange = (e) => {
    setSelectedMonth(e.target.value);
    setApprovalData([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedMonth: "" }));
    setSelectedRows([]);
  };

  const handleRowSelect = (idx) => {
    setSelectedRows((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleButtonClick = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!selectedCat) newErrors.selectedCat = "Category is required";
    if (!selectedFranchise) newErrors.selectedFranchise = "Franchise is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      setLoading(true);
      setHasFetched(false);
      setSelectedRows([]);

      const response = await fetch(
        `${FOSurl}/api/bills/pending?ssaId=${Ssaid}&commissionMonth=${selectedMonth}&franchiseMsisdn=${selectedFranchise}&category=${selectedCat}`,
        { method: "GET" }
      );

      const deData = await response.json();

      if (response.ok) {
        const dataArray = Array.isArray(deData?.data) ? deData.data : Array.isArray(deData) ? deData : [];
        setApprovalData(dataArray);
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

  const getBillNumber = (bill, idx) => {
    if (bill?.billNumber) return bill.billNumber;
    if (bill?.invoiceNumber) return bill.invoiceNumber;
    const yyyymm = (selectedMonth || bill?.commissionMonth || "").replace("-", "");
    return `INV-${bill?.ssaId ?? Ssaid}-${yyyymm}-${String(idx + 1).padStart(4, "0")}`;
  };

  const ApproveBill = async () => {
    if (selectedRows.length === 0) {
      setAlertPopupMsg("Please select at least one bill to approve");
      setAlertPopupType("warning");
      setShowAlertPopup(true);
      return;
    }
    try {
      setApproving(true);
      let successCount = 0;
      let failedCount = 0;
      let errorMsg = "";
      let successMsg = "";

      for (const idx of selectedRows) {
        const bill = approvalData[idx];
        const billNumber = getBillNumber(bill, idx);
        const franchiseMsisdn = bill?.franchiseMsisdn || selectedFranchise;
        if (!billNumber || !franchiseMsisdn) {
          failedCount += 1;
          continue;
        }
        try {
          const response = await fetch(
            `${FOSurl}/api/commission-bills/approve`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                billNumber: billNumber,
                franchiseMsisdn: franchiseMsisdn,
                ssaHRMSUserId:hrmsId,
                ssaHRMSUserName:username,
                remarks: remarks,
              }),
            }
          );

          const data = await response.json();
          if (response.ok) {
            successCount += 1;
            successMsg = data.message || successMsg;
          } else {
            failedCount += 1;
            errorMsg = data.message || errorMsg;
          }
        } catch (error) {
          console.error("Error:", error);
          failedCount += 1;
          errorMsg = errorMsg || "Server error";
        }
      }

      if (successCount > 0 && failedCount === 0) {
        setAlertPopupMsg(successMsg || `${successCount} bill(s) approved successfully`);
        setAlertPopupType("success");
        setShowAlertPopup(true);
        resetForm();
      } else if (successCount > 0 && failedCount > 0) {
        setAlertPopupMsg(
          `${successMsg || successCount + " approved"}, ${failedCount} failed${errorMsg ? " - " + errorMsg : ""}`
        );
        setAlertPopupType("warning");
        setShowAlertPopup(true);
        resetForm();
      } else {
        setAlertPopupMsg(errorMsg || "Approval failed");
        setAlertPopupType("error");
        setShowAlertPopup(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setAlertPopupMsg("Server error");
      setAlertPopupType("error");
      setShowAlertPopup(true);
    } finally {
      setApproving(false);
    }
  };

  const handleLinkclick = async (franchiseMsisdn) => {
    setHasFetched(false);
    setInsideinvoice(null);
    try {
      setLoading(true);

      const response = await fetch(
        `${FOSurl}/api/bills/pending?ssaId=${Ssaid}&commissionMonth=${selectedMonth}&franchiseMsisdn=${selectedFranchise}&category=${selectedCat}`,
        { method: "GET" }
      );

      const deData = await response.json();

      if (response.ok) {
        const rawList = Array.isArray(deData?.data) ? deData.data : Array.isArray(deData) ? deData : [];
        const billDetail = rawList.find((b) => b.franchiseMsisdn === franchiseMsisdn);
        setInsideinvoice(billDetail ? [billDetail] : rawList);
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
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setInvoiceGenerated("");
    resetForm();
    fetchCategory();
    fetchFranchises();
  };

  const handleAlertClose = () => {
    setShowAlertPopup(false);
    resetForm();
    fetchCategory();
    fetchFranchises();
  };

  const getSsaName = (ssaId) => {
    if (!ssaId) return "";
    const match = ssaNames.find((s) => String(s.ssaId) === String(ssaId));
    return match?.ssaName || `SSA-${ssaId}`;
  };

  const currentSsaName = getSsaName(Ssaid);

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>FOS Bill Approval</h3>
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
                      {item?.categoryShortname || item?.categoryName}
                    </option>
                  ))
                ) : (
                  <option disabled>No Categories</option>
                )}
              </select>
              {errors.selectedCat ? (
                <p style={{ color: "#fc692a" }}>{errors.selectedCat}</p>
              ) : (
                ""
              )}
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
              >
                <option value="">Select Franchise</option>
                {franchise?.length > 0 ? (
                  franchise.map((item, index) => (
                    <option
                      key={index}
                      value={item.franchiseMsisdn ?? item.franchiseUserMsisdn}
                    >
                      {item.franchiseName} -{" "}
                      {item.franchiseMsisdn ?? item.franchiseUserMsisdn}
                    </option>
                  ))
                ) : (
                  <option disabled>
                    {configError ? "Unable to load franchises" : "No Franchise"}
                  </option>
                )}
              </select>
              {errors.selectedFranchise ? (
                <p style={{ color: "#fc692a" }}>{errors.selectedFranchise}</p>
              ) : (
                ""
              )}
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
              {errors.selectedMonth ? (
                <p style={{ color: "#fc692a" }}>{errors.selectedMonth}</p>
              ) : (
                ""
              )}
            </div>
          </div>

          <button
            type="submit"
            className="btn text-white"
            style={{
              backgroundColor: "#FE7235",
              minWidth: "120px",
            }}
            disabled={loading || approving}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>
      </div>

      {loading ? (
        <div className="text-center mt-5 mb-4">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : approvalData.length > 0 && !Insideinvoice?.length ? (
        <div className="card shadow-sm mb-5 mt-3 border-0 bg-white" style={{ borderRadius: "16px" }}>
          <div className="card-header bg-white pt-4 px-4 d-flex justify-content-between align-items-center border-bottom-0">
            <div>
              <span className="text-uppercase text-muted tracking-wider small fw-bold">Invoice / Statement</span>
              <h3 className="text-dark fw-bold mt-1">
                Month: <span className="text-primary">{selectedMonth}</span>
              </h3>
              {currentSsaName && (
                <div className="text-muted small">
                  SSA: <span className="fw-semibold text-dark">{currentSsaName}</span>
                </div>
              )}
            </div>
          </div>

          <div className="card-body px-4 pb-4">
            <h6 className="text-muted text-uppercase fw-bold small mb-3 tracking-wide">Pending Bills</h6>
            <div className="table-responsive rounded-3 border">
              <table className="table table-striped table-hover align-middle mb-0">
                <thead className="table-light text-uppercase font-monospace small">
                  <tr>
                    <th>Select</th>
                    <th>Eligible Month</th>
                    <th>Franchise MSISDN</th>
                    <th>FOS Count</th>
                    <th>MNP Activations</th>
                    <th>MNP Slab</th>
                    <th className="text-end">Commission Rate</th>
                    <th className="text-end">Gross Commission Amount</th>
                    <th>Dealers</th>
                    <th className="text-end">View Details</th>
                  </tr>
                </thead>
                <tbody>
                  {approvalData.map((bill, idx) => (
                    <tr key={idx}>
                      <td className="text-center">
                        <input
                          type="checkbox"
                          checked={selectedRows.includes(idx)}
                          onChange={() => handleRowSelect(idx)}
                          disabled={approving}
                        />
                      </td>
                      <td>{val(bill.commissionMonth)}</td>
                      <td>{bill.franchiseMsisdn}</td>
                      <td>{bill.eligibleFosCount}</td>
                      <td>{bill.monthlyMnpActivations}</td>
                      <td>
                        {bill.mnpSlabId} ({bill.mnpSlabMinMnp}
                        {bill.mnpSlabMaxMnp ? ` - ${bill.mnpSlabMaxMnp}` : "+"})
                      </td>
                      <td className="text-end fw-bold text-dark">{pct(bill.commissionRate)}</td>
                      <td className="text-end fw-bold text-dark">{rs(bill.grossCommissionAmount)}</td>
                      <td>{bill.dealers?.length ?? 0}</td>
                      <td>
                        <Link
                          onClick={() => handleLinkclick(bill.franchiseMsisdn)}
                        >
                          Click Here
                        </Link>
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="11">
                      <label className="form-label fw-bold">
                        Enter your Remarks
                      </label>
                      <textarea
                        className="form-control"
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        rows="3"
                        placeholder="Enter approval remarks"
                      />
                    </td>
                  </tr>
              
                </tbody>
              </table>
                <div className="text-center mt-4 pt-3 border-top">
          <button
            type="button"
            className="btn text-white fw-bold shadow-sm px-5 py-2.5"
            style={{
              backgroundColor: "#FE7235",
              minWidth: "180px",
              borderRadius: "12px",
              fontSize: "15px"
            }}
            onClick={ApproveBill}
            disabled={approving || selectedRows.length === 0}
          >
            {approving ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Submitting Selections...
              </>
            ) : (
              "Submit Selected Items"
            )}
          </button>
        </div>
            </div>
          </div>
        </div>
      ) : (
        hasFetched && !loading && !showPopup && (
          <div className="alert alert-warning mx-2">No Pending Approvals Found</div>
        )
      )}

      {Insideinvoice && Insideinvoice.length > 0 ? (
        <div>
          <button
            className="btn btn-outline-secondary btn-sm mb-3 mt-3"
            onClick={() => setInsideinvoice(null)}
          >
            ← Back to Invoice
          </button>

          {Insideinvoice.map((bill, index) => (
            <div key={index} className="card border-0 shadow-sm rounded-4 overflow-hidden my-4">
              <div className="card-header bg-light d-flex justify-content-between align-items-center border-bottom px-3 py-3">
                <div>
                  <h5 className="text-dark mb-0 fw-normal" style={{ fontSize: '1.05rem' }}>
                    Commission Month : <span className="fw-semibold">{val(bill.commissionMonth)}</span>
                  </h5>
                  <div className="text-muted mt-1" style={{ fontSize: '0.8rem' }}>
                    Franchise MSISDN: <strong className="text-dark">{bill.franchiseMsisdn}</strong> &nbsp;|&nbsp;
                    SSA: <strong className="text-dark">{getSsaName(bill.ssaId)}</strong> &nbsp;|&nbsp;
                    Circle ID: <strong className="text-dark">{bill.circleId}</strong>
                  </div>
                </div>
                <div className="text-end">
                  <span className="badge bg-info-subtle text-info border border-info-subtle px-2 py-1 rounded-pill">
                    Eligible FOS: {bill.eligibleFosCount}
                  </span>
                </div>
              </div>

              <div className="card-body p-3 bg-white">
                <div className="row g-3 mb-3 text-start" style={{ fontSize: '0.85rem' }}>
                  <div className="col-md-4">
                    <p className="mb-1"><strong>MNP Activations:</strong> {bill.monthlyMnpActivations}</p>
                    <p className="mb-1"><strong>MNP Slab:</strong> {bill.mnpSlabId} ({bill.mnpSlabMinMnp}{bill.mnpSlabMaxMnp ? ` - ${bill.mnpSlabMaxMnp}` : "+"})</p>
                  </div>
                  <div className="col-md-4">
                    <p className="mb-1"><strong>Commission Rate:</strong> {pct(bill.commissionRate)}</p>
                    <p className="mb-1"><strong>Gross Commission Amount:</strong> {rsGroup(bill.grossCommissionAmount)}</p>
                  </div>
                  <div className="col-md-4">
                    <p className="mb-1"><strong>Dealers Count:</strong> {bill.dealers?.length ?? 0}</p>
                  </div>
                </div>

                <h6 className="text-muted text-uppercase fw-bold small mb-2 tracking-wide">Dealer Details</h6>
                <div className="table-responsive" style={{ maxHeight: "500px", overflowY: "auto" }}>
                  <table className="table table-striped table-hover align-middle mb-0" style={{ minWidth: "1000px" }}>
                    <thead className="table-light sticky-top" style={{ zIndex: 1 }}>
                      <tr className="text-uppercase font-monospace small">
                        <th className="py-2 px-3">Dealer Id</th>
                        <th className="py-2 px-3">Dealer Name</th>
                        <th className="py-2 px-3">FOS Id</th>
                        <th className="py-2 px-3">FOS Code</th>
                        <th className="py-2 px-3">FOS Name</th>
                        <th className="py-2 px-3 text-end">Activation Count</th>
                        <th className="py-2 px-3 text-end">Recharge Amount</th>
                     
                      </tr>
                    </thead>
                    <tbody>
                      {bill.dealers?.length > 0 ? (
                        bill.dealers.map((dealer, dIdx) => (
                          <tr key={dIdx}>
                            <td className="py-2 px-3">{dealer.dealerId}</td>
                            <td className="py-2 px-3">{dealer.dealerName}</td>
                            <td className="py-2 px-3">{dealer.fosId}</td>
                            <td className="py-2 px-3">{dealer.fosCode}</td>
                            <td className="py-2 px-3">{dealer.fosName}</td>
                            <td className="py-2 px-3 text-end">{dealer.activationCount}</td>
                            <td className="py-2 px-3 text-end">{rs(dealer.rechargeAmount)}</td>
                         
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="11" className="text-center py-3">No dealer details found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card-footer bg-white py-3 px-3 d-flex justify-content-between align-items-center" style={{ fontSize: '0.9rem' }}>
                <div className="fw-bold text-dark">
                  Gross Commission Amount
                </div>
                <div className="fw-bold" style={{ color: '#d97706', fontSize: '1.05rem' }}>
                  Rs. {rsGroupNum(bill.grossCommissionAmount)}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}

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

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={handleAlertClose}
      />

    </div>
  );
}

export default FosBillApproval;
