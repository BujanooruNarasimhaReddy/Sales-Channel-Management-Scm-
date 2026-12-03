
import React, { useEffect, useState } from "react";
import MessagePopup from "../common/MessagePopup";
import { getMNPUrl } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import "./MNP.css";

function MnpUnregister() {
  /* =====================================================
     LOCAL STORAGE
  ===================================================== */

  const ssaId =
    localStorage.getItem("ssaId")?.replace(/"/g, "") || "";

  const hrmsId =
    localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";

  const username =
    localStorage.getItem("username")?.replace(/"/g, "") || "";

  const circleId = (
    localStorage.getItem("circleId") || ""
  ).replace(/"/g, "");

  /* =====================================================
     BASE URL
  ===================================================== */

  const [MNPurl, setMNPurl] = useState("");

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

  const [selectedCategory, setSelectedCategory] =
    useState("");

  const [selectedMonth, setSelectedMonth] =
    useState("");

  const [selectedFranchise, setSelectedFranchise] =
    useState("");

  const [selectedCircle, setSelectedCircle] =
    useState("");

  /* =====================================================
     INVOICE DATA
  ===================================================== */

  const [approvalData, setApprovalData] =
    useState([]);

  /* =====================================================
     PER-INVOICE REMARKS
  ===================================================== */

  const [remarks, setRemarks] = useState({});

  /* =====================================================
     D+1 DATA
  ===================================================== */

  const [d1Data, setD1Data] = useState([]);

  const [d1Loading, setD1Loading] =
    useState(false);

  /* =====================================================
     MONTHLY DATA
  ===================================================== */

  const [monthlyData, setMonthlyData] =
    useState([]);

  const [monthlyLoading, setMonthlyLoading] =
    useState(false);

  /*
   * ""       = no detail table
   * "d1"     = D+1 table
   * "monthly"= Monthly table
   */
  const [activeRecordType, setActiveRecordType] =
    useState("");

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

  /* =====================================================
     FETCH STATE
  ===================================================== */

  const [hasFetched, setHasFetched] =
    useState(false);

  /* =====================================================
     FAILURE POPUP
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
     GET MNP BASE URL
  ===================================================== */

  useEffect(() => {
    const fetchUrl = async () => {
      try {
        const url = await getMNPUrl();

        setMNPurl(url);
      } catch (error) {
        console.error(
          "Error fetching MNP base URL:",
          error
        );
      }
    };

    fetchUrl();
  }, []);

  /* =====================================================
     INITIAL API CALLS
  ===================================================== */

  useEffect(() => {
    if (!MNPurl) {
      return;
    }

    fetchCategories();
    fetchCircles();
  }, [MNPurl]);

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
        `${MNPurl}/approval/unreg/ssa/categories?ssaId=${encodeURIComponent(
          ssaId
        )}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      console.log(
        "Category API Response:",
        result
      );

      if (
        response.ok &&
        result.status === "SUCCESS"
      ) {
        setCategories(
          Array.isArray(result.data)
            ? result.data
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
          ssaId: String(ssaId),
          categoryId: String(categoryId),
        });

      const response = await fetch(
        `${MNPurl}/approval/unreg/ssa/months?${params.toString()}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      console.log(
        "Month API Response:",
        result
      );

      if (
        response.ok &&
        result.status === "SUCCESS"
      ) {
        setMonths(
          Array.isArray(result.data)
            ? result.data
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
          ssaId: String(ssaId),
          categoryId: String(categoryId),
          month: String(month),
        });

      const response = await fetch(
        `${MNPurl}/approval/unreg/ssa/franchises?${params.toString()}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      console.log(
        "Franchise API Response:",
        result
      );

      if (
        response.ok &&
        result.status === "SUCCESS"
      ) {
        setFranchises(
          Array.isArray(result.data)
            ? result.data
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
    if (!circleId) {
      console.warn(
        "Circle ID not found in localStorage."
      );

      setCircles([]);
      setSelectedCircle("");

      return;
    }

    try {
      setLoadingCircles(true);

      const url =
        `${MNPurl}/api/circles?circleId=${encodeURIComponent(
          circleId
        )}`;

      console.log(
        "Circle API URL:",
        url
      );

      const response = await fetch(
        url,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result =
        await response.json();

      console.log(
        "Circle API Response:",
        result
      );

      if (
        response.ok &&
        result.statusCode === 2000 &&
        result.status === "SUCCESS" &&
        Array.isArray(result.data)
      ) {
        setCircles(result.data);

        /*
         * IMPORTANT:
         * Do not automatically select circle.
         */
        setSelectedCircle("");
      } else {
        setCircles([]);
        setSelectedCircle("");

        console.warn(
          "Unable to fetch circles:",
          result.message
        );
      }
    } catch (error) {
      console.warn(
        "Circle API Error:",
        error
      );

      setCircles([]);
      setSelectedCircle("");
    } finally {
      setLoadingCircles(false);
    }
  };

  /* =====================================================
     CLEAR DETAIL TABLES
  ===================================================== */

  const clearRecordTables = () => {
    setD1Data([]);
    setMonthlyData([]);
    setActiveRecordType("");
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
      selectedCircle: "",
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
      selectedCircle: "",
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

    /*
     * Whenever franchise changes,
     * clear invoice/detail tables.
     */
    clearTableOnly();

    setErrors((previous) => ({
      ...previous,
      selectedFranchise: "",
      selectedCircle: "",
      search: "",
    }));
  };

  /* =====================================================
     CIRCLE CHANGE
  ===================================================== */

  const handleCircleChange = (
    e
  ) => {
    const value =
      e.target.value;

    setSelectedCircle(value);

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

    clearRecordTables();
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

    clearRecordTables();
  };

  /* =====================================================
     FETCH PENDING INVOICE DATA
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

    clearRecordTables();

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
        `${MNPurl}/approval/unreg/ssa/pending?${params.toString()}`;

      console.log(
        "Pending Invoice API:",
        url
      );

      const response =
        await fetch(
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

      console.log(
        "Pending Invoice Response:",
        result
      );

      if (
        response.ok &&
        result.status ===
          "SUCCESS" &&
        result.statusCode ===
          2000
      ) {
        const data =
          Array.isArray(
            result.data
          )
            ? result.data
            : [];

        setApprovalData(data);

        setHasFetched(true);

        return;
      }

      setApprovalData([]);

      setHasFetched(true);

      setShowPopup(true);

      setInvoiceGenerated(
        result.message ||
          "Unable to fetch pending MNP UnRegistered approvals."
      );
    } catch (error) {
      console.error(
        "Pending API Error:",
        error
      );

      setApprovalData([]);

      setHasFetched(true);

      setShowPopup(true);

      setInvoiceGenerated(
        "Something went wrong while fetching pending data. Please try again."
      );
    } finally {
      setLoadingTable(false);
    }
  };

  /* =====================================================
     FETCH D+1 RECORDS
     
     API:
     /approval/franchise/d1-records
     ?franchiseMsisdn=XXXX
  ===================================================== */

  const fetchD1Records = async () => {
    if (!MNPurl) {
      showAlert(
        "MNP URL is not available.",
        "warning"
      );

      return;
    }

    if (!selectedFranchise) {
      showAlert(
        "Franchise MSISDN is not available.",
        "warning"
      );

      return;
    }

    try {
      /*
       * Show D+1 table.
       */
      setActiveRecordType("d1");

      /*
       * Hide Monthly table.
       */
      setMonthlyData([]);

      setD1Loading(true);

      const params =
        new URLSearchParams({
          franchiseMsisdn:
            String(
              selectedFranchise
            ),
        });

      const url =
        `${MNPurl}/approval/franchise/d1-records?${params.toString()}`;

      console.log(
        "D+1 API:",
        url
      );

      const response =
        await fetch(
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

      console.log(
        "D+1 Response:",
        result
      );

      if (
        response.ok &&
        result?.status ===
          "SUCCESS" &&
        Array.isArray(
          result?.data
        )
      ) {
        setD1Data(
          result.data
        );
      } else {
        setD1Data([]);

        showAlert(
          result?.message ||
            "No D+1 records found.",
          "warning"
        );
      }
    } catch (error) {
      console.error(
        "D+1 API Error:",
        error
      );

      setD1Data([]);

      showAlert(
        "Something went wrong while fetching D+1 records.",
        "error"
      );
    } finally {
      setD1Loading(false);
    }
  };

  /* =====================================================
     FETCH MONTHLY RECORDS
     
     API:
     /approval/franchise/incentive-records
     ?franchiseMsisdn=XXXX
  ===================================================== */

  const fetchMonthlyRecords = async () => {
    if (!MNPurl) {
      showAlert(
        "MNP URL is not available.",
        "warning"
      );

      return;
    }

    if (!selectedFranchise) {
      showAlert(
        "Franchise MSISDN is not available.",
        "warning"
      );

      return;
    }

    try {
      /*
       * Show Monthly table.
       */
      setActiveRecordType(
        "monthly"
      );

      /*
       * Hide D+1 table.
       */
      setD1Data([]);

      setMonthlyLoading(true);

      const params =
        new URLSearchParams({
          franchiseMsisdn:
            String(
              selectedFranchise
            ),
        });

      const url =
        `${MNPurl}/approval/franchise/incentive-records?${params.toString()}`;

      console.log(
        "Monthly Incentive API:",
        url
      );

      const response =
        await fetch(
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

      console.log(
        "Monthly Incentive Response:",
        result
      );

      if (
        response.ok &&
        result?.status ===
          "SUCCESS" &&
        Array.isArray(
          result?.data
        )
      ) {
        setMonthlyData(
          result.data
        );
      } else {
        setMonthlyData([]);

        showAlert(
          result?.message ||
            "No Monthly incentive records found.",
          "warning"
        );
      }
    } catch (error) {
      console.error(
        "Monthly API Error:",
        error
      );

      setMonthlyData([]);

      showAlert(
        "Something went wrong while fetching Monthly records.",
        "error"
      );
    } finally {
      setMonthlyLoading(false);
    }
  };

  /* =====================================================
     GENERATE / APPROVE INVOICE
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
          remarks[
            item.invoiceNumber
          ]?.trim() ||
          "Approved by SSA team",

        ssaId:
          String(ssaId),

        categoryId:
          String(
            selectedCategory
          ),

        circleId:
          String(
            selectedCircle
          ),

        finalSsaUserHrmsId:
          hrmsId,

        finalSsaUsername:
          username,
      };

      console.log(
        "Approve Request:",
        requestBody
      );

      const response =
        await fetch(
          `${MNPurl}/approval/unreg/ssa/approve`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Accept:
                "application/json",
            },

            body:
              JSON.stringify(
                requestBody
              ),
          }
        );

      const result =
        await response.json();

      console.log(
        "Approve Response:",
        result
      );

      if (
        response.ok &&
        result.status ===
          "SUCCESS" &&
        result.statusCode ===
          2000
      ) {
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
            "Something went wrong."
        );

        setShowAlertPopup(
          true
        );
      }
    } catch (error) {
      console.error(
        "Approval API Error:",
        error
      );

      setAlertPopupType(
        "error"
      );

      setAlertPopupMsg(
        "Something went wrong while approving invoice."
      );

      setShowAlertPopup(
        true
      );
    } finally {
      setApproving(false);
    }
  };

  /* =====================================================
     SHOW ALERT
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
     CLOSE ALERT
  ===================================================== */

  const handleAlertClose = () => {
    setShowAlertPopup(false);

    setAlertPopupMsg("");

  
  };

  /* =====================================================
     CLOSE FAILURE POPUP
  ===================================================== */

  const handleClosePopup = () => {
    setShowPopup(false);

    setInvoiceGenerated("");
  };

  /* =====================================================
     FORMAT NUMBER
  ===================================================== */

  const formatNumber = (
    value,
    decimals = 2
  ) => {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "-";
    }

    const number =
      Number(value);

    if (
      Number.isNaN(number)
    ) {
      return value;
    }

    return number.toFixed(
      decimals
    );
  };

  /* =====================================================
     FORMAT AMOUNT
  ===================================================== */

  const formatAmount = (
    value
  ) => {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "₹0.00";
    }

    const number =
      Number(value);

    if (
      Number.isNaN(number)
    ) {
      return "₹0.00";
    }

    return `₹${number.toFixed(
      2
    )}`;
  };

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="container mt-4 mnp-page">

      {/* =================================================
          PAGE TITLE
      ================================================= */}

      <div className="head text-black mb-3">
        <h3>
          MNP UnRegistered Approval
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

            {/* =========================================
                CATEGORY
            ========================================== */}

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
                        item.categoryShortName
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

            {/* =========================================
                MONTH
            ========================================== */}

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

            {/* =========================================
                FRANCHISE
            ========================================== */}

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
                      key={`${item.franchiseMsisdn}-${index}`}
                      value={
                        item.franchiseMsisdn
                      }
                    >
                      {
                        item.franchiseName
                      }{" "}
                      -{" "}
                      {
                        item.franchiseMsisdn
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

            {/* =========================================
                CIRCLE
            ========================================== */}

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
                  !selectedFranchise ||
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
                  (item) => (
                    <option
                      key={
                        item.circleId
                      }
                      value={
                        item.circleId
                      }
                    >
                      {
                        item.stateName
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

          {/* =========================================
              GENERATE BUTTON
          ========================================== */}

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
          INVOICE LOADING
      ================================================= */}

      {loadingTable && (
        <div className="mnp-table-loader">

          <div
            className="spinner-border text-primary"
            role="status"
          />

          <div className="mt-2 text-muted">
            Loading pending MNP data...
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

                  {/* =======================================
                      CARD HEADER
                  ======================================== */}

                  <div className="card-header bg-light d-flex justify-content-between align-items-center border-bottom">

                    <div>

                      <h5
                        className="text-dark mb-0 fw-normal"
                        style={{
                          fontSize:
                            "1.05rem",
                        }}
                      >
                        Commission Month :{" "}
                        <span className="fw-semibold">
                          {
                            item.commissionMonth ||
                            item.elgMonth
                          }
                        </span>
                      </h5>

                      <div
                        className="text-muted mt-1"
                        style={{
                          fontSize:
                            "0.8rem",
                        }}
                      >
                        Invoice No:{" "}
                        <strong className="text-dark">
                          {
                            item.invoiceNumber
                          }
                        </strong>
                      </div>

                    </div>

                    <span className="badge bg-info-subtle text-info border border-info-subtle px-2 py-1 rounded-pill">
                      {
                        item.ssaUnregisteredStatus ||
                        item.status
                      }
                    </span>

                  </div>

                  {/* =======================================
                      CARD BODY
                  ======================================== */}

                  <div className="card-body p-4 bg-white">

                    {/* ===================================
                        FROM / TO
                    ==================================== */}

                    <div
                      className="row g-4 mb-4 pb-3 border-bottom text-start"
                      style={{
                        fontSize:
                          "0.85rem",
                        lineHeight:
                          "1.5",
                      }}
                    >

                      <div className="col-md-6 border-end">

                        <p className="mb-1">
                          <strong className="text-uppercase">
                            From:
                          </strong>
                        </p>

                        <p className="mb-1">
                          <strong>
                            FRANCHISEE/DEALER:
                          </strong>{" "}
                          {
                            item.dealerName
                          }
                        </p>

                        <p className="mb-1 text-muted">
                          {
                            item.dealerAddress
                          }
                        </p>

                        <p className="mb-1">
                          <strong>
                            MSISDN:
                          </strong>{" "}
                          {
                            item.franchiseUserMsisdn
                          }
                        </p>

                        <p className="mb-1">
                          <strong>
                            GSTIN No :
                          </strong>{" "}
                          {
                            item.dealerGstin
                          }{" "}
                          {item.dealerPan &&
                            `| PAN: ${item.dealerPan}`}
                        </p>

                        <p className="mb-0">
                          <strong>
                            HSN Code :
                          </strong>{" "}
                          {
                            item.hsnCode
                          }
                        </p>

                      </div>

                      <div className="col-md-6 ps-md-4">

                        <p className="mb-1">
                          <strong className="text-uppercase">
                            To:
                          </strong>
                        </p>

                        <p className="mb-1">
                          <strong>
                            {
                              item.bsnlName
                            }
                          </strong>
                        </p>

                        <p className="mb-1 text-muted">
                          {
                            item.bsnlAddress
                          }
                        </p>

                        <p className="mb-0">
                          <strong>
                            GSTIN No :
                          </strong>{" "}
                          {
                            item.bsnlGstin
                          }
                        </p>

                      </div>

                    </div>

                    {/* ===================================
                        INVOICE TABLE
                    ==================================== */}

                    <div
                      className="table-responsive text-start"
                      style={{
                        fontSize:
                          "0.85rem",
                      }}
                    >

                      <table className="table table-sm align-middle text-center mb-0 invoice-table">

                        <thead>

                          <tr
                            className="text-muted border-bottom"
                            style={{
                              fontSize:
                                "0.75rem",
                              fontWeight:
                                "600",
                            }}
                          >

                            <th className="pb-2">
                              SR NO.
                            </th>

                            <th className="pb-2">
                              SERVICE TYPE
                            </th>

                            <th className="pb-2">
                              ELIGIBLE MONTH
                            </th>

                            <th className="pb-2">
                              INCENTIVE TAXABLE AMOUNT (Rs.)
                            </th>

                            <th className="pb-2">
                              TDS AMOUNT (Rs.)
                            </th>

                            <th className="pb-2">
                              INVOICE AMOUNT (Rs.)
                            </th>

                          </tr>

                        </thead>

                        <tbody>

                          <tr
                            className="border-bottom-0 fw-semibold text-dark"
                            style={{
                              fontSize:
                                "0.9rem",
                            }}
                          >

                            <td className="py-3 text-muted fw-normal">
                              1
                            </td>

                            <td className="py-3 fw-bold">
                              {
                                item.commissionType
                              }
                            </td>

                            <td className="py-3 text-muted fw-normal">
                              {
                                item.elgMonth
                              }
                            </td>

                            <td className="py-3">
                              {
                                formatAmount(
                                  item.grossAmount
                                )
                              }
                            </td>

                            <td className="py-3">
                              {
                                formatAmount(
                                  item.tdsAmount
                                )
                              }
                            </td>

                            <td className="py-3">
                              {
                                formatAmount(
                                  item.invoiceAmount
                                )
                              }
                            </td>

                          </tr>

                          <tr className="border-top">

                            <td
                              colSpan="6"
                              className="text-start ps-3 py-3 align-top"
                            >

                              <div className="mb-1 text-muted">
                                Recovery Remarks:{" "}
                                <span className="text-dark fw-bold">
                                  {
                                    item.recoveryRemarks ||
                                    "NA"
                                  }
                                </span>
                              </div>

                              <div className="mb-1 text-muted">
                                Recovery Amount(Rs.):{" "}
                                <span className="text-dark fw-bold">
                                  {
                                    formatAmount(
                                      item.recoveryAmount
                                    )
                                  }
                                </span>
                              </div>

                            </td>

                          </tr>

                        </tbody>

                      </table>

                    </div>

                    {/* ===================================
                        ADVANCE / DUE
                    ==================================== */}

                    <div
                      className="text-end pe-4 py-2 border-top border-bottom text-uppercase fw-bold text-dark"
                      style={{
                        fontSize:
                          "0.82rem",
                        letterSpacing:
                          "0.5px",
                      }}
                    >

                      Advance Incentive Paid:{" "}

                      <span className="me-4">
                        {
                          formatAmount(
                            item.advanceIncentivePaid
                          )
                        }
                      </span>

                      Due Amount:{" "}

                      {
                        formatAmount(
                          item.dueAmount
                        )
                      }

                    </div>

                    {/* ===================================
                        NET AMOUNT
                    ==================================== */}

                    <div
                      className="d-flex justify-content-between align-items-center bg-light border p-2 px-3 my-3 rounded-2"
                      style={{
                        fontSize:
                          "0.9rem",
                      }}
                    >

                      <div className="fw-bold text-dark">

                        Net Invoice amount :{" "}

                        <span className="text-muted fw-normal">
                          (Invoice amount -
                          recovery amount)
                        </span>

                      </div>

                      <div
                        className="fw-bold"
                        style={{
                          color:
                            "#d97706",
                          fontSize:
                            "1.05rem",
                        }}
                      >

                        Rs.{" "}

                        {
                          formatAmount(
                            item.netInvoiceAmount
                          ).replace(
                            "₹",
                            ""
                          )
                        }

                      </div>

                    </div>

                    {/* ===================================
                        REMARKS
                    ==================================== */}

                    <div className="mt-3">

                      <label className="form-label fw-bold mb-1">
                        Remarks
                      </label>

                      <textarea
                        className="form-control form-control-sm"
                        placeholder="Enter approval remarks..."
                        rows="2"
                        value={
                          remarks[
                            item.invoiceNumber
                          ] || ""
                        }
                        onChange={(e) =>
                          setRemarks({
                            ...remarks,
                            [item.invoiceNumber]:
                              e.target.value,
                          })
                        }
                      />

                    </div>

                    {/* ===================================
                        ACTION ROW
                        
                        LEFT:
                        D+1 + Monthly
                        
                        RIGHT:
                        Generate Invoice
                    ==================================== */}

                    <div
                      className="d-flex justify-content-between align-items-center pt-3 mt-3 border-top"
                    >

                      {/* LEFT BUTTONS */}

                      <div className="d-flex align-items-center gap-2">

                        {/* D+1 */}

                        <button
                          type="button"
                          className="btn border-0 text-white fw-semibold px-4 py-2"
                          style={{
                            backgroundColor:
                              "#fc692a",
                            borderRadius:
                              "6px",
                            fontSize:
                              "0.85rem",
                          }}
                          onClick={
                            fetchD1Records
                          }
                          disabled={
                            d1Loading ||
                            monthlyLoading ||
                            approving ||
                            showPopup ||
                            showAlertPopup
                          }
                        >

                          {d1Loading ? (
                            <>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                              />

                              Loading...
                            </>
                          ) : (
                            "D+1"
                          )}

                        </button>

                        {/* MONTHLY */}

                        <button
                          type="button"
                          className="btn border-0 text-white fw-semibold px-4 py-2"
                          style={{
                            backgroundColor:
                              "#fc692a",
                            borderRadius:
                              "6px",
                            fontSize:
                              "0.85rem",
                          }}
                          onClick={
                            fetchMonthlyRecords
                          }
                          disabled={
                            d1Loading ||
                            monthlyLoading ||
                            approving ||
                            showPopup ||
                            showAlertPopup
                          }
                        >

                          {monthlyLoading ? (
                            <>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                                aria-hidden="true"
                              />

                              Loading...
                            </>
                          ) : (
                            "Monthly"
                          )}

                        </button>

                      </div>

                      {/* RIGHT BUTTON */}

                      <button
                        type="button"
                        className="btn text-white px-4 py-2 border-0 fw-semibold"
                        style={{
                          fontSize:
                            "0.85rem",
                          borderRadius:
                            "6px",
                          backgroundColor:
                            "#1e5474",
                        }}
                        onClick={() =>
                          generateInvoice(
                            item
                          )
                        }
                        disabled={
                          approving ||
                          showPopup ||
                          showAlertPopup
                        }
                      >

                        {approving ? (
                          <>
                            <span
                              className="spinner-border spinner-border-sm me-2"
                              role="status"
                              aria-hidden="true"
                            />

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
          D+1 TABLE
          
          SHOWN BELOW INVOICE TABLE
      ================================================= */}

      {!loadingTable &&
        approvalData.length > 0 &&
        activeRecordType === "d1" && (

          <div
            className="card shadow-sm mb-4 mx-2"
            style={{
              border:
                "1px solid #e5e5e5",
              borderRadius:
                "8px",
            }}
          >

            {/* HEADER */}

            <div
              className="card-header text-white fw-bold"
              style={{
                backgroundColor:
                  "#fc692a",
                fontSize:
                  "0.95rem",
                padding:
                  "12px 16px",
              }}
            >
              D+1 Records
            </div>

            <div className="card-body p-0">

              {d1Loading ? (

                <div className="text-center py-5">

                  <div className="spinner-border text-warning"></div>

                  <div className="mt-2 text-muted">
                    Loading D+1 Records...
                  </div>

                </div>

              ) : d1Data.length > 0 ? (

                <div className="table-responsive sai-table">

                  <table
                    className="table table-bordered table-hover table-sm align-middle text-center mb-2"
                    style={{
                      fontSize:
                        "0.78rem",
                      minWidth:
                        "1800px",
                    }}
                  >

                    <thead
                      style={{
                        position:
                          "sticky",
                        top: 0,
                        zIndex: 2,
                        backgroundColor:
                          "#dcdcdc",
                      }}
                    >

                      <tr>

                        <th>SR NO.</th>

                        <th>DEST MSISDN</th>

                        <th>DEALER SSA NAME</th>

                        <th>DEALER MSISDN</th>

                        <th>DEALER TYPE NAME</th>

                        <th>DEALER NAME</th>

                        <th>DEALER ID</th>

                        <th>DEALER CATEGORY</th>

                        <th>ACTIVATION TYPE</th>

                        <th>DENOMINATION</th>

                        <th>SLAB RANGE</th>

                        <th>TRANSACTION ID</th>

                        <th>COMMISSION AMOUNT</th>

                        <th>TDS %</th>

                        <th>TDS AMOUNT</th>

                        <th>RETENTION %</th>

                        <th>RETENTION AMOUNT</th>

                        <th>NET COMMISSION</th>

                        <th>UNREGISTERED MULTIPLIER</th>

                        <th>WALLET CREDIT</th>

                        <th>GST STATUS</th>

                        <th>INITIATOR TYPE</th>

                        <th>INITIATOR CATEGORY</th>

                        <th>STATUS</th>

                      </tr>

                    </thead>

                    <tbody>

                      {d1Data.map(
                        (
                          record,
                          index
                        ) => (

                          <tr
                            key={
                              record.id ||
                              record.transactionId ||
                              index
                            }
                          >

                            <td>
                              {index + 1}
                            </td>

                            <td className="fw-semibold">
                              {
                                record.destMsisdn ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.dealerSsaName ||
                                "-"
                              }
                            </td>

                            <td className="fw-semibold">
                              {
                                record.dealerMsisdn ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.dealerTypeName ||
                                "-"
                              }
                            </td>

                            <td
                              style={{
                                minWidth:
                                  "220px",
                                textAlign:
                                  "left",
                              }}
                            >
                              {
                                record.dealerName ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.dealerId ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.dealerCategoryName ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.activationType ||
                                "-"
                              }
                            </td>

                            <td>
                              ₹
                              {
                                formatNumber(
                                  record.denomination
                                )
                              }
                            </td>

                            <td>
                              {
                                record.slabRange ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.transactionId ||
                                "-"
                              }
                            </td>

                            <td>
                              ₹
                              {
                                formatNumber(
                                  record.commissionAmount
                                )
                              }
                            </td>

                            <td>
                              {
                                formatNumber(
                                  record.tdsPercentage
                                )
                              }
                              %
                            </td>

                            <td>
                              ₹
                              {
                                formatNumber(
                                  record.tdsAmount
                                )
                              }
                            </td>

                            <td>
                              {
                                formatNumber(
                                  record.retentionPercentage
                                )
                              }
                              %
                            </td>

                            <td>
                              ₹
                              {
                                formatNumber(
                                  record.retentionAmount
                                )
                              }
                            </td>

                            <td className="fw-bold">
                              ₹
                              {
                                formatNumber(
                                  record.netCommission
                                )
                              }
                            </td>

                            <td>
                              {
                                formatNumber(
                                  record.unregisteredMultiplier,
                                  6
                                )
                              }
                            </td>

                            <td className="fw-bold">
                              ₹
                              {
                                formatNumber(
                                  record.walletCredit
                                )
                              }
                            </td>

                            <td>
                              {
                                record.franchiseGstRegistrationStatus ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.initiatorDealerTypeName ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.initiatorDealerCategoryName ||
                                "-"
                              }
                            </td>

                            <td>

                              <span
                                className="badge"
                                style={{
                                  backgroundColor:
                                    "#198754",
                                }}
                              >
                                {
                                  record.status ||
                                  "-"
                                }
                              </span>

                            </td>

                          </tr>

                        )
                      )}

                    </tbody>

                  </table>

                </div>

              ) : (

                <div className="alert alert-warning m-3">
                  No D+1 Records Found
                </div>

              )}

            </div>

          </div>

        )}

      {/* =================================================
          MONTHLY TABLE
          
          SHOWN BELOW INVOICE TABLE
      ================================================= */}

      {!loadingTable &&
        approvalData.length > 0 &&
        activeRecordType ===
          "monthly" && (

          <div
            className="card shadow-sm mb-4 mx-2"
            style={{
              border:
                "1px solid #e5e5e5",
              borderRadius:
                "8px",
            }}
          >

            {/* HEADER */}

            <div
              className="card-header text-white fw-bold"
              style={{
                backgroundColor:
                  "#fc692a",
                fontSize:
                  "0.95rem",
                padding:
                  "12px 16px",
              }}
            >
              Monthly Incentive Records
            </div>

            <div className="card-body p-0">

              {monthlyLoading ? (

                <div className="text-center py-5">

                  <div className="spinner-border text-warning"></div>

                  <div className="mt-2 text-muted">
                    Loading Monthly Records...
                  </div>

                </div>

              ) : monthlyData.length > 0 ? (

                <div className="table-responsive sai-table">

                  <table
                    className="table table-bordered table-hover table-sm align-middle text-center mb-2"
                    style={{
                      fontSize:
                        "0.78rem",
                      minWidth:
                        "1800px",
                    }}
                  >

                    <thead
                      style={{
                        position:
                          "sticky",
                        top: 0,
                        zIndex: 2,
                        backgroundColor:
                          "#fff4ef",
                      }}
                    >

                      <tr>

                        <th>SR NO.</th>

                        <th>DEALER MSISDN</th>

                        <th>DEALER ID</th>

                        <th>DEALER TYPE</th>

                        <th>DEALER TYPE NAME</th>

                        <th>INCENTIVE CATEGORY</th>

                        <th>SLAB RANGE</th>

                        <th>MONTHLY RECORD COUNT</th>

                        <th>SLAB COMMISSION</th>

                        <th>TDS %</th>

                        <th>TDS AMOUNT</th>

                        <th>RETENTION %</th>

                        <th>RETENTION AMOUNT</th>

                        <th>NET COMMISSION</th>

                        <th>UNREGISTERED MULTIPLIER</th>

                        <th>WALLET CREDIT</th>

                        <th>GST REGISTRATION STATUS</th>

                        <th>INCENTIVE ELIGIBILITY DATE</th>

                        <th>ACTIVATION TYPE</th>

                        <th>DENOMINATION</th>

                      </tr>

                    </thead>

                    <tbody>

                      {monthlyData.map(
                        (
                          record,
                          index
                        ) => (

                          <tr
                            key={
                              record.id ||
                              index
                            }
                          >

                            <td>
                              {index + 1}
                            </td>

                            <td className="fw-semibold">
                              {
                                record.dealerMsisdn ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.dealerId ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.dealerType ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.dealerTypeName ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.incentiveCategory ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.slabRange ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.monthlyRecordCount ??
                                "-"
                              }
                            </td>

                            <td>
                              ₹
                              {
                                formatNumber(
                                  record.slabCommission
                                )
                              }
                            </td>

                            <td>
                              {
                                formatNumber(
                                  record.tdsPercentage
                                )
                              }
                              %
                            </td>

                            <td>
                              ₹
                              {
                                formatNumber(
                                  record.tdsAmount
                                )
                              }
                            </td>

                            <td>
                              {
                                formatNumber(
                                  record.retentionPercentage
                                )
                              }
                              %
                            </td>

                            <td>
                              ₹
                              {
                                formatNumber(
                                  record.retentionAmount
                                )
                              }
                            </td>

                            <td className="fw-bold">
                              ₹
                              {
                                formatNumber(
                                  record.netCommission
                                )
                              }
                            </td>

                            <td>
                              {
                                formatNumber(
                                  record.unregisteredMultiplier,
                                  6
                                )
                              }
                            </td>

                            <td className="fw-bold">
                              ₹
                              {
                                formatNumber(
                                  record.walletCredit
                                )
                              }
                            </td>

                            <td>
                              {
                                record.gstRegistrationStatus ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.incentiveEligiblityDate ||
                                "-"
                              }
                            </td>

                            <td>
                              {
                                record.activationType ||
                                "-"
                              }
                            </td>

                            <td>
                              ₹
                              {
                                formatNumber(
                                  record.denomination
                                )
                              }
                            </td>

                          </tr>

                        )
                      )}

                    </tbody>

                  </table>

                </div>

              ) : (

                <div className="alert alert-warning m-3">
                  No Monthly Incentive Records Found
                </div>

              )}

            </div>

          </div>

        )}

      {/* =================================================
          NO INVOICE RECORDS
      ================================================= */}

      {!loadingTable &&
        hasFetched &&
        approvalData.length === 0 && (

          <div className="alert alert-warning mx-2 mt-3">
            No Pending Approvals Found
          </div>

        )}

      {/* =================================================
          FETCH FAILURE POPUP
      ================================================= */}

      {showPopup && (

        <div className="popupDIFF">

          <div className="popup-contentdIFF p-4 text-center">

            <p className="mb-4">
              {invoiceGenerated}
            </p>

            <center>

              <button
                className="btn text-white"
                style={{
                  backgroundColor:
                    "#FE7235",
                }}
                onClick={
                  handleClosePopup
                }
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

export default MnpUnregister;
