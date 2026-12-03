
import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  getFranchiseUrl,
  getbaseurlotp,
} from "../../ConfigLoader";

import "./Franchise.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faAngleLeft,
  faAngleRight,
} from "@fortawesome/free-solid-svg-icons";

import Select from "react-select";

const API_PATH = "/ctopup-franchise-gui";

const Franchiseaddbalance = () => {



const getStorageValue = (...keys) => {
  for (const key of keys) {
    const value = localStorage.getItem(key);

    if (
      value !== null &&
      value !== undefined &&
      String(value).trim() !== ""
    ) {
      let cleanedValue = String(value).trim();

      // Remove surrounding quotes if stored as "value"
      cleanedValue = cleanedValue.replace(/^"(.*)"$/, "$1");

      return cleanedValue;
    }
  }

  return "";
};

const username = getStorageValue(
  "username"
);

const circleId = getStorageValue(
  "circleId"
);

const hrmsId = getStorageValue(
  "hrmsId",
  "hrmsID",
  "hrmsid",
  "HRMSID"
);

const userMsisdn = getStorageValue(
  "mssdin",
  "msisdn"
);



  // ============================================================
  // BASE URL
  // ============================================================

  const [baseurlotp, setBaseurlotp] = useState("");
  const [franchiseUrl, setFranchiseUrl] = useState("");

  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const franchiseBaseUrl =
          await getFranchiseUrl();

        const otpBaseUrl =
          await getbaseurlotp();

        setFranchiseUrl(
          franchiseBaseUrl || ""
        );

        setBaseurlotp(
          otpBaseUrl || ""
        );
      } catch (error) {
        console.error(
          "Error fetching base URLs:",
          error
        );
      }
    };

    fetchUrls();
  }, []);

  // ============================================================
  // DROPDOWN DATA
  // ============================================================

  const [commissionTypes, setCommissionTypes] =
    useState([]);

  const [ssa, setSsa] = useState([]);

  const [dates, setDates] = useState([]);

  const [franchiseIds, setFranchiseIds] =
    useState([]);

  // ============================================================
  // SELECTED VALUES
  // ============================================================

  const [
    selectedCommissionType,
    setSelectedCommissionType,
  ] = useState("");

  const [selectedSsa, setSelectedSsa] =
    useState("");

  const [selectedDate, setSelectedDate] =
    useState("");

  const [
    selectedFranchiseId,
    setSelectedFranchiseId,
  ] = useState("");

  // ============================================================
  // TRANSACTION DATA
  // ============================================================

  const [newBalance, setNewBalance] =
    useState([]);

  // ============================================================
  // LOADING
  // ============================================================

  const [
    loadingCommission,
    setLoadingCommission,
  ] = useState(false);

  const [loadingSsa, setLoadingSsa] =
    useState(false);

  const [loadingDates, setLoadingDates] =
    useState(false);

  const [
    loadingFranchise,
    setLoadingFranchise,
  ] = useState(false);

  const [
    loadingTransactions,
    setLoadingTransactions,
  ] = useState(false);

  const loading =
    loadingCommission ||
    loadingSsa ||
    loadingDates ||
    loadingFranchise ||
    loadingTransactions;

  // ============================================================
  // TABLE
  // ============================================================

  const [
    tableSearchQuery,
    setTableSearchQuery,
  ] = useState("");

  const [selectedRows, setSelectedRows] =
    useState([]);

  const [selectAll, setSelectAll] =
    useState(false);

  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 101;

  // ============================================================
  // POPUPS
  // ============================================================

  const [errorPopup, setErrorPopup] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const [showPopup1, setShowPopup1] =
    useState(false);

  const [showPopup11, setShowPopup11] =
    useState(false);

  const [franchisepop, setFranchisepop] =
    useState("");

  const [
    Franchiseapprovepop1,
    setFranchiseapprovepop1,
  ] = useState(0);

  const [
    franchisepop1,
    setFranchisefailpop1,
  ] = useState(0);

  const [
    Franchisefailpop2,
    setFranchiseapprovepop2,
  ] = useState(0);

  const [
    franchisepop2,
    setFranchisepop2,
  ] = useState(0);

  const [shownotPopup, setShownotPopup] =
    useState(false);

  const [
    shownotfiPopup,
    setShownotfiPopup,
  ] = useState(false);

  // ============================================================
  // OTP
  // ============================================================

  const [showOtpPopup, setShowOtpPopup] =
    useState(false);

  const [
    showOtprejPopup,
    setShowOtprejPopup,
  ] = useState(false);

  const [otpmessage, setOtpMessage] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [otp, setOtp] = useState("");

  const [otppop, setOtppop] =
    useState(false);

  const [timerActive, setTimerActive] =
    useState(false);

  const [seconds, setSeconds] =
    useState(60);

  // ============================================================
  // ERROR POPUP
  // ============================================================

  const showError = (msg) => {
    setErrorMessage(msg);
    setErrorPopup(true);
  };

  const closeErrorPopup = () => {
    setErrorPopup(false);
    setErrorMessage("");
  };

  // ============================================================
  // API URL
  // ============================================================

  const getApiUrl = (
    endpoint,
    params = {}
  ) => {
    const url = new URL(
      `${franchiseUrl}${API_PATH}${endpoint}`,
      window.location.origin
    );

    Object.entries(params).forEach(
      ([key, value]) => {
        if (
          value !== undefined &&
          value !== null &&
          String(value).trim() !== ""
        ) {
          url.searchParams.append(
            key,
            value
          );
        }
      }
    );

    return url.toString();
  };

  // ============================================================
  // COMMON FETCH JSON
  //
  // IMPORTANT:
  //
  // Backend can return:
  //
  // {
  //   "data": [],
  //   "message": "NO DATA FOUND",
  //   "status": 404
  // }
  //
  // This is treated as EMPTY DATA.
  // It must NOT create an error popup.
  // ============================================================

  const fetchJson = async (url) => {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type":
          "application/json",
      },
    });

    let data = {};

    try {
      data = await response.json();
    } catch (jsonError) {
      throw new Error(
        "Invalid response received from server."
      );
    }

    /*
     * IMPORTANT:
     *
     * Do NOT use:
     *
     * if (!response.ok) throw ...
     *
     * because backend uses HTTP 404 for
     * "NO DATA FOUND".
     */

    return data;
  };

  // ============================================================
  // GET ARRAY DATA
  // ============================================================

  const getArrayData = (
    responseData
  ) => {
    if (
      Array.isArray(
        responseData?.data
      )
    ) {
      return responseData.data;
    }

    if (
      Array.isArray(responseData)
    ) {
      return responseData;
    }

    return [];
  };

  // ============================================================
  // CHECK EMPTY API RESPONSE
  // ============================================================

  const isNoDataResponse = (
    responseData
  ) => {
    return (
      responseData?.status === 404 &&
      Array.isArray(
        responseData?.data
      ) &&
      responseData.data.length === 0
    );
  };

  // ============================================================
  // NORMALIZE DATE
  // ============================================================

  const getDateValue = (item) => {
    if (
      typeof item === "string" ||
      typeof item === "number"
    ) {
      return String(item);
    }

    if (
      item &&
      typeof item === "object"
    ) {
      return String(
        item.date ??
          item.value ??
          item.yearMonth ??
          item.month ??
          item.year_month ??
          ""
      );
    }

    return "";
  };

  // ============================================================
  // NORMALIZE SSA ID
  // ============================================================

  const getSsaId = (item) => {
    if (
      typeof item === "string" ||
      typeof item === "number"
    ) {
      return String(item);
    }

    return String(
      item?.ssaId ??
        item?.ssaID ??
        item?.id ??
        ""
    );
  };

  // ============================================================
  // NORMALIZE SSA NAME
  // ============================================================

  const getSsaName = (item) => {
    if (
      typeof item === "string" ||
      typeof item === "number"
    ) {
      return String(item);
    }

    return String(
      item?.ssaName ??
        item?.name ??
        item?.ssa ??
        item?.description ??
        getSsaId(item)
    );
  };

  // ============================================================
  // NORMALIZE FRANCHISE ID
  // ============================================================

 const getFranchiseId = (item) => {
  if (
    typeof item === "string" ||
    typeof item === "number"
  ) {
    return String(item);
  }

  return String(
    item?.franchise_id ??
      item?.franchiseId ??
      item?.franchiseID ??
      item?.id ??
      item?.franchiseeId ??
      ""
  );
};

  

  useEffect(() => {
    if (
      !franchiseUrl ||
      !circleId
    ) {
      setCommissionTypes([]);
      return;
    }

    const fetchCommissionTypes =
      async () => {
        setLoadingCommission(true);

        try {
          const url =
            getApiUrl(
              "/fetchCommissionTypes",
              {
                circleId:
                  circleId,
              }
            );

          

          const responseData =
            await fetchJson(url);

         

          if (
            isNoDataResponse(
              responseData
            )
          ) {
            setCommissionTypes([]);
            return;
          }

          // ----------------------------------------------------
          // SUCCESS
          // ----------------------------------------------------

          if (
            responseData?.status ===
            200
          ) {
            const data =
              getArrayData(
                responseData
              );

            setCommissionTypes(
              data
            );

            return;
          }

          // ----------------------------------------------------
          // OTHER API ERROR
          // ----------------------------------------------------

          setCommissionTypes([]);

          showError(
            responseData?.message ||
              "Unable to fetch commission types."
          );
        } catch (error) {
          console.error(
            "Commission Types Error:",
            error
          );

          setCommissionTypes([]);

          showError(
            error.message ||
              "Unable to fetch commission types."
          );
        } finally {
          setLoadingCommission(
            false
          );
        }
      };

    fetchCommissionTypes();
  }, [
    franchiseUrl,
    circleId,
  ]);

  // ============================================================
  // 2. FETCH SSA
  //
  // GET:
  // /fetchSsaDetails?commissionType=RECHARGE
  // ============================================================

  useEffect(() => {
    if (
      !franchiseUrl ||
      !selectedCommissionType
    ) {
      setSsa([]);
      return;
    }

    const fetchSsaDetails =
      async () => {
        setLoadingSsa(true);

        try {
          const url =
            getApiUrl(
              "/fetchSsaDetails",
              {
                commissionType:
                  selectedCommissionType,
              }
            );

          

          const responseData =
            await fetchJson(url);

          

          // NO DATA = NO POPUP

          if (
            isNoDataResponse(
              responseData
            )
          ) {
            setSsa([]);
            return;
          }

          if (
            responseData?.status ===
            200
          ) {
            const data =
              getArrayData(
                responseData
              );

            setSsa(data);
          } else {
            setSsa([]);

            showError(
              responseData?.message ||
                "Unable to fetch SSA details."
            );
          }
        } catch (error) {
          console.error(
            "SSA Details Error:",
            error
          );

          setSsa([]);

          showError(
            error.message ||
              "Unable to fetch SSA details."
          );
        } finally {
          setLoadingSsa(false);
        }
      };

    fetchSsaDetails();
  }, [
    franchiseUrl,
    selectedCommissionType,
  ]);

  // ============================================================
  // 3. FETCH DATES
  //
  // GET:
  // /fetchDates
  // ?commissionType=RECHARGE
  // &ssaId=10
  // ============================================================

  useEffect(() => {
    if (
      !franchiseUrl ||
      !selectedCommissionType ||
      !selectedSsa
    ) {
      setDates([]);
      return;
    }

    const fetchDates =
      async () => {
        setLoadingDates(true);

        try {
          const url =
            getApiUrl(
              "/fetchDates",
              {
                commissionType:
                  selectedCommissionType,

                ssaId:
                  selectedSsa,
              }
            );

          console.log(
            "Dates API:",
            url
          );

          const responseData =
            await fetchJson(url);

          

          // NO DATA = NO POPUP

          if (
            isNoDataResponse(
              responseData
            )
          ) {
            setDates([]);
            return;
          }

          if (
            responseData?.status ===
            200
          ) {
            const data =
              getArrayData(
                responseData
              );

            setDates(data);
          } else {
            setDates([]);

            showError(
              responseData?.message ||
                "Unable to fetch months."
            );
          }
        } catch (error) {
          console.error(
            "Dates Error:",
            error
          );

          setDates([]);

          showError(
            error.message ||
              "Unable to fetch months."
          );
        } finally {
          setLoadingDates(false);
        }
      };

    fetchDates();
  }, [
    franchiseUrl,
    selectedCommissionType,
    selectedSsa,
  ]);

  // ============================================================
  // 4. FETCH FRANCHISE IDS
  //
  // GET:
  // /fetchFranchiseIds
  // ?commissionType=RECHARGE
  // &ssaId=10
  // &date=2026-09-22
  // ============================================================

 useEffect(() => {
  if (!franchiseUrl || !selectedCommissionType || !selectedSsa || !selectedDate) {
    setFranchiseIds([]);
    return;
  }

  const fetchFranchiseIds = async () => {
    setLoadingFranchise(true);

    try {
      const url = getApiUrl("/fetchFranchiseIds", {
        commissionType: selectedCommissionType,
        ssaId: selectedSsa,
        date: selectedDate,
      });

      

      const responseData = await fetchJson(url);

    

      if (responseData?.status === 200) {
        const data = Array.isArray(responseData?.data)
          ? responseData.data
          : [];

        const options = data
          .map((item) => {
            const franchiseId = String(
              item?.franchise_id ?? ""
            ).trim();

            const franchiseName = String(
              item?.franchise_name ?? ""
            ).trim();

            if (!franchiseId) {
              return null;
            }

            return {
              value: franchiseId,
              label: franchiseName || franchiseId,
            };
          })
          .filter(Boolean);

        

        setFranchiseIds(options);
        setSelectedFranchiseId("");
      } else {
        setFranchiseIds([]);
        setSelectedFranchiseId("");
      }
    } catch (error) {
      console.error("Franchise API Error:", error);

      setFranchiseIds([]);
      setSelectedFranchiseId("");
    } finally {
      setLoadingFranchise(false);
    }
  };

  fetchFranchiseIds();
}, [
  franchiseUrl,
  selectedCommissionType,
  selectedSsa,
  selectedDate,
]);

  // ============================================================
  // RESET TABLE
  // ============================================================

  const resetTable = () => {
    setNewBalance([]);
    setSelectedRows([]);
    setSelectAll(false);
    setCurrentPage(1);
    setTableSearchQuery("");
  };

  // ============================================================
  // COMMISSION TYPE CHANGE
  // ============================================================

  const handleCommissionTypeChange = (
    event
  ) => {
    const value =
      event.target.value;

    setSelectedCommissionType(
      value
    );

    setSelectedSsa("");
    setSelectedDate("");
    setSelectedFranchiseId("");

    setSsa([]);
    setDates([]);
    setFranchiseIds([]);

    resetTable();
  };

  // ============================================================
  // SSA CHANGE
  // ============================================================

  const handleSsaChange = (
    event
  ) => {
    const value =
      event.target.value;

    setSelectedSsa(value);

    setSelectedDate("");
    setSelectedFranchiseId("");

    setDates([]);
    setFranchiseIds([]);

    resetTable();
  };

  // ============================================================
  // DATE CHANGE
  // ============================================================

  const handleDateChange = (
    event
  ) => {
    const value =
      event.target.value;

    setSelectedDate(value);

    setSelectedFranchiseId("");

    setFranchiseIds([]);

    resetTable();
  };

  // ============================================================
  // FRANCHISE CHANGE
  // ============================================================

  const handleFranchiseIdChange = (
    selectedOption
  ) => {
    const value =
      selectedOption
        ? selectedOption.value
        : "";

    setSelectedFranchiseId(value);

    resetTable();

    
  };

  // ============================================================
  // TRANSACTION SEARCH
  // ============================================================

  const filterSearch = async (
    event
  ) => {
    event.preventDefault();

    // ----------------------------------------------------------
    // VALIDATION
    // ----------------------------------------------------------

    if (!selectedCommissionType) {
      showError(
        "Please select Commission Type."
      );
      return;
    }

    if (!selectedSsa) {
      showError(
        "Please select SSA."
      );
      return;
    }

    if (!selectedDate) {
      showError(
        "Please select Month / Date."
      );
      return;
    }

    if (!selectedFranchiseId) {
      showError(
        "Please select Franchise ID."
      );
      return;
    }

    // ----------------------------------------------------------
    // LOADING
    // ----------------------------------------------------------

    setLoadingTransactions(true);

    resetTable();

    try {
      const yearMonth =
        String(
          selectedDate
        ).substring(0, 7);

      const url =
        getApiUrl(
          "/franchiseAddBalanceTransactions",
          {
            ssaId:
              selectedSsa,

            franchiseId:
              selectedFranchiseId,

            commissionType:
              selectedCommissionType,

            yearMonth:
              yearMonth,
          }
        );

     

      const responseData =
        await fetchJson(url);

     

      // --------------------------------------------------------
      // NO DATA
      // --------------------------------------------------------

      if (
        isNoDataResponse(
          responseData
        )
      ) {
        setNewBalance([]);

        showError(
          "No pending transactions found."
        );

        return;
      }

      // --------------------------------------------------------
      // SUCCESS
      // --------------------------------------------------------

      if (
        responseData?.status ===
        200
      ) {
        const data =
          getArrayData(
            responseData
          );

        if (data.length === 0) {
          setNewBalance([]);

          showError(
            "No pending transactions found."
          );

          return;
        }

        setNewBalance(data);

       

        return;
      }

      // --------------------------------------------------------
      // ERROR
      // --------------------------------------------------------

      setNewBalance([]);

      showError(
        responseData?.message ||
          "Unable to fetch pending transactions."
      );
    } catch (error) {
      console.error(
        "Transaction Search Error:",
        error
      );

      setNewBalance([]);

      showError(
        error.message ||
          "Unable to fetch pending transactions."
      );
    } finally {
      setLoadingTransactions(
        false
      );
    }
  };

  // ============================================================
  // TABLE SEARCH
  // ============================================================

  const safeIncludes = (
    value,
    query
  ) =>
    String(value ?? "")
      .toLowerCase()
      .includes(
        query.toLowerCase()
      );

  const filteredTableData =
    useMemo(() => {
      const query =
        tableSearchQuery.trim();

      if (!query) {
        return Array.isArray(
          newBalance
        )
          ? newBalance
          : [];
      }

      return (
        Array.isArray(newBalance)
          ? newBalance
          : []
      ).filter((item) => {
        return (
          safeIncludes(
            item.description,
            query
          ) ||
          safeIncludes(
            item.insertionUser,
            query
          ) ||
          safeIncludes(
            item.insertionDate,
            query
          ) ||
          safeIncludes(
            item.fabSeq,
            query
          ) ||
          safeIncludes(
            item.msisdn,
            query
          ) ||
          safeIncludes(
            item.did,
            query
          ) ||
          safeIncludes(
            item.cashReceived,
            query
          ) ||
          safeIncludes(
            item.amount,
            query
          ) ||
          safeIncludes(
            item.faceValue,
            query
          ) ||
          safeIncludes(
            item.commissionAmount,
            query
          ) ||
          safeIncludes(
            item.serviceTax,
            query
          ) ||
          safeIncludes(
            item.circleName,
            query
          ) ||
          safeIncludes(
            item.dealerMsisdn,
            query
          ) ||
          safeIncludes(
            item.dealerName,
            query
          ) ||
          safeIncludes(
            item.dealerId,
            query
          ) ||
          safeIncludes(
            item.franchiseMsisdn,
            query
          ) ||
          safeIncludes(
            item.franchiseName,
            query
          ) ||
          safeIncludes(
            item.franchiseId,
            query
          ) ||
          safeIncludes(
            item.commissionType,
            query
          ) ||
          safeIncludes(
            item.allocationType,
            query
          ) ||
          safeIncludes(
            item.ssa,
            query
          ) ||
          safeIncludes(
            item.ssaName,
            query
          ) ||
          safeIncludes(
            item.status,
            query
          ) ||
          safeIncludes(
            item.statusCode,
            query
          ) ||
          safeIncludes(
            item.remarks,
            query
          )
        );
      });
    }, [
      newBalance,
      tableSearchQuery,
    ]);

  // ============================================================
  // PAGINATION
  // ============================================================

  const totalPages =
    Math.max(
      1,
      Math.ceil(
        filteredTableData.length /
          itemsPerPage
      )
    );

  const indexOfLastItem =
    currentPage *
    itemsPerPage;

  const indexOfFirstItem =
    indexOfLastItem -
    itemsPerPage;

  const currentItems =
    filteredTableData.slice(
      indexOfFirstItem,
      indexOfLastItem
    );

  const handlePageChange = (
    newPage
  ) => {
    if (
      newPage >= 1 &&
      newPage <= totalPages
    ) {
      setCurrentPage(newPage);

      setSelectAll(false);
      setSelectedRows([]);
    }
  };

  // ============================================================
  // SELECT SINGLE ROW
  // ============================================================

 const handleCheckboxChange = (item) => {
  setSelectedRows((prevSelected) => {
    const alreadySelected = prevSelected.some(
      (selected) => selected.fabSeq === item.fabSeq
    );

    if (alreadySelected) {
      return prevSelected.filter(
        (selected) => selected.fabSeq !== item.fabSeq
      );
    }

    return [...prevSelected, item];
  });
};

  // ============================================================
  // SELECT ALL CURRENT PAGE
  // ============================================================

  const handleSelectAllChange = (
    event
  ) => {
    const isChecked =
      event.target.checked;

    if (!currentItems.length) {
      return;
    }

    if (isChecked) {
      const newSelectedRows = [
        ...selectedRows,
      ];

      for (const row of currentItems) {
        const alreadySelected =
          newSelectedRows.some(
            (selected) =>
              selected.fabSeq ===
              row.fabSeq
          );

        if (!alreadySelected) {
          if (
            newSelectedRows.length >=
            30
          ) {
            setShownotfiPopup(
              true
            );

            break;
          }

          newSelectedRows.push(
            row
          );
        }
      }

      setSelectedRows(
        newSelectedRows
      );

      const allSelected =
        currentItems.every(
          (row) =>
            newSelectedRows.some(
              (selected) =>
                selected.fabSeq ===
                row.fabSeq
            )
        );

      setSelectAll(
        allSelected
      );
    } else {
      const remainingRows =
        selectedRows.filter(
          (selected) =>
            !currentItems.some(
              (row) =>
                row.fabSeq ===
                selected.fabSeq
            )
        );

      setSelectedRows(
        remainingRows
      );

      setSelectAll(false);

      setShownotfiPopup(false);
    }
  };

  // ============================================================
  // KEEP SELECT ALL IN SYNC
  // ============================================================

  useEffect(() => {
    if (!currentItems.length) {
      setSelectAll(false);
      return;
    }

    const allSelected =
      currentItems.every(
        (row) =>
          selectedRows.some(
            (selected) =>
              selected.fabSeq ===
              row.fabSeq
          )
      );

    setSelectAll(
      allSelected
    );
  }, [
    currentItems,
    selectedRows,
  ]);

  // ============================================================
  // APPROVE
  // ============================================================

 // ============================================================
// APPROVE
// ============================================================

const handleApprove = async () => {
  if (!selectedRows.length) {
    showError(
      "Please select at least one transaction."
    );

    return;
  }

  // ----------------------------------------------------------
  // CHECK HRMS ID
  // ----------------------------------------------------------

  if (!hrmsId || String(hrmsId).trim() === "") {
    

    showError(
      "HRMS ID is not available. Please login again."
    );

    return;
  }

  // ----------------------------------------------------------
  // REQUEST BODY
  // ----------------------------------------------------------

  const requestBody = {
    fabSeqList: selectedRows.map(
      (item) => item.fabSeq
    ),

    actionUser: username,

    hrmsId: String(hrmsId).trim(),
  };

 

  


  

  

  try {
    const response = await fetch(
      `${franchiseUrl}${API_PATH}/franchiseAddBalance/approve`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(
          requestBody
        ),
      }
    );

    const responseData =
      await response.json();

   

    if (
      responseData?.status === 200
    ) {
      setFranchisefailpop1(
        responseData.data
          ?.failedCount || 0
      );

      setFranchiseapprovepop1(
        responseData.data
          ?.approvedCount || 0
      );

      setFranchisepop(
        responseData.message ||
          "Approval process completed."
      );

      setShowPopup1(true);
    } else {
      showError(
        responseData.message ||
          "Approval failed."
      );
    }
  } catch (error) {
    console.error(
      "Approve Error:",
      error
    );

    showError(
      "Unable to approve transactions."
    );
  }
};

 // ============================================================
// REJECT
// ============================================================

const handleReject = async () => {
  if (!selectedRows.length) {
    showError(
      "Please select at least one transaction."
    );

    return;
  }

  // ----------------------------------------------------------
  // CHECK HRMS ID
  // ----------------------------------------------------------

  if (!hrmsId || String(hrmsId).trim() === "") {
    console.error(
      "HRMS ID is empty. Local Storage values:",
      {
        username: localStorage.getItem("username"),
        circleId: localStorage.getItem("circleId"),
        hrmsId: localStorage.getItem("hrmsId"),
        hrmsID: localStorage.getItem("hrmsID"),
        hrmsid: localStorage.getItem("hrmsid"),
        HRMSID: localStorage.getItem("HRMSID"),
      }
    );

    showError(
      "HRMS ID is not available. Please login again."
    );

    return;
  }

  // ----------------------------------------------------------
  // REQUEST BODY
  // ----------------------------------------------------------

  const requestBody = {
    fabSeqList: selectedRows.map(
      (item) => item.fabSeq
    ),

    actionUser: username,

    hrmsId: String(hrmsId).trim(),
  };

 

  try {
    const response = await fetch(
      `${franchiseUrl}${API_PATH}/franchiseAddBalance/reject`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(
          requestBody
        ),
      }
    );

    const responseData =
      await response.json();

   

    if (
      responseData?.status === 200
    ) {
      setFranchisepop2(
        responseData.data
          ?.failedCount || 0
      );

      setFranchiseapprovepop2(
        responseData.data
          ?.rejectedCount || 0
      );

      setFranchisepop(
        responseData.message ||
          "Rejection process completed."
      );

      setShowPopup11(true);
    } else {
      showError(
        responseData.message ||
          "Rejection failed."
      );
    }
  } catch (error) {
    console.error(
      "Reject Error:",
      error
    );

    showError(
      "Unable to reject transactions."
    );
  }
};

  // ============================================================
  // OTP TIMER
  // ============================================================

  useEffect(() => {
    if (
      !timerActive ||
      seconds <= 0
    ) {
      if (seconds <= 0) {
        setTimerActive(false);
      }

      return;
    }

    const timerId =
      setInterval(() => {
        setSeconds(
          (previous) =>
            previous - 1
        );
      }, 1000);

    return () =>
      clearInterval(
        timerId
      );
  }, [
    timerActive,
    seconds,
  ]);

  // ============================================================
  // OTP CHANGE
  // ============================================================

  const handleOtpChange = (
    event
  ) => {
    const value =
      event.target.value.replace(
        /\D/g,
        ""
      );

    setOtp(value);
  };

  // ============================================================
  // SEND APPROVE OTP
  // ============================================================

  const handleOtp = async (
    event
  ) => {
    event?.preventDefault();

    if (!selectedRows.length) {
      setShownotPopup(true);
      return;
    }

    if (!baseurlotp) {
      showError(
        "OTP service URL is not available."
      );

      return;
    }

    setShownotPopup(false);

    setOtp("");
    setMessage("");
    setOtpMessage("");
    setOtppop(false);

    setSeconds(60);
    setTimerActive(true);

    try {
      const response =
        await fetch(
          `${baseurlotp}/masterdata-db-api/sendOtp`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              msisdn:
                userMsisdn,

              operation:
                "10069",

              topic:
                "FranchiseAddbalanceApprove",
            }),
          }
        );

      const data =
        await response.json();

      

      setOtpMessage(
        data.message || ""
      );

      if (
        data.status === 200
      ) {
        setShowOtpPopup(true);
        setShowOtprejPopup(false);

        setTimerActive(true);
        setSeconds(60);
      } else {
        setTimerActive(false);
        setSeconds(0);
        setOtp("");
        setShowOtpPopup(false);

        showError(
          data.message ||
            "Unable to send OTP."
        );
      }
    } catch (error) {
      console.error(
        "Approve OTP Error:",
        error
      );

      setTimerActive(false);

      showError(
        "Unable to send OTP."
      );
    }
  };

  // ============================================================
  // SEND REJECT OTP
  // ============================================================

  const handleOtprej = async (
    event
  ) => {
    event?.preventDefault();

    if (!selectedRows.length) {
      setShownotPopup(true);
      return;
    }

    if (!baseurlotp) {
      showError(
        "OTP service URL is not available."
      );

      return;
    }

    setShownotPopup(false);

    setOtp("");
    setMessage("");
    setOtpMessage("");
    setOtppop(false);

    setSeconds(60);
    setTimerActive(true);

    try {
      const response =
        await fetch(
          `${baseurlotp}/masterdata-db-api/sendOtp`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              msisdn:
                userMsisdn,

              operation:
                "10069",

              topic:
                "FranchiseAddbalanceReject",
            }),
          }
        );

      const data =
        await response.json();

      

      setOtpMessage(
        data.message || ""
      );

      if (
        data.status === 200
      ) {
        setShowOtprejPopup(true);
        setShowOtpPopup(false);

        setTimerActive(true);
        setSeconds(60);
      } else {
        setTimerActive(false);
        setSeconds(0);
        setOtp("");
        setShowOtprejPopup(false);

        showError(
          data.message ||
            "Unable to send OTP."
        );
      }
    } catch (error) {
      console.error(
        "Reject OTP Error:",
        error
      );

      setTimerActive(false);

      showError(
        "Unable to send OTP."
      );
    }
  };

  // ============================================================
  // VALIDATE APPROVE OTP
  // ============================================================

  const fetchValidateOtp =
    async (event) => {
      event?.preventDefault();

      if (!otp) {
        setMessage(
          "OTP is required."
        );

        return;
      }

      try {
        const url =
          `${baseurlotp}/masterdata-db-api/validateOtp` +
          `?otp=${encodeURIComponent(
            otp
          )}` +
          `&operation=10069` +
          `&msisdn=${encodeURIComponent(
            userMsisdn
          )}`;

        const response =
          await fetch(url, {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },
          });

        const data =
          await response.json();

      

        setOtpMessage(
          data.message || ""
        );

        if (
          data.status === 200
        ) {
          setShowOtpPopup(false);
          setShowOtprejPopup(false);

          setTimerActive(false);
          setOtp("");
          setOtppop(false);

          await handleApprove();
        } else {
          setOtp("");
          setOtppop(true);
          setMessage("");

          setOtpMessage(
            data.message ||
              "Invalid OTP."
          );
        }
      } catch (error) {
        console.error(
          "Approve OTP Validation Error:",
          error
        );

        setOtpMessage(
          "Unable to validate OTP."
        );
      }
    };

  // ============================================================
  // VALIDATE REJECT OTP
  // ============================================================

  const fetchValidaterejOtp =
    async (event) => {
      event?.preventDefault();

      if (!otp) {
        setMessage(
          "OTP is required."
        );

        return;
      }

      try {
        const url =
          `${baseurlotp}/masterdata-db-api/validateOtp` +
          `?otp=${encodeURIComponent(
            otp
          )}` +
          `&operation=10069` +
          `&msisdn=${encodeURIComponent(
            userMsisdn
          )}`;

        const response =
          await fetch(url, {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },
          });

        const data =
          await response.json();

        

        setOtpMessage(
          data.message || ""
        );

        if (
          data.status === 200
        ) {
          setShowOtprejPopup(false);
          setShowOtpPopup(false);

          setTimerActive(false);
          setOtp("");
          setOtppop(false);

          await handleReject();
        } else {
          setOtp("");
          setOtppop(true);

          setOtpMessage(
            data.message ||
              "Invalid OTP."
          );
        }
      } catch (error) {
        console.error(
          "Reject OTP Validation Error:",
          error
        );

        setOtpMessage(
          "Unable to validate OTP."
        );
      }
    };

  // ============================================================
  // RESEND OTP
  // ============================================================

  const ResendOtp = (
    event
  ) => {
    event?.preventDefault();

    setOtp("");
    setMessage("");
    setOtpMessage("");
    setOtppop(false);

    setSeconds(60);
    setTimerActive(true);

    if (showOtprejPopup) {
      handleOtprej(event);
    } else {
      handleOtp(event);
    }
  };

  // ============================================================
  // CANCEL OTP
  // ============================================================

  const handleCancelPopup = () => {
    setOtp("");
    setMessage("");
    setOtpMessage("");
    setOtppop(false);

    setTimerActive(false);
    setSeconds(60);

    setShowOtpPopup(false);
    setShowOtprejPopup(false);
  };

  // ============================================================
  // POPUP OK
  // ============================================================

  const handleOkPopup = () => {
    setShowPopup1(false);
    setShowPopup11(false);
    setShownotPopup(false);
    setShownotfiPopup(false);

    setNewBalance([]);
    setSelectedRows([]);
    setSelectAll(false);
    setCurrentPage(1);

    if (
      selectedCommissionType &&
      selectedSsa &&
      selectedDate &&
      selectedFranchiseId
    ) {
      filterSearch({
        preventDefault: () => {},
      });
    }
  };

  // ============================================================
  // MAX 30 POPUP
  // ============================================================

  const handleNotifyPopup = () => {
    setShownotfiPopup(false);
  };

  // ============================================================
  // FRANCHISE OPTIONS
  // ============================================================

  // const franchiseOptions =
  //   franchiseIds
  //     .map((item) => {
  //       const value =
  //         getFranchiseId(item);

  //       return {
  //         value: value,
  //         label: value,
  //       };
  //     })
  //     .filter(
  //       (item) => item.value
  //     );

  // ============================================================
  // DISABLE FILTERS
  // ============================================================

  const filtersDisabled =
    loading ||
    showOtpPopup ||
    showOtprejPopup;

  // ============================================================
  // MASK MOBILE NUMBER
  // ============================================================

  const last4Digits =
    userMsisdn.slice(-4);

  const maskedNumber =
    userMsisdn
      ? last4Digits.padStart(
          userMsisdn.length,
          "*"
        )
      : "****";

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <>
      <h4 className="mt-3">
        Franchise Add Balance
      </h4>

      <div
        className="card"
        style={{
          backgroundColor:
            "lightgray",
        }}
      >
        <form
          onSubmit={filterSearch}
        >
          {/* ====================================================
              FILTER ROW
          ==================================================== */}

          <div className="row m-2 align-items-end">

            {/* ==================================================
                COMMISSION TYPE
            ================================================== */}

            <div className="col-md-4">
              <label className="form-label">
                Commission Type
              </label>

              <select
                className="form-select"
                value={
                  selectedCommissionType
                }
                onChange={
                  handleCommissionTypeChange
                }
                disabled={
                  filtersDisabled
                }
              >
                <option value="">
                  --Select Commission Type--
                </option>

                {commissionTypes.map(
                  (
                    item,
                    index
                  ) => {
                    const value =
                      typeof item ===
                      "object"
                        ? item.commissionType ??
                          item.value ??
                          item.name ??
                          ""
                        : String(item);

                    return (
                      <option
                        key={`${value}-${index}`}
                        value={value}
                      >
                        {value}
                      </option>
                    );
                  }
                )}
              </select>
            </div>

            {/* ==================================================
                SSA
            ================================================== */}

            <div className="col-md-4">
              <label className="form-label">
                SSA
              </label>

              <select
                className="form-select"
                value={
                  selectedSsa
                }
                onChange={
                  handleSsaChange
                }
                disabled={
                  filtersDisabled ||
                  !selectedCommissionType
                }
              >
                <option value="">
                  --Select SSA--
                </option>

                {ssa.map(
                  (
                    item,
                    index
                  ) => {
                    const id =
                      getSsaId(
                        item
                      );

                    const name =
                      getSsaName(
                        item
                      );

                    return (
                      <option
                        key={`${id}-${index}`}
                        value={id}
                      >
                        {name}
                      </option>
                    );
                  }
                )}
              </select>
            </div>

            {/* ==================================================
                MONTH / DATE
            ================================================== */}

            <div className="col-md-4">
              <label className="form-label">
                Month / Date
              </label>

              <select
                className="form-select"
                value={
                  selectedDate
                }
                onChange={
                  handleDateChange
                }
                disabled={
                  filtersDisabled ||
                  !selectedCommissionType ||
                  !selectedSsa
                }
              >
                <option value="">
                  --Select Month / Date--
                </option>

                {dates.map(
                  (
                    item,
                    index
                  ) => {
                    const value =
                      getDateValue(
                        item
                      );

                    if (!value) {
                      return null;
                    }

                    return (
                      <option
                        key={`${value}-${index}`}
                        value={value}
                      >
                        {value}
                      </option>
                    );
                  }
                )}
              </select>
            </div>
          </div>

          {/* ====================================================
              FRANCHISE
          ==================================================== */}

          <div className="row m-2">
  <div className="col-md-4">
    <label className="form-label">
      Franchise Name
    </label>

    <Select
  options={franchiseIds}
  value={
    franchiseIds.find(
      (option) =>
        String(option.value) === String(selectedFranchiseId)
    ) || null
  }
  onChange={(selectedOption) => {
    const value = selectedOption?.value || "";

    setSelectedFranchiseId(value);

    

    resetTable();
  }}
  isClearable
  isSearchable
  placeholder="Search Franchise Name..."
  isDisabled={
    showOtprejPopup ||
    showOtpPopup ||
    loading ||
    !selectedCommissionType ||
    !selectedSsa ||
    !selectedDate ||
    franchiseIds.length === 0
  }
  noOptionsMessage={() => "No Franchise Name found"}
  filterOption={(option, inputValue) =>
    option.label
      .toLowerCase()
      .includes(inputValue.toLowerCase())
  }
  styles={{
    container: (provided) => ({
      ...provided,
      width: "70%",
    }),
    menu: (provided) => ({
      ...provided,
      zIndex: 9999,
    }),
  }}
/>
  </div>
</div>

          {/* ====================================================
              SEARCH BUTTON
          ==================================================== */}

          <div className="row m-2 d-flex justify-content-center">

            <div className="col-12 m-4">

              <center>
                <button
                  className="border-0 rounded py-2 px-5 text-white mt-4"
                  type="submit"
                  disabled={
                    filtersDisabled ||
                    !selectedCommissionType ||
                    !selectedSsa ||
                    !selectedDate ||
                    !selectedFranchiseId
                  }
                >
                  {loadingTransactions
                    ? "Searching..."
                    : "Search"}
                </button>
              </center>

            </div>
          </div>
        </form>

       

        {/* ======================================================
            APPROVE SUCCESS POPUP
        ====================================================== */}

        {showPopup1 && (
          <div className="popup">

            <div
              className="popup-content d-flex justify-content-center align-items-center"
              style={{
                boxShadow:
                  "10px 40px 60px rgba(0, 0, 0, 0.1)",

                border:
                  "1px solid #fc692a",
              }}
            >

              <p>
                {franchisepop}
              </p>

              <p>
                Approved Count

                <span className="ms-3">
                  {
                    Franchiseapprovepop1
                  }
                </span>
              </p>

              <p>
                Failed Count

                <span className="ms-3">
                  {franchisepop1}
                </span>
              </p>

              <button
                className="border-0 rounded text-white m-3"
                onClick={
                  handleOkPopup
                }
              >
                OK
              </button>

            </div>

          </div>
        )}

        {/* ======================================================
            REJECT SUCCESS POPUP
        ====================================================== */}

        {showPopup11 && (
          <div className="popup">

            <div
              className="popup-content d-flex justify-content-center align-items-center"
              style={{
                boxShadow:
                  "10px 40px 60px rgba(0, 0, 0, 0.1)",

                border:
                  "1px solid #fc692a",
              }}
            >

              <p>
                {franchisepop}
              </p>

              <p>
                Rejected Count

                <span className="ms-3">
                  {
                    Franchisefailpop2
                  }
                </span>
              </p>

              <p>
                Failed Count

                <span className="ms-3">
                  {franchisepop2}
                </span>
              </p>

              <button
                className="border-0 rounded text-white m-3"
                onClick={
                  handleOkPopup
                }
              >
                OK
              </button>

            </div>

          </div>
        )}

        {/* ======================================================
            NO TRANSACTION SELECTED
        ====================================================== */}

        {shownotPopup && (
          <div className="popup">

            <div
              className="popup-content d-flex justify-content-center align-items-center"
              style={{
                boxShadow:
                  "10px 40px 60px rgba(0, 0, 0, 0.1)",

                border:
                  "1px solid #fc692a",
              }}
            >

              <p>
                Please Select Atleast one Transaction
              </p>

              <button
                className="border-0 rounded text-white m-3"
                onClick={() =>
                  setShownotPopup(
                    false
                  )
                }
              >
                OK
              </button>

            </div>

          </div>
        )}

        {/* ======================================================
            MAX 30
        ====================================================== */}

        {shownotfiPopup && (
          <div className="popup">

            <div
              className="popup-content d-flex justify-content-center align-items-center"
              style={{
                boxShadow:
                  "10px 40px 60px rgba(0, 0, 0, 0.1)",

                border:
                  "1px solid #fc692a",
              }}
            >

              <p>
                You can select Max of 30 (Limit exceed)
              </p>

              <button
                className="border-0 rounded text-white m-3"
                onClick={
                  handleNotifyPopup
                }
              >
                OK
              </button>

            </div>

          </div>
        )}

        {/* ======================================================
            APPROVE OTP
        ====================================================== */}

        {showOtpPopup && (
          <div className="popup">

            <div className="popup-content p-2">

              <label className="form-label d-flex align-items-center ms-3">
                Enter OTP Received for the{" "}
                {maskedNumber}
              </label>

              <input
                className="form-input w-100"
                type="tel"
                placeholder="Enter OTP Number"
                maxLength={8}
                onChange={
                  handleOtpChange
                }
                value={otp}
              />

              <span
                style={{
                  color:
                    "#fc692a",

                  textAlign:
                    "center",
                }}
              >
                {message}
              </span>

              <div className="d-flex justify-content-between align-items-center mt-1">

                {timerActive ? (
                  <div className="timer m-1">
                    Time Remaining:{" "}
                    {Math.floor(
                      seconds / 60
                    )}
                    :
                    {seconds % 60 <
                    10
                      ? `0${seconds % 60}`
                      : seconds % 60}
                  </div>
                ) : (
                  <span
                    style={{
                      textDecoration:
                        "underline",

                      color:
                        "blue",

                      cursor:
                        "pointer",
                    }}
                    onClick={
                      ResendOtp
                    }
                  >
                    Resend OTP
                  </span>
                )}

                {otppop && (
                  <span
                    style={{
                      color:
                        "#fc692a",

                      textAlign:
                        "center",
                    }}
                  >
                    {otpmessage}
                  </span>
                )}

              </div>

              <div className="d-flex justify-content-end mt-2">

                <button
                  className="border-0 rounded text-white m-1"
                  onClick={
                    fetchValidateOtp
                  }
                >
                  Submit
                </button>

                <button
                  className="border-0 rounded text-white m-1"
                  onClick={
                    handleCancelPopup
                  }
                >
                  Cancel
                </button>

              </div>

            </div>

          </div>
        )}

        {/* ======================================================
            REJECT OTP
        ====================================================== */}

        {showOtprejPopup && (
          <div className="popup">

            <div className="popup-content p-2">

              <label className="form-label d-flex align-items-center ms-3">
                Enter OTP Received for the{" "}
                {maskedNumber}
              </label>

              <input
                className="form-input w-100"
                type="tel"
                placeholder="Enter OTP Number"
                maxLength={8}
                onChange={
                  handleOtpChange
                }
                value={otp}
              />

              <span
                style={{
                  color:
                    "#fc692a",

                  textAlign:
                    "center",
                }}
              >
                {message}
              </span>

              <div className="d-flex justify-content-between align-items-center mt-1">

                {timerActive ? (
                  <div className="timer m-1">
                    Time Remaining:{" "}
                    {Math.floor(
                      seconds / 60
                    )}
                    :
                    {seconds % 60 <
                    10
                      ? `0${seconds % 60}`
                      : seconds % 60}
                  </div>
                ) : (
                  <span
                    style={{
                      textDecoration:
                        "underline",

                      color:
                        "blue",

                      cursor:
                        "pointer",
                    }}
                    onClick={
                      ResendOtp
                    }
                  >
                    Resend OTP
                  </span>
                )}

                {otppop && (
                  <span
                    style={{
                      color:
                        "#fc692a",

                      textAlign:
                        "center",
                    }}
                  >
                    {otpmessage}
                  </span>
                )}

              </div>

              <div className="d-flex justify-content-end mt-2">

                <button
                  className="border-0 rounded text-white m-1"
                  onClick={
                    fetchValidaterejOtp
                  }
                >
                  Submit
                </button>

                <button
                  className="border-0 rounded text-white m-1"
                  onClick={
                    handleCancelPopup
                  }
                >
                  Cancel
                </button>

              </div>

            </div>

          </div>
        )}

        {/* ======================================================
            ERROR POPUP
        ====================================================== */}

        {errorPopup && (
          <div className="popup">

            <div
              className="popup-content d-flex flex-column justify-content-center align-items-center"
              style={{
                boxShadow:
                  "10px 40px 60px rgba(0, 0, 0, 0.1)",

                border:
                  "1px solid #fc692a",

                padding:
                  "25px",
              }}
            >

              <p className="text-center">
                {errorMessage}
              </p>

              <button
                className="border-0 rounded text-white m-3"
                onClick={
                  closeErrorPopup
                }
              >
                OK
              </button>

            </div>

          </div>
        )}

      </div>
      <div className="row">
         {/* ======================================================
            TABLE
        ====================================================== */}

        {newBalance.length >
          0 && (
          <div className="mt-3">

            {/* ==================================================
                ACTION BAR
            ================================================== */}

            <div className="row m-3 align-items-center">

              <div className="col-md-6">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search table data..."
                  value={
                    tableSearchQuery
                  }
                  onChange={(
                    event
                  ) => {
                    setTableSearchQuery(
                      event.target.value
                    );

                    setCurrentPage(
                      1
                    );

                    setSelectedRows(
                      []
                    );

                    setSelectAll(
                      false
                    );
                  }}
                  disabled={
                    showOtpPopup ||
                    showOtprejPopup
                  }
                />

              </div>

{selectedRows.length > 0 && (
              <div className="col-md-6 d-flex justify-content-end">

                <button
                  className="border-0 rounded py-2 px-4 text-white me-2"
                  type="button"
                  onClick={
                    handleOtp
                  }
                  disabled={
                    showOtprejPopup ||
                    showOtpPopup ||
                    selectedRows.length ===
                      0
                  }
                >
                  Approve
                </button>

                <button
                  className="border-0 rounded py-2 px-4 text-white"
                  type="button"
                  onClick={
                    handleOtprej
                  }
                  disabled={
                    showOtprejPopup ||
                    showOtpPopup ||
                    selectedRows.length ===
                      0
                  }
                >
                  Reject
                </button>

              </div>
              )}
            </div>
            

            {/* ==================================================
                TABLE
            ================================================== */}

            {currentItems.length >
            0 ? (
              <div className="table-responsive m-3 overflow-auto">

                <table
                  className="table table-bordered table-hover"
                  style={{
                    background:
                      "lightgray",
                  }}
                >

                  <thead
                    style={{
                      background:
                        "lightgray",
                    }}
                  >
                    <tr>

                      <th>
                        <input
                          type="checkbox"
                          checked={
                            currentItems.length >
                              0 &&
                            currentItems.every(
                              (
                                row
                              ) =>
                                selectedRows.some(
                                  (
                                    selected
                                  ) =>
                                    selected.fabSeq ===
                                    row.fabSeq
                                )
                            )
                          }
                          onChange={
                            handleSelectAllChange
                          }
                        />
                      </th>

                      <th>
                        S.NO
                      </th>

                      <th>
                        FAB Seq
                      </th>

                      <th>
                        Dealer MSISDN
                      </th>

                      <th>
                        Dealer Name
                      </th>

                      <th>
                        Dealer Type
                      </th>

                      <th>
                        Dealer ID
                      </th>

                      <th>
                        Franchise MSISDN
                      </th>

                      <th>
                        Franchise Name
                      </th>

                      <th>
                        Franchise ID
                      </th>

                      <th>
                        Commission Type
                      </th>

                      <th>
                        Allocation Type
                      </th>

                      <th>
                        Insertion Date
                      </th>

                      <th>
                        Commission Amount
                      </th>

                      <th>
                        TDS
                      </th>

                      <th>
                        Approved Date
                      </th>

                      <th>
                        Approved User
                      </th>

                      <th>
                        Approved HRMS ID
                      </th>

                      <th>
                        SSA
                      </th>

                      <th>
                        SSA Name
                      </th>

                      <th>
                        Circle
                      </th>

                      <th>
                        Circle Name
                      </th>

                      <th>
                        Zone
                      </th>

                      <th>
                        Status
                      </th>

                      <th>
                        Status Code
                      </th>

                      <th>
                        Remarks
                      </th>

                    </tr>
                  </thead>

                  <tbody>

                    {currentItems.map(
                      (
                        item,
                        index
                      ) => (
                        <tr
                          key={
                            item.fabSeq ||
                            `${index}-${item.franchiseId}`
                          }
                        >

                          <td>
                                <input
        type="checkbox"
        checked={selectedRows.some(
          (selected) => selected.fabSeq === item.fabSeq
        )}
        onChange={() => handleCheckboxChange(item)}
      />
                          </td>

                          <td>
                            {
                              indexOfFirstItem +
                              index +
                              1
                            }
                          </td>

                          <td>
                            {item.fabSeq ??
                              "-"}
                          </td>

                          <td>
                            {item.dealerMsisdn ??
                              "-"}
                          </td>

                          <td>
                            {item.dealerName ??
                              "-"}
                          </td>

                          <td>
                            {item.dealerType ??
                              "-"}
                          </td>

                          <td>
                            {item.dealerId ??
                              "-"}
                          </td>

                          <td>
                            {item.franchiseMsisdn ??
                              "-"}
                          </td>

                          <td>
                            {item.franchiseName ??
                              "-"}
                          </td>

                          <td>
                            {item.franchiseId ??
                              "-"}
                          </td>

                          <td>
                            {item.commissionType ??
                              "-"}
                          </td>

                          <td>
                            {item.allocationType ??
                              "-"}
                          </td>

                          <td>
                            {item.insertionDate ??
                              "-"}
                          </td>

                          <td>
                            {item.commissionAmount ??
                              "-"}
                          </td>

                          <td>
                            {item.tds ??
                              "-"}
                          </td>

                          <td>
                            {item.approvedDate ??
                              "-"}
                          </td>

                          <td>
                            {item.approvedUserName ??
                              "-"}
                          </td>

                          <td>
                            {item.approvedUserHrmsId ??
                              "-"}
                          </td>

                          <td>
                            {item.ssa ??
                              "-"}
                          </td>

                          <td>
                            {item.ssaName ??
                              "-"}
                          </td>

                          <td>
                            {item.circle ??
                              "-"}
                          </td>

                          <td>
                            {item.circleName ??
                              "-"}
                          </td>

                          <td>
                            {item.zone ??
                              "-"}
                          </td>

                          <td>
                            {item.status ??
                              "-"}
                          </td>

                          <td>
                            {item.statusCode ??
                              "-"}
                          </td>

                          <td>
                            {item.remarks ??
                              "-"}
                          </td>

                        </tr>
                      )
                    )}

                  </tbody>
                </table>

              </div>
            ) : (
              <div className="text-center m-3">
                No matching records found.
              </div>
            )}

            {/* ==================================================
                PAGINATION
            ================================================== */}

            <div className="pagination mt-3">

              <FontAwesomeIcon
                icon={
                  faAngleLeft
                }
                className={`arr ${
                  currentPage ===
                  1
                    ? "disabled"
                    : ""
                }`}
                onClick={() => {
                  if (
                    currentPage >
                    1
                  ) {
                    handlePageChange(
                      currentPage -
                        1
                    );
                  }
                }}
              />

              <span className="mx-2">
                Page{" "}
                {currentPage} of{" "}
                {totalPages}
              </span>

              <FontAwesomeIcon
                icon={
                  faAngleRight
                }
                className={`arr ${
                  currentPage ===
                  totalPages
                    ? "disabled"
                    : ""
                }`}
                onClick={() => {
                  if (
                    currentPage <
                    totalPages
                  ) {
                    handlePageChange(
                      currentPage +
                        1
                    );
                  }
                }}
              />

            </div>

          </div>
        )}

      </div>
    </>
  );
};

export default Franchiseaddbalance;

