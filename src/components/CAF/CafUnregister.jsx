import React, { useEffect, useState } from "react";
import MessagePopup from "../common/MessagePopup";
import { val, rs, rsGroupNum } from "../common/displayValue";
import { getCAFUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import "../MnpCommission/MNP.css";

function CafUnregister() {
  /* =====================================================
     LOCAL STORAGE
  ===================================================== */

  const ssaId =
    localStorage.getItem("ssaId")?.replace(/"/g, "") || "";

  const hrmsId =
    localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";

  const username =
    localStorage.getItem("username")?.replace(/"/g, "") || "";

  /* =====================================================
     BASE URL
  ===================================================== */

  const [CAFurl, setCAFurl] = useState("");

  /* =====================================================
     DROPDOWN DATA
  ===================================================== */

  const [categories, setCategories] = useState([]);
  const [months, setMonths] = useState([]);
  const [franchises, setFranchises] = useState([]);
  const [circles, setCircles] = useState([]);

  /* =====================================================
     SELECTED DROPDOWN VALUES
  ===================================================== */

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedCircle, setSelectedCircle] = useState("");

  /* =====================================================
     TABLE / INVOICE DATA
  ===================================================== */

  const [approvalData, setApprovalData] = useState([]);

  /*
   * Per-invoice approval remarks, keyed by invoiceNumber.
   */
  const [remarks, setRemarks] = useState({});

  /* =====================================================
     LOADING
  ===================================================== */

  const [loadingCategories, setLoadingCategories] =
    useState(false);

  const [loadingMonths, setLoadingMonths] =
    useState(false);

  const [loadingFranchises, setLoadingFranchises] =
    useState(false);

  const [loadingCircles, setLoadingCircles] =
    useState(false);

  const [loadingTable, setLoadingTable] =
    useState(false);

  const [approving, setApproving] =
    useState(false);

  /* =====================================================
     FORM ERRORS
  ===================================================== */

  const [errors, setErrors] = useState({});

  const [hasFetched, setHasFetched] =
    useState(false);

  /* =====================================================
     PENDING FETCH FAILURE POPUP
  ===================================================== */

  const [showPopup, setShowPopup] =
    useState(false);

  const [invoiceGenerated, setInvoiceGenerated] =
    useState("");

  /* =====================================================
     APPROVAL RESULT POPUP
  ===================================================== */

  const [showAlertPopup, setShowAlertPopup] =
    useState(false);

  const [alertPopupMsg, setAlertPopupMsg] =
    useState("");

  const [alertPopupType, setAlertPopupType] =
    useState("success");

  /* =====================================================
     INITIAL API CALLS
  ===================================================== */

  useEffect(() => {
    const fetchUrl = async () => {
      try {
        const url = await getCAFUrl();
        setCAFurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
    fetchUrl();
  }, []);

  useEffect(() => {
    if (!CAFurl) return;
    fetchCategories();
    fetchCircles();
  }, [CAFurl]);

  /* =====================================================
     FETCH CATEGORIES
  ===================================================== */

  const fetchCategories = async () => {
    if (!ssaId) {
      console.warn(
        "SSA ID not found in localStorage."
      );

      return;
    }

    try {
      setLoadingCategories(true);

      const response = await fetch(
        `${CAFurl}/postpaid-caf/api/unreg/ssa/categories?ssaId=${encodeURIComponent(
          ssaId
        )}`
      );

      const result =
        await response.json();

      if (response.ok) {
        setCategories(
          Array.isArray(result.data)
            ? result.data
            : Array.isArray(result)
            ? result
            : []
        );
      } else {
        setCategories([]);

        console.warn(
          "Unable to fetch categories:",
          result.message
        );
      }
    } catch (error) {
      console.warn(
        "Category API Error:",
        error
      );

      setCategories([]);
    } finally {
      setLoadingCategories(false);
    }
  };

  /* =====================================================
     FETCH MONTHS
  ===================================================== */

  const fetchMonths = async (
    categoryId
  ) => {
    if (!categoryId) {
      setMonths([]);
      return;
    }

    try {
      setLoadingMonths(true);

      const params =
        new URLSearchParams({
          ssaId,
          categoryId,
        });

      const response = await fetch(
        `${CAFurl}/postpaid-caf/api/unreg/ssa/months?${params.toString()}`
      );

      const result =
        await response.json();

      if (response.ok) {
        setMonths(
          Array.isArray(result.data)
            ? result.data
            : Array.isArray(result)
            ? result
            : []
        );
      } else {
        setMonths([]);

        console.warn(
          "Unable to fetch months:",
          result.message
        );
      }
    } catch (error) {
      console.warn(
        "Month API Error:",
        error
      );

      setMonths([]);
    } finally {
      setLoadingMonths(false);
    }
  };

  /* =====================================================
     FETCH FRANCHISES
  ===================================================== */

  const fetchFranchises = async (
    categoryId,
    month
  ) => {
    if (
      !categoryId ||
      !month
    ) {
      setFranchises([]);
      return;
    }

    try {
      setLoadingFranchises(true);

      const params =
        new URLSearchParams({
          ssaId,
          categoryId,
          month,
        });

      const response = await fetch(
        `${CAFurl}/postpaid-caf/api/unreg/ssa/franchises?${params.toString()}`
      );

      const result =
        await response.json();

      if (response.ok) {
        setFranchises(
          Array.isArray(result.data)
            ? result.data
            : Array.isArray(result)
            ? result
            : []
        );
      } else {
        setFranchises([]);

        console.warn(
          "Unable to fetch franchises:",
          result.message
        );
      }
    } catch (error) {
      console.warn(
        "Franchise API Error:",
        error
      );

      setFranchises([]);
    } finally {
      setLoadingFranchises(false);
    }
  };

  /* =====================================================
     FETCH CIRCLES
  ===================================================== */

  const fetchCircles = async () => {
    try {
      setLoadingCircles(true);

      const response = await fetch(
        `${CAFurl}/api/circles`
      );

      const result =
        await response.json();

      if (!response.ok) {
        setCircles([]);

        console.warn(
          "Unable to fetch circles."
        );

        return;
      }

      const circleData =
        Array.isArray(result)
          ? result
          : Array.isArray(result.data)
          ? result.data
          : [];

      setCircles(circleData);
    } catch (error) {
      console.warn(
        "Circle API Error:",
        error
      );

      setCircles([]);
    } finally {
      setLoadingCircles(false);
    }
  };

  /* =====================================================
     CATEGORY CHANGE
  ===================================================== */

  const handleCategoryChange = (
    e
  ) => {
    const categoryId =
      e.target.value;

    setSelectedCategory(
      categoryId
    );

    setSelectedMonth("");
    setSelectedFranchise("");

    setMonths([]);
    setFranchises([]);

    clearTableOnly();

    setErrors((previous) => ({
      ...previous,
      selectedCategory: "",
      selectedMonth: "",
      selectedFranchise: "",
      search: "",
    }));

    if (categoryId) {
      fetchMonths(categoryId);
    }
  };

  /* =====================================================
     MONTH CHANGE
  ===================================================== */

  const handleMonthChange = (
    e
  ) => {
    const month =
      e.target.value;

    setSelectedMonth(month);

    setSelectedFranchise("");

    setFranchises([]);

    clearTableOnly();

    setErrors((previous) => ({
      ...previous,
      selectedMonth: "",
      selectedFranchise: "",
      search: "",
    }));

    if (
      month &&
      selectedCategory
    ) {
      fetchFranchises(
        selectedCategory,
        month
      );
    }
  };

  /* =====================================================
     FRANCHISE CHANGE
  ===================================================== */

  const handleFranchiseChange = (
    e
  ) => {
    const franchiseMsisdn =
      e.target.value;

    setSelectedFranchise(
      franchiseMsisdn
    );

    clearTableOnly();

    setErrors((previous) => ({
      ...previous,
      selectedFranchise: "",
      search: "",
    }));
  };

  /* =====================================================
     CIRCLE CHANGE
  ===================================================== */

  const handleCircleChange = (
    e
  ) => {
    const circleId =
      e.target.value;

    setSelectedCircle(circleId);

    clearTableOnly();

    setErrors((previous) => ({
      ...previous,
      selectedCircle: "",
      search: "",
    }));
  };

  /* =====================================================
     CLEAR TABLE ONLY
  ===================================================== */

  const clearTableOnly = () => {
    setApprovalData([]);

    setRemarks({});

    setInvoiceGenerated("");

    setHasFetched(false);
  };

  /* =====================================================
     CLEAR ALL DATA
  ===================================================== */

  const clearAllData = () => {
    setSelectedCategory("");

    setSelectedMonth("");

    setSelectedFranchise("");

    setSelectedCircle("");

    setMonths([]);

    setFranchises([]);

    setApprovalData([]);

    setRemarks({});

    setInvoiceGenerated("");

    setErrors({});

    setHasFetched(false);
  };

  /* =====================================================
     FETCH PENDING DATA
  ===================================================== */

  const fetchPendingData = async () => {
    const newErrors = {};

    if (!selectedCategory) {
      newErrors.selectedCategory =
        "Category is required";
    }

    if (!selectedMonth) {
      newErrors.selectedMonth =
        "Month is required";
    }

    if (!selectedFranchise) {
      newErrors.selectedFranchise =
        "Franchise is required";
    }

    if (!selectedCircle) {
      newErrors.selectedCircle =
        "Circle is required";
    }

    if (!ssaId) {
      newErrors.search =
        "SSA ID is not available. Please login again.";
    }

    if (
      Object.keys(newErrors).length > 0
    ) {
      setErrors(newErrors);

      setApprovalData([]);

      setHasFetched(false);

      return;
    }

    setErrors({});

    setLoadingTable(true);

    setApprovalData([]);

    try {
      const params =
        new URLSearchParams({
          ssaId: String(ssaId),
          categoryId:
            String(selectedCategory),
          month:
            String(selectedMonth),
          franchiseMsisdn:
            String(selectedFranchise),
          circleId:
            String(selectedCircle),
        });

      const url =
        `${CAFurl}/postpaid-caf/api/unreg/ssa/pending?${params.toString()}`;

      const response = await fetch(
        url,
        {
          method: "GET",
          headers: {
            Accept:
              "application/json",
          },
        }
      );

      const result =
        await response.json();

      if (
        response.ok &&
        result.statusCode === 2000
      ) {
        const data =
          Array.isArray(result.data)
            ? result.data
            : Array.isArray(result)
            ? result
            : [];

        setApprovalData(data);

        setHasFetched(true);

        return;
      }

      setApprovalData([]);

      setShowPopup(true);

      setInvoiceGenerated(
        result.message ||
          "Unable to fetch pending CAF UnRegistered approvals."
      );
    } catch (error) {
      console.error(
        "Pending API Error:",
        error
      );

      setApprovalData([]);

      setShowPopup(true);

      setInvoiceGenerated(
        "Something went wrong while fetching pending data. Please try again."
      );
    } finally {
      setLoadingTable(false);
    }
  };

  /* =====================================================
     GENERATE INVOICE (ONE CARD)
  ===================================================== */

  const generateInvoice = async (
    item
  ) => {
    if (!item.invoiceNumber) {
      showAlert(
        "Invoice number not found.",
        "warning"
      );

      return;
    }

    try {
      setApproving(true);

      const requestBody = {
        invoiceNo:
          item.invoiceNumber,

        status:
          "APPROVED",

        remarks:
          remarks[item.invoiceNumber]?.trim() ||
          "Approved by SSA",

        ssaId:
          String(ssaId),

        categoryId:
          String(
            selectedCategory
          ),

        finalSsaUserHrmsId:
          hrmsId,

        finalSsaUsername:
          username,

        circleId: Number(
          selectedCircle
        ),
      };

      const response =
        await fetch(
          `${CAFurl}/postpaid-caf/api/unreg/ssa/approve`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Accept:
                "application/json",
            },

            body: JSON.stringify(
              requestBody
            ),
          }
        );

      const result =
        await response.json();

      if (response.ok) {
        setAlertPopupType(
          "success"
        );

        setAlertPopupMsg(
          result.message ||
            "Invoice approved successfully."
        );

        setShowAlertPopup(
          true
        );
      } else {
        setAlertPopupType(
          "warning"
        );

        setAlertPopupMsg(
          result.message ||
            "Something went wrong"
        );

        setShowAlertPopup(
          true
        );
      }
    } catch (error) {
      console.error(error);

      setAlertPopupType(
        "error"
      );

      setAlertPopupMsg(
        "Something went wrong"
      );

      setShowAlertPopup(
        true
      );
    } finally {
      setApproving(false);
    }
  };

  /* =====================================================
     SHOW APPROVAL ALERT
  ===================================================== */

  const showAlert = (
    message,
    type = "warning"
  ) => {
    setAlertPopupType(type);

    setAlertPopupMsg(message);

    setShowAlertPopup(true);
  };

  /* =====================================================
     CLOSE APPROVAL ALERT
  ===================================================== */

  const handleAlertClose = () => {
    setShowAlertPopup(false);

    setAlertPopupMsg("");

    clearAllData();
  };

  /* =====================================================
     CLOSE PENDING POPUP
  ===================================================== */

  const handleClosePopup = () => {
    setShowPopup(false);

    setInvoiceGenerated("");
  };

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="container mt-4 mnp-page">

      <div className="head text-black mb-3">
        <h3>
          Invoice Generation for CAF Un-Registered
        </h3>
      </div>

      {/* =================================================
          FILTER CARD
      ================================================= */}

      <div
        className="card p-4 mnp-filter-card"
        style={{
          backgroundColor:
            "#f5f5f5",
          borderRadius: "10px",
        }}
      >

        <form
          onSubmit={(e) => {
            e.preventDefault();

            fetchPendingData();
          }}
        >

          <div className="row">

            <div className="col-md-4 mb-3">

              <label className="form-label fw-bold">
                Select Category
                <span className="text-danger">
                  {" "}*
                </span>
              </label>

              <select
                className="form-select"
                value={
                  selectedCategory
                }
                onChange={
                  handleCategoryChange
                }
                disabled={
                  loadingCategories ||
                  loadingTable ||
                  approving
                }
              >

                <option value="">
                  {loadingCategories
                    ? "Loading Categories..."
                    : "Select Category"}
                </option>

                {categories.map(
                  (item) => (
                    <option
                      key={
                        item.categoryId
                      }
                      value={
                        item.categoryId
                      }
                    >
                      {
                        item.categoryShortName ||
                        item.categoryName
                      }
                    </option>
                  )
                )}

              </select>

              {errors.selectedCategory && (
                <div className="mnp-error">
                  {
                    errors.selectedCategory
                  }
                </div>
              )}

            </div>

            <div className="col-md-4 mb-3">

              <label className="form-label fw-bold">
                Select Month
                <span className="text-danger">
                  {" "}*
                </span>
              </label>

              <select
                className="form-select"
                value={
                  selectedMonth
                }
                onChange={
                  handleMonthChange
                }
                disabled={
                  !selectedCategory ||
                  loadingMonths ||
                  loadingTable ||
                  approving
                }
              >

                <option value="">
                  {loadingMonths
                    ? "Loading Months..."
                    : "Select Month"}
                </option>

                {months.map(
                  (
                    month,
                    index
                  ) => (
                    <option
                      key={`${month}-${index}`}
                      value={month}
                    >
                      {month}
                    </option>
                  )
                )}

              </select>

              {errors.selectedMonth && (
                <div className="mnp-error">
                  {
                    errors.selectedMonth
                  }
                </div>
              )}

            </div>

            <div className="col-md-4 mb-3">

              <label className="form-label fw-bold">
                Select Franchise
                <span className="text-danger">
                  {" "}*
                </span>
              </label>

              <select
                className="form-select"
                value={
                  selectedFranchise
                }
                onChange={
                  handleFranchiseChange
                }
                disabled={
                  !selectedMonth ||
                  loadingFranchises ||
                  loadingTable ||
                  approving
                }
              >

                <option value="">
                  {loadingFranchises
                    ? "Loading Franchises..."
                    : "Select Franchise"}
                </option>

                {franchises.map(
                  (
                    item,
                    index
                  ) => (
                    <option
                      key={`${item.franchiseMsisdn || item.msisdn}-${index}`}
                      value={
                        item.franchiseMsisdn || item.msisdn
                      }
                    >
                      {
                        item.franchiseName || item.name
                      }{" "}
                      -{" "}
                      {
                        item.franchiseMsisdn || item.msisdn
                      }
                    </option>
                  )
                )}

              </select>

              {errors.selectedFranchise && (
                <div className="mnp-error">
                  {
                    errors.selectedFranchise
                  }
                </div>
              )}

            </div>

            <div className="col-md-4 mb-3">

              <label className="form-label fw-bold">
                Select Circle
                <span className="text-danger">
                  {" "}*
                </span>
              </label>

              <select
                className="form-select"
                value={
                  selectedCircle
                }
                onChange={
                  handleCircleChange
                }
                disabled={
                  loadingCircles ||
                  loadingTable ||
                  approving
                }
              >

                <option value="">
                  {loadingCircles
                    ? "Loading Circles..."
                    : "Select Circle"}
                </option>

                {circles.map(
                  (
                    item,
                    index
                  ) => (
                    <option
                      key={
                        item.circleId || index
                      }
                      value={
                        item.circleId
                      }
                    >
                      {
                        item.stateName ||
                        item.circleName ||
                        item.name ||
                        item.circleCode ||
                        item.circleId
                      }
                    </option>
                  )
                )}

              </select>

              {errors.selectedCircle && (
                <div className="mnp-error">
                  {
                    errors.selectedCircle
                  }
                </div>
              )}

            </div>

          </div>

          <div className="mt-2">

            <button
              type="submit"
              className="mnp-generate-btn btn text-white"
              disabled={
                loadingTable ||
                approving
              }
            >

              {loadingTable ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  />

                  Generating...
                </>
              ) : (
                "Generate"
              )}

            </button>

          </div>

          {errors.search && (
            <div className="mnp-search-error">
              {errors.search}
            </div>
          )}

        </form>

      </div>

      {/* =================================================
          LOADING
      ================================================= */}

      {loadingTable && (
        <div className="mnp-table-loader">

          <div
            className="spinner-border text-primary"
            role="status"
          />

          <div className="mt-2 text-muted">
            Loading pending CAF data...
          </div>

        </div>
      )}

      {/* =================================================
          INVOICE CARDS
      ================================================= */}

      {!loadingTable &&
        approvalData.length > 0 && (
          <div className="invoice-list mt-4">

            {approvalData.map(
              (
                item,
                index
              ) => (
                <div
                  className="card shadow-sm mb-4 mx-2"
                  key={
                    item.invoiceNumber ||
                    item.invoiceRefNo ||
                    index
                  }
                >

                  <div className="card-header bg-light d-flex justify-content-between align-items-center border-bottom">
                    <div>
                      <h5
                        className="text-dark mb-0 fw-normal"
                        style={{ fontSize: '1.05rem' }}
                      >
                        Commission Month :{" "}
                        <span className="fw-semibold">
                          {item.commissionMonth || item.elgMonth}
                        </span>
                      </h5>
                      <div
                        className="text-muted mt-1"
                        style={{ fontSize: '0.8rem' }}
                      >
                        Invoice No:{" "}
                        <strong className="text-dark">
                          {item.invoiceNumber}
                        </strong>
                      </div>
                    </div>
                    <span className="badge bg-info-subtle text-info border border-info-subtle px-2 py-1 rounded-pill">
                      {item.ssaUnregisteredStatus || item.status}
                    </span>
                  </div>

                  <div className="card-body p-4 bg-white">

                    <div
                      className="row g-4 mb-4 pb-3 border-bottom text-start"
                      style={{ fontSize: '0.85rem', lineHeight: '1.5' }}
                    >
                      <div className="col-md-6 border-end">
                        <p className="mb-1"><strong className="text-uppercase">From:</strong></p>
                        <p className="mb-1"><strong>FRANCHISEE/DEALER:</strong> {item.franchiseName || item.dealerName}</p>
                        <p className="mb-1 text-muted">{item.franchiseAddress || item.dealerAddress}</p>
                        <p className="mb-1"><strong>MSISDN:</strong> {item.franchiseMsisdn || item.franchiseUserMsisdn}</p>
                        <p className="mb-1"><strong>GSTIN No :</strong> {val(item.franchiseGstin || item.dealerGstin)} {item.franchisePan && `| PAN: ${item.franchisePan}`}</p>
                        <p className="mb-0"><strong>HSN Code :</strong> {val(item.hsnCode)}</p>
                      </div>
                      <div className="col-md-6 ps-md-4">
                        <p className="mb-1"><strong className="text-uppercase">To:</strong></p>
                        <p className="mb-1"><strong>{val(item.bsnlName)}</strong></p>
                        <p className="mb-1 text-muted">{val(item.bsnlAddress)}</p>
                        <p className="mb-0"><strong>GSTIN No :</strong> {val(item.bsnlGstin)}</p>
                      </div>
                    </div>

                    <div
                      className="table-responsive text-start"
                      style={{ fontSize: '0.85rem' }}
                    >
                      <table className="table table-sm align-middle text-center mb-0 invoice-table">
                        <thead>
                          <tr
                            className="text-muted border-bottom"
                            style={{ fontSize: '0.75rem', fontWeight: '600' }}
                          >
                            <th className="pb-2">SR NO.</th>
                            <th className="pb-2">SERVICE TYPE</th>
                            <th className="pb-2">ELIGIBLE MONTH</th>
                            <th className="pb-2">INCENTIVE TAXABLE AMOUNT (Rs.)</th>
                            <th className="pb-2">TDS AMOUNT (Rs.)</th>
                            <th className="pb-2">INVOICE AMOUNT (Rs.)</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr
                            className="border-bottom-0 fw-semibold text-dark"
                            style={{ fontSize: '0.9rem' }}
                          >
                            <td className="py-3 text-muted fw-normal">1</td>
                            <td className="py-3 fw-bold">{val(item.commissionType)}</td>
                            <td className="py-3 text-muted fw-normal">{val(item.commissionMonth || item.elgMonth)}</td>
                            <td className="py-3">{rs(item.taxableAmount || item.grossAmount)}</td>
                            <td className="py-3">{rs(item.tdsAmount)}</td>
                            <td className="py-3">{rs(item.invoiceAmount)}</td>
                          </tr>

                          <tr className="border-top">
                            <td colSpan="4" className="text-start ps-3 py-3 align-top">
                              <div className="mb-1 text-muted">
                                Recovery Remarks: <span className="text-dark fw-bold">{val(item.recoveryRemarks)}</span>
                              </div>
                              <div className="mb-1 text-muted">
                                Recovery Amount(Rs.): <span className="text-dark fw-bold">{rs(item.recoveryAmount)}</span>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div
                      className="text-end pe-4 py-2 border-top border-bottom text-uppercase fw-bold text-dark"
                      style={{ fontSize: '0.82rem', letterSpacing: '0.5px' }}
                    >
                      Advance Incentive Paid: <span className="me-4">{rs(item.advanceIncentivePaid)}</span> Due Amount: {rs(item.dueAmount)}
                    </div>

                    <div
                      className="d-flex justify-content-between align-items-center bg-light border p-2 px-3 my-3 rounded-2"
                      style={{ fontSize: '0.9rem' }}
                    >
                      <div className="fw-bold text-dark">
                        Net Invoice amount : <span className="text-muted fw-normal">(Invoice amount - recovery amount)</span>
                      </div>
                      <div className="fw-bold" style={{ color: '#d97706', fontSize: '1.05rem' }}>
                        Rs. {rsGroupNum(item.netInvoiceAmount)}
                      </div>
                    </div>

                    <div className="mt-3">
                      <label className="form-label fw-bold mb-1">Remarks</label>
                      <textarea
                        className="form-control form-control-sm"
                        placeholder="Enter approval remarks..."
                        rows="2"
                        value={remarks[item.invoiceNumber] || ""}
                        onChange={(e) =>
                          setRemarks({
                            ...remarks,
                            [item.invoiceNumber]: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="text-end pt-2">
                      <button
                        className="btn btn-primary px-4 py-2 border-0 fw-semibold"
                        style={{ fontSize: '0.85rem', borderRadius: '6px', backgroundColor: '#1e5474' }}
                        onClick={() => generateInvoice(item)}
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
                          "Generate Invoice"
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              )
            )}

          </div>
        )}

      {/* =================================================
          NO RECORDS
      ================================================= */}

      {!loadingTable &&
        hasFetched &&
        approvalData.length === 0 && (
          <div className="alert alert-warning mx-2 mt-3">
            No Pending Approvals Found
          </div>
        )}

      {/* =================================================
          PENDING FETCH FAILURE POPUP
      ================================================= */}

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

      {/* =================================================
          APPROVAL RESULT POPUP
      ================================================= */}

      <MessagePopup
        show={
          showAlertPopup
        }
        message={
          alertPopupMsg
        }
        type={
          alertPopupType
        }
        onClose={
          handleAlertClose
        }
      />

    </div>
  );
}

export default CafUnregister;