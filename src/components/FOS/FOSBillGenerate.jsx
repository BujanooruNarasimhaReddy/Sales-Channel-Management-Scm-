import React, { useEffect, useState } from "react";
import { getFosUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import MessagePopup from "../common/MessagePopup";
import { val, rs, rsGroup, pct } from "../common/displayValue";

const DECLINE_API_PATH = "/api/commission-bills/decline";

function FOSBillGenerate() {
  const [cats, setCats] = useState([]);
  const [months, setMonths] = useState([]);
  const [franchise, setFranchise] = useState([]);
  const [bills, setBills] = useState([]);
  const [selectedCat, setSelectedCat] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedBill, setSelectedBill] = useState("");
  const [detailData, setDetailData] = useState(null);
  const [selectedFos, setSelectedFos] = useState([]);
  const [remarks, setRemarks] = useState("");
  const [FOSurl, setFOSurl] = useState("");
  const [configError, setConfigError] = useState("");
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [errors, setErrors] = useState({});
  const [hasFetched, setHasFetched] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMsg, setPopupMsg] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [approvalBills, setApprovalBills] = useState([]);
  const [showBillApprovalPopup, setShowBillApprovalPopup] = useState(false);
  const [approvalLoading, setApprovalLoading] = useState(false);
  const [expandedBillId, setExpandedBillId] = useState(null);
  const [generatedMsg, setGeneratedMsg] = useState("");
  const [approvingBill, setApprovingBill] = useState(null);
  const [approvedBills, setApprovedBills] = useState([]);
  const [declinedBills, setDeclinedBills] = useState([]);
  const [actionMessage, setActionMessage] = useState(null);

  const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
  const username = localStorage.getItem("username")?.replace(/"/g, "") || "";
  const firstName = localStorage.getItem("firstName")?.replace(/"/g, "") || "";
  const name = firstName || username || "";
  const userId = hrmsId || username || "";

  const resetForm = () => {
    setSelectedCat("");
    setSelectedMonth("");
    setSelectedFranchise("");
    setSelectedBill("");
    setRemarks("");
    setDetailData(null);
    setSelectedFos([]);
    setMonths([]);
    setFranchise([]);
    setBills([]);
    setHasFetched(false);
    setErrors({});
    setApprovalBills([]);
    setExpandedBillId(null);
    setApprovingBill(null);
    setApprovedBills([]);
    setDeclinedBills([]);
    setActionMessage(null);
  };

  useEffect(() => {
    const fetchBaseUrl = async () => {
      try {
        const url = await getFosUrl();
        if (!url) {
          setConfigError(
            "FOS service URL not found in config.json. Please contact administrator."
          );
          return;
        }
        setFOSurl(url);
      } catch (error) {
        setConfigError("Failed to load FOS service configuration.");
        console.error(error);
      }
    };
    fetchBaseUrl();
  }, []);

  useEffect(() => {
    if (!FOSurl) return;
    fetchCategory();
  }, [FOSurl]);

  const fetchCategory = async () => {
    try {
      const response = await fetch(
        `${FOSurl}/api/bill-generation/categories?ssaId=${Ssaid}`
      );
      const data = await response.json();
      setCats(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchMonths = async (categoryId) => {
    try {
      const response = await fetch(
        `${FOSurl}/api/bill-generation/months?ssaId=${Ssaid}&categoryId=${categoryId}`
      );
      const data = await response.json();
      setMonths(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching months:", error);
    }
  };

  const fetchFranchises = async (categoryId, commissionMonth) => {
    try {
      const response = await fetch(
        `${FOSurl}/api/bill-generation/franchises?ssaId=${Ssaid}&categoryId=${categoryId}&commissionMonth=${commissionMonth}`
      );
      const data = await response.json();
      setFranchise(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching franchises:", error);
    }
  };

  const fetchBills = async (categoryId, commissionMonth, franchiseMsisdn) => {
    try {
      const response = await fetch(
        `${FOSurl}/api/bill-generation/bills?ssaId=${Ssaid}&categoryId=${categoryId}&commissionMonth=${commissionMonth}&franchiseMsisdn=${franchiseMsisdn}`
      );
      const data = await response.json();
      setBills(Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching bills:", error);
    }
  };

  const fetchDetail = async (billId) => {
    try {
      setLoading(true);
      setSelectedFos([]);
      const response = await fetch(
        `${FOSurl}/api/bill-generation/detail?billId=${billId}&ssaId=${Ssaid}&category=${selectedCat}&commissionMonth=${selectedMonth}&franchiseMsisdn=${selectedFranchise}`
      );
      const data = await response.json();
      if (response.ok) {
        const detail = data?.data || data;
        setDetailData(detail);
        const max = detail?.no_of_eligible_fos || detail?.eligibleFosCount || (detail?.fosDetails?.length || 0);
        setSelectedFos((detail?.selectedFosIds || []).slice(0, max));
        setHasFetched(true);
      } else {
        setPopupMsg(data.message || "No detail found");
        setShowPopup(true);
        setHasFetched(true);
      }
    } catch (error) {
      console.error("Error fetching bill detail:", error);
      setPopupMsg("Something went wrong");
      setShowPopup(true);
      setHasFetched(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCat(value);
    setSelectedMonth("");
    setSelectedFranchise("");
    setSelectedBill("");
    setMonths([]);
    setFranchise([]);
    setBills([]);
    setDetailData(null);
    setSelectedFos([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedCat: "" }));
    if (value) fetchMonths(value);
  };

  const handleMonthChange = (e) => {
    const value = e.target.value;
    setSelectedMonth(value);
    setSelectedFranchise("");
    setSelectedBill("");
    setFranchise([]);
    setBills([]);
    setDetailData(null);
    setSelectedFos([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedMonth: "" }));
    if (value) fetchFranchises(selectedCat, value);
  };

  const handleFranchiseChange = (e) => {
    const value = e.target.value;
    setSelectedFranchise(value);
    setSelectedBill("");
    setBills([]);
    setDetailData(null);
    setSelectedFos([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedFranchise: "" }));
    if (value) fetchBills(selectedCat, selectedMonth, value);
  };

  const handleBillChange = (e) => {
    const value = e.target.value;
    setSelectedBill(value);
    setDetailData(null);
    setSelectedFos([]);
    setHasFetched(false);
    setErrors((prev) => ({ ...prev, selectedBill: "", selectedFos: "" }));
  };

  const handleFetchBill = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!selectedCat) newErrors.selectedCat = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (!selectedFranchise)
      newErrors.selectedFranchise = "Franchise is required";
    if (!selectedBill) newErrors.selectedBill = "Bill is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    fetchDetail(selectedBill);
  };

  const handleFosSelect = (fosId) => {
    if (selectedFos.includes(fosId)) {
      setSelectedFos((prev) => prev.filter((id) => id !== fosId));
      return;
    }
    const max = detailData?.no_of_eligible_fos || detailData?.eligibleFosCount || fosDetails.length;
    if (selectedFos.length >= max) {
      setAlertPopupMsg(`Maximum ${max} FOS can be selected`);
      setAlertPopupType("warning");
      setShowAlertPopup(true);
      return;
    }
    setSelectedFos((prev) => [...prev, fosId]);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!selectedCat) newErrors.selectedCat = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (!selectedFranchise)
      newErrors.selectedFranchise = "Franchise is required";
    if (!selectedBill) newErrors.selectedBill = "Bill is required";
    if (!selectedFos.length)
      newErrors.selectedFos = "Select at least one FOS";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    try {
      setGenerating(true);
      const response = await fetch(`${FOSurl}/api/bill-generation/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billId: detailData?.billId || selectedBill,
          fosIds: selectedFos,
          remarks: remarks,
          userId: userId,
          name: name,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        const result = data?.data ?? data;
        const generatedBillNumber =
          result?.billNumber || result?.invoiceNumber || result?.billId || "";
        setGeneratedMsg(data.message || "Bill generated successfully");
        setExpandedBillId(null);
        setShowBillApprovalPopup(true);
        fetchBillApprovalData(generatedBillNumber, result);
      } else {
        setAlertPopupMsg(data.message || "Bill generation failed");
        setAlertPopupType("error");
        setShowAlertPopup(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setAlertPopupMsg("Server error");
      setAlertPopupType("error");
      setShowAlertPopup(true);
    } finally {
      setGenerating(false);
    }
  };

  const handleCloseAlert = () => {
    setShowAlertPopup(false);
    resetForm();
    fetchCategory();
  };

  const fetchBillApprovalData = async (generatedBillNumber, generatedBillFallback) => {
    try {
      setApprovalLoading(true);
      const response = await fetch(
        `${FOSurl}/api/bills/pending?ssaId=${Ssaid}&commissionMonth=${selectedMonth}&franchiseMsisdn=${selectedFranchise}&category=${selectedCat}`
      );
      const deData = await response.json();
      const pendingList = Array.isArray(deData?.data)
        ? deData.data
        : Array.isArray(deData)
        ? deData
        : [];

      let list = [];
      if (generatedBillNumber) {
        const key = String(generatedBillNumber);
        list = pendingList.filter(
          (b) =>
            String(b?.billNumber || "") === key ||
            String(b?.invoiceNumber || "") === key ||
            String(b?.billId ?? b?.id ?? "") === key
        );
      }
      if (list.length === 0 && pendingList.length === 1) {
        list = [pendingList[0]];
      }
      if (
        list.length === 0 &&
        generatedBillFallback &&
        (generatedBillFallback.dealers ||
          generatedBillFallback.eligibleFosCount !== undefined)
      ) {
        list = [generatedBillFallback];
      }
      setApprovalBills(list);
    } catch (error) {
      console.error("Error fetching bill approval data:", error);
      setApprovalBills([]);
    } finally {
      setApprovalLoading(false);
    }
  };

  const handleCloseApprovalPopup = () => {
    setShowBillApprovalPopup(false);
    setExpandedBillId(null);
    setGeneratedMsg("");
    resetForm();
    fetchCategory();
  };

  const getBillKey = (bill, idx) =>
    bill?.billNumber || bill?.invoiceNumber || String(idx);

  const getResolvableBill = (bill, idx) => {
    const yyyymm = (selectedMonth || bill?.commissionMonth || "").replace(
      "-",
      ""
    );
    const billNumber =
      bill?.billNumber ||
      bill?.invoiceNumber ||
      `INV-${bill?.ssaId ?? Ssaid}-${yyyymm}-${String(idx + 1).padStart(4, "0")}`;
    const franchiseMsisdn = bill?.franchiseMsisdn || selectedFranchise;
    return { billNumber, franchiseMsisdn };
  };

  const handleApproveFromGenerate = async (bill, idx) => {
    const { billNumber, franchiseMsisdn } = getResolvableBill(bill, idx);
    if (!billNumber || !franchiseMsisdn) {
      setActionMessage({
        text: "Bill number or franchise MSISDN missing",
        type: "error",
      });
      return;
    }
    const key = getBillKey(bill, idx);
    setApprovingBill(key);
    try {
      const response = await fetch(`${FOSurl}/api/commission-bills/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billNumber,
          franchiseMsisdn,
          ssaHRMSUserId: hrmsId,
          ssaHRMSUserName: username,
          remarks,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setApprovedBills((prev) => [...prev, key]);
        setDeclinedBills((prev) => prev.filter((k) => k !== key));
        setActionMessage({
          text: data.message || "Bill approved successfully",
          type: "success",
        });
      } else {
        setActionMessage({
          text: data.message || "Bill approval failed",
          type: "error",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      setActionMessage({ text: "Server error", type: "error" });
    } finally {
      setApprovingBill(null);
    }
  };

  const handleDeclineFromGenerate = async (bill, idx) => {
    const { billNumber, franchiseMsisdn } = getResolvableBill(bill, idx);
    if (!billNumber || !franchiseMsisdn) {
      setActionMessage({
        text: "Bill number or franchise MSISDN missing",
        type: "error",
      });
      return;
    }
    const key = getBillKey(bill, idx);
    setApprovingBill(key);
    try {
      const response = await fetch(`${FOSurl}${DECLINE_API_PATH}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billNumber,
          franchiseMsisdn,
          ssaHRMSUserId: hrmsId,
          ssaHRMSUserName: username,
          remarks,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setDeclinedBills((prev) => [...prev, key]);
        setApprovedBills((prev) => prev.filter((k) => k !== key));
        setActionMessage({
          text: data.message || "Bill declined",
          type: "success",
        });
      } else {
        setActionMessage({
          text: data.message || "Bill decline failed",
          type: "error",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      setActionMessage({ text: "Server error", type: "error" });
    } finally {
      setApprovingBill(null);
    }
  };

  const fosDetails = detailData?.fosDetails || [];
  const maxEligibleFos =
    detailData?.no_of_eligible_fos ||
    detailData?.eligibleFosCount ||
    fosDetails.length;
  const statusColor =
    detailData?.billStatus === "APPROVED"
      ? "text-success"
      : detailData?.billStatus === "DRAFT"
      ? "text-warning"
      : "text-primary";

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>FOS Bill Generate</h3>
      </div>

      <div
        className="card p-4"
        style={{ backgroundColor: "#f5f5f5", borderRadius: "10px" }}
      >
        <form onSubmit={handleGenerate}>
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
                    <option key={index} value={item?.categoryId || item?.id}>
                      {item?.categoryShortname ||
                        item?.categoryShortName ||
                        item?.categoryName ||
                        item?.name}
                    </option>
                  ))
                ) : (
                  <option disabled>No Categories</option>
                )}
              </select>
              {errors.selectedCat && (
                <p style={{ color: "#fc692a" }}>{errors.selectedCat}</p>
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
                disabled={!selectedCat}
              >
                <option value="">Select Month</option>
                {months?.length > 0 ? (
                  months.map((item, index) => (
                    <option
                      key={index}
                      value={
                        item?.commissionMonth ||
                        item?.month ||
                        item?.value ||
                        item?.monthValue ||
                        item
                      }
                    >
                      {item?.commissionMonth ||
                        item?.month ||
                        item?.value ||
                        item?.monthValue ||
                        item}
                    </option>
                  ))
                ) : (
                  <option disabled>No Pending Months</option>
                )}
              </select>
              {errors.selectedMonth && (
                <p style={{ color: "#fc692a" }}>{errors.selectedMonth}</p>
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
                disabled={!selectedMonth}
              >
                <option value="">Select Franchise</option>
                {franchise?.length > 0 ? (
                  franchise.map((item, index) => {
                    const msisdn =
                      item?.franchiseMsisdn ||
                      item?.franchiseUserMsisdn ||
                      item?.msisdn ||
                      "";
                    const fname =
                      item?.franchiseName || item?.name || "";
                    return (
                      <option key={index} value={msisdn}>
                        {fname ? `${fname} - ${msisdn}` : msisdn}
                      </option>
                    );
                  })
                ) : (
                  <option disabled>
                    {configError
                      ? "Unable to load franchises"
                      : "No Franchise"}
                  </option>
                )}
              </select>
              {errors.selectedFranchise && (
                <p style={{ color: "#fc692a" }}>
                  {errors.selectedFranchise}
                </p>
              )}
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-4 mb-3">
              <label className="form-label fw-bold">
                Select Bill
                <span style={{ color: "#FE7235" }}> *</span>
              </label>
              <select
                className="form-select"
                value={selectedBill}
                onChange={handleBillChange}
                disabled={!selectedFranchise}
              >
                <option value="">Select Bill</option>
                {bills?.length > 0 ? (
                  bills.map((item, index) => {
                    const billVal =
                      item?.billId || item?.id || item?.billNumber || "";
                    const billLabel =
                      item?.billNumber ||
                      item?.invoiceNumber ||
                      billVal ||
                      "Bill";
                    return (
                      <option key={index} value={billVal}>
                        {billLabel}
                      </option>
                    );
                  })
                ) : (
                  <option disabled>No Bills</option>
                )}
              </select>
              {errors.selectedBill && (
                <p style={{ color: "#fc692a" }}>{errors.selectedBill}</p>
              )}
            </div>
          </div>

          <div className="text-end">
            <button
              type="button"
              className="btn btn-outline-secondary"
              style={{ minWidth: "120px" }}
              onClick={() => {
                resetForm();
                fetchCategory();
              }}
              disabled={loading || generating}
            >
              Reset
            </button>
            <button
              type="button"
              className="btn text-white ms-2"
              style={{backgroundColor: "#FE7235", minWidth: "120px" }}
              onClick={handleFetchBill}
              disabled={loading || generating}
            >
              {loading ? "Fetching..." : "Fetch Bill"}
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="text-center mt-5 mb-4">
          <div className="spinner-border text-primary"></div>
        </div>
      ) : hasFetched && !detailData ? (
        <div className="alert alert-warning mx-2 mt-3">
          No Bill Details Found
        </div>
      ) : detailData ? (
        <div
          className="card shadow-sm mb-5 mt-3 border-0 bg-white"
          style={{ borderRadius: "16px" }}
        >
          <div className="card-header bg-white pt-4 px-4 d-flex justify-content-between align-items-center border-bottom-0">
            <div>
              <span className="text-uppercase text-muted tracking-wider small fw-bold">
                Bill Detail
              </span>
              <h3 className="text-dark fw-bold mt-1">
                Bill No:{" "}
                <span className="text-primary">
                  {detailData?.billNumber}
                </span>
              </h3>
              <div className="text-muted small mt-1">
                Invoice:{" "}
                <span className="fw-semibold text-dark">
                  {detailData?.invoiceNumber}
                </span>{" "}
                &nbsp;|&nbsp; Status:{" "}
                <span className={`fw-semibold ${statusColor}`}>
                  {detailData?.billStatus}
                </span>{" "}
                &nbsp;|&nbsp; Date:{" "}
                <span className="fw-semibold text-dark">
                  {detailData?.billDate}
                </span>
              </div>
            </div>
            <div className="text-end">
              <div className="badge bg-info-subtle text-info border border-info-subtle px-2 py-1 rounded-pill">
                Eligible FOS:{" "}
                {detailData?.no_of_eligible_fos ||
                  detailData?.eligibleFosCount}
              </div>
            </div>
          </div>

          <div className="card-body px-4 pb-4">
            <div
              className="row g-3 mb-3 text-start p-3 bg-light rounded"
              style={{ fontSize: "0.85rem" }}
            >
              <div className="col-md-3">
                <p className="mb-1">
                  <strong>Franchise MSISDN:</strong>{" "}
                  {detailData?.franchiseMsisdn}
                </p>
                <p className="mb-1">
                  <strong>Dealer Code:</strong>{" "}
                  {detailData?.franchiseDealerCode}
                </p>
              </div>
              <div className="col-md-3">
                <p className="mb-1">
                  <strong>Commission Month:</strong>{" "}
                  {detailData?.selectedMonth || detailData?.commissionMonth}
                </p>
                <p className="mb-1">
                  <strong>MNP Activations:</strong>{" "}
                  {detailData?.monthlyMnpActivations}
                </p>
              </div>
              <div className="col-md-3">
                <p className="mb-1">
                  <strong>Commission Rate:</strong> {pct(detailData?.commissionRate)}
                </p>
                <p className="mb-1">
                  <strong>Gross Amount:</strong> {rsGroup(detailData?.grossCommissionAmount)}
                </p>
              </div>
              <div className="col-md-3">
                <p className="mb-1">
                  <strong>Taxable Amount:</strong> {rsGroup(detailData?.taxableAmount)}
                </p>
                <p className="mb-1">
                  <strong>GST No:</strong>{" "}
                  {val(detailData?.gstNumber)}
                </p>
              </div>
            </div>

            <h6 className="text-muted text-uppercase fw-bold small mb-2 tracking-wide">
              FOS Details
              {detailData && (
                <span className="ms-2 badge bg-light text-dark border small fw-normal">
                  Selected: {selectedFos.length} / {maxEligibleFos}
                </span>
              )}
            </h6>
            <div className="table-responsive rounded-3 border">
              <table className="table table-striped table-hover align-middle mb-0">
                <thead className="table-light text-uppercase font-monospace small">
                  <tr>
                    <th>Select</th>
                    <th>S.No</th>
                    <th>FOS ID</th>
                    <th>FOS Code</th>
                    <th>FOS Name</th>
                    <th>Franchisee</th>
                    <th>Month</th>
                    <th>CAFs</th>
                    <th>Eligibility</th>
                    <th>Eligible From</th>
                  </tr>
                </thead>
                <tbody>
                  {fosDetails.length > 0 ? (
                    fosDetails.map((row, idx) => (
                      <tr key={idx}>
                        <td className="text-center">
                          <input
                            type="checkbox"
                            checked={selectedFos.includes(row.fosId)}
                            onChange={() => handleFosSelect(row.fosId)}
                            disabled={generating}
                          />
                        </td>
                        <td>{row.sNo}</td>
                        <td>{row.fosId}</td>
                        <td>{row.fosCode}</td>
                        <td>{row.fosName}</td>
                        <td>{row.franchisee}</td>
                        <td>
                          {row.selectedMonth ||
                            detailData?.selectedMonth}
                        </td>
                        <td>{row.noOfCafs ?? row.no_of_cafs}</td>
                        <td>
                          <span
                            className={`badge ${
                              row.eligibility === "ELIGIBLE"
                                ? "bg-success-subtle text-success border border-success-subtle"
                                : "bg-secondary-subtle text-secondary border border-secondary-subtle"
                            }`}
                          >
                            {row.eligibility}
                          </span>
                        </td>
                        <td>
                          {row.fosElgFrom || row.fos_elg_from || "—"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="10" className="text-center py-3">
                        No FOS details found
                      </td>
                    </tr>
                  )}
                  <tr>
                    <td colSpan="10">
                      <label className="form-label fw-bold">
                        Enter your Remarks
                      </label>
                      <textarea
                        className="form-control"
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        rows="3"
                        placeholder="Enter remarks"
                      />
                      {errors.selectedFos && (
                        <p
                          className="mt-1 mb-0"
                          style={{ color: "#fc692a" }}
                        >
                          {errors.selectedFos}
                        </p>
                      )}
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
                    fontSize: "15px",
                  }}
                  onClick={handleGenerate}
                  disabled={generating}
                >
                  {generating ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Generating...
                    </>
                  ) : (
                    "Generate Bill"
                  )}
                </button>
              </div>
            </div>

            <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
              <div className="fw-bold text-dark" style={{ fontSize: "0.95rem" }}>
                Gross Commission Amount
              </div>
              <div className="fw-bold" style={{ color: "#d97706", fontSize: "1.05rem" }}>
                {rsGroup(detailData?.grossCommissionAmount)}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {showPopup && (
        <div className="popupDIFFS">
          <div className="popup-contentdIFFS p-4 text-center">
            <p className="mb-4">{popupMsg}</p>
            <center>
              <button
                className="btn text-white"
                style={{ backgroundColor: "#FE7235" }}
                onClick={() => {
                  setShowPopup(false);
                  setPopupMsg("");
                }}
              >
                OK
              </button>
            </center>
          </div>
        </div>
      )}

      {showBillApprovalPopup && (
        <div className="popupDIFF">
          <div
            className="popup-contentdIFF p-4 text-start"
            style={{
              maxWidth: "900px",
              width: "95%",
              maxHeight: "85vh",
              overflowY: "auto",
            }}
          >
            <div className="text-center mb-3">
              <h5 className="fw-bold text-success mb-1">
                Bill Generated — Approval Preview
              </h5>
              <p className="mb-0 text-muted">
                {generatedMsg || "Bill generated successfully"}
              </p>
            </div>

            {approvalLoading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary"></div>
              </div>
            ) : approvalBills.length === 0 ? (
              <div className="alert alert-warning text-center mb-0">
                Bill not found in pending list — please check the Bill Approval
                page.
              </div>
            ) : (
              approvalBills.map((bill, idx) => {
                const billKey =
                  bill?.billNumber || bill?.invoiceNumber || String(idx);
                const isExpanded = expandedBillId === billKey;
                const dealers = bill?.dealers || [];
                const isApproved = approvedBills.includes(billKey);
                const isDeclined = declinedBills.includes(billKey);
                const acting = approvingBill === billKey;
                return (
                  <div key={billKey} className="card border rounded mb-3">
                    <div className="card-body">
                      <div
                        className="row g-3 text-start"
                        style={{ fontSize: "0.85rem" }}
                      >
                        <div className="col-md-4">
                          <p className="mb-1">
                            <strong>Eligible Month:</strong>{" "}
                            {bill?.commissionMonth}
                          </p>
                          <p className="mb-1">
                            <strong>Franchise MSISDN:</strong>{" "}
                            {bill?.franchiseMsisdn}
                          </p>
                        </div>
                        <div className="col-md-4">
                          <p className="mb-1">
                            <strong>Eligible FOS:</strong>{" "}
                            {bill?.eligibleFosCount}
                          </p>
                          <p className="mb-1">
                            <strong>MNP Activations:</strong>{" "}
                            {bill?.monthlyMnpActivations}
                          </p>
                          <p className="mb-1">
                            <strong>MNP Slab:</strong> {bill?.mnpSlabId} (
                            {bill?.mnpSlabMinMnp}
                            {bill?.mnpSlabMaxMnp
                              ? ` - ${bill?.mnpSlabMaxMnp}`
                              : "+"}
                            )
                          </p>
                        </div>
                        <div className="col-md-4">
                          <p className="mb-1">
                            <strong>Commission Rate:</strong> {pct(bill?.commissionRate)}
                          </p>
                          <p className="mb-1">
                            <strong>Dealers:</strong> {dealers.length}
                          </p>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() =>
                            setExpandedBillId(isExpanded ? null : billKey)
                          }
                        >
                          {isExpanded
                            ? "Hide Dealer Details"
                            : "Show Dealer Details"}
                        </button>
                        <div className="fw-bold" style={{ color: "#d97706" }}>
                          Gross Commission Amount: {rsGroup(bill?.grossCommissionAmount)}
                        </div>
                      </div>

                      <div className="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
                        {isApproved ? (
                          <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2">
                            Approved ✓
                          </span>
                        ) : isDeclined ? (
                          <span className="badge bg-danger-subtle text-danger border border-danger-subtle px-3 py-2">
                            Declined ✕
                          </span>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="btn btn-sm btn-success"
                              onClick={() => handleApproveFromGenerate(bill, idx)}
                              disabled={acting}
                            >
                              {acting ? (
                                <>
                                  <span
                                    className="spinner-border spinner-border-sm me-1"
                                    role="status"
                                    aria-hidden="true"
                                  ></span>
                                  Approving...
                                </>
                              ) : (
                                "Approve"
                              )}
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeclineFromGenerate(bill, idx)}
                              disabled={acting}
                            >
                              {acting ? "Declining..." : "Decline"}
                            </button>
                          </>
                        )}
                      </div>

                      {isExpanded && (
                        <div
                          className="table-responsive mt-3"
                          style={{ maxHeight: "300px", overflowY: "auto" }}
                        >
                          <table className="table table-striped table-hover align-middle mb-0">
                            <thead className="table-light sticky-top">
                              <tr className="text-uppercase font-monospace small">
                                <th>Dealer Id</th>
                                <th>Dealer Name</th>
                                <th>FOS Id</th>
                                <th>FOS Code</th>
                                <th>FOS Name</th>
                                <th className="text-end">
                                  Activation Count
                                </th>
                                <th className="text-end">Recharge Amount</th>
                              </tr>
                            </thead>
                            <tbody>
                              {dealers.length > 0 ? (
                                dealers.map((dealer, dIdx) => (
                                  <tr key={dIdx}>
                                    <td>{dealer.dealerId}</td>
                                    <td>{dealer.dealerName}</td>
                                    <td>{dealer.fosId}</td>
                                    <td>{dealer.fosCode}</td>
                                    <td>{dealer.fosName}</td>
                                    <td className="text-end">
                                      {dealer.activationCount}
                                    </td>
                                    <td className="text-end">
                                      {rs(dealer.rechargeAmount)}
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td
                                    colSpan="7"
                                    className="text-center py-3"
                                  >
                                    No dealer details found
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {actionMessage && (
              <div
                className={`text-center mb-3 fw-bold ${
                  actionMessage.type === "success"
                    ? "text-success"
                    : "text-danger"
                }`}
              >
                {actionMessage.text}
              </div>
            )}

            <div className="text-center mt-3">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleCloseApprovalPopup}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={handleCloseAlert}
      />
    </div>
  );
}

export default FOSBillGenerate;
