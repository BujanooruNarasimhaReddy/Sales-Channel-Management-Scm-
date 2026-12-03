import React, { useEffect, useState } from "react";
import { getDataMigrationUrl } from "../../ConfigLoader";

const PostpaidCommissionReport = () => {
  const [DataMigrationUrl, setDataMigrationUrl] = useState("");
  const [apiMessage, setApiMessage] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [statusData, setStatusData] = useState([]);
  const [searched, setSearched] = useState(false);
  const [fromDateError, setFromDateError] = useState("");
  const [toDateError, setToDateError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showNoDataPopup, setShowNoDataPopup] = useState(false);
  const [noDataMessage, setNoDataMessage] = useState("");
  const [loadingFile, setLoadingFile] = useState(null);
  const [transactionData, setTransactionData] = useState(null);
  const [showTransactionPopup, setShowTransactionPopup] = useState(false);

  useEffect(() => {
    const fetchDataMigrationUrl = async () => {
      try {
        const url = await getDataMigrationUrl();
        console.log("Raw Postpaid Commission URL:", url);
        
        let cleanUrl = url.replace(/\/+$/, '');
        
        if (cleanUrl.includes('ctoupup')) {
          console.error("❌ URL contains typo: 'ctoupup' should be 'ctopup'");
          cleanUrl = cleanUrl.replace(/ctoupup/g, 'ctopup');
          console.log("✅ Fixed URL:", cleanUrl);
        }
        
        setDataMigrationUrl(cleanUrl);
        console.log("✅ Clean Postpaid Commission URL:", cleanUrl);
      } catch (error) {
        console.error("Error fetching Postpaid Commission URL:", error);
        setApiMessage("Failed to load configuration URL");
        setShowPopup(true);
      }
    };

    fetchDataMigrationUrl();
  }, []);

  const formatDate = (date) => {
    if (!date) return "";
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const formatDateTime = (dateTime) => {
    if (!dateTime) return "-";
    const date = new Date(dateTime);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const validateDates = () => {
    let isValid = true;
    setFromDateError("");
    setToDateError("");

    if (!fromDate) {
      setFromDateError("Please select From Date");
      isValid = false;
    }

    if (!toDate) {
      setToDateError("Please select To Date");
      isValid = false;
    }
    if (fromDate && toDate && new Date(fromDate) > new Date(toDate)) {
      setFromDateError("From Date cannot be greater than To Date");
      setToDateError("To Date cannot be less than From Date");
      isValid = false;
    }

    return isValid;
  };
  
  const processResponseData = (data) => {
    if (data.data === "NOT_FOUND" || data.data === null || data.data === undefined) {
      return { 
        validData: [], 
        message: data.message || "No data found for the selected date range." 
      };
    }
    if (Array.isArray(data.data)) {
      const validData = data.data.filter(item => item && Object.keys(item).length > 0);
      return {
        validData: validData,
        message: validData.length > 0 
          ? data.message || "Data fetched successfully" 
          : "No data found for the selected date range."
      };
    }
    if (typeof data.data === 'object' && data.data !== null) {
      const validData = Object.keys(data.data).length > 0 ? [data.data] : [];
      return {
        validData: validData,
        message: validData.length > 0 
          ? data.message || "Data fetched successfully" 
          : "No data found for the selected date range."
      };
    }
    return { 
      validData: [], 
      message: data.message || "No data found for the selected date range." 
    };
  };

  const fetchPostpaidCommissionStatus = async () => {
    setApiMessage("");
    setShowPopup(false);
    setShowNoDataPopup(false);
    
    if (!validateDates()) {
      setStatusData([]);
      setSearched(false);
      return;
    }

    if (!DataMigrationUrl) {
      setApiMessage("Configuration URL not loaded. Please try again.");
      setShowPopup(true);
      return;
    }

    const formattedFromDate = formatDate(fromDate);
    const formattedToDate = formatDate(toDate);

    setIsLoading(true);

    try {
      const username = localStorage.getItem("username");
      const cleanUsername = username ? username.replace(/"/g, "") : "";
      const baseUrl = DataMigrationUrl.replace(/\/+$/, '');
      const apiUrl = `${baseUrl}/ctopup-api-migration/bulk/postpaid-commission/status?fromDate=${formattedFromDate}&toDate=${formattedToDate}&username=${encodeURIComponent(cleanUsername)}`;
      console.log("API URL:", apiUrl);
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Response Status:", response.status);
      
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Response is not JSON format");
      }

      const data = await response.json();
      console.log("Postpaid Commission Status Response :", data);
      setSearched(true);
      const { validData, message } = processResponseData(data);
      if (response.status === 200 && data.status === 200 && validData.length > 0) {
        setStatusData(validData);
        setApiMessage(message);
        setShowPopup(false);
        setShowNoDataPopup(false);
      } else {
        setStatusData([]);
        let errorMsg = "";
        if (data.message) {
          errorMsg = data.message;
        } else if (data.data === "NOT_FOUND") {
          errorMsg = "No data found for the selected date range.";
        } else if (validData.length === 0) {
          errorMsg = "No data found for the selected date range.";
        } else {
          errorMsg = message || "Failed to fetch data";
        }
        setNoDataMessage(errorMsg);
        setShowNoDataPopup(true);
        setShowPopup(false);
      }
    } catch (error) {
      console.error("Postpaid Commission Status Error:", error);
      setStatusData([]);
      setSearched(true);
      
      let errorMsg = "";
      if (error.message === "Response is not JSON format") {
        errorMsg = "Server error: Invalid response format. Please check the API endpoint.";
      } else if (error.message.includes("HTTP error")) {
        errorMsg = `Server error: ${error.message}. Please try again later.`;
      } else {
        errorMsg = "Something went wrong. Please try again.";
      }
      
      setNoDataMessage(errorMsg);
      setShowNoDataPopup(true);
      setShowPopup(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Removed handleErrorFile function

  const handleTransactionDetails = async (batchId) => {
    if (!batchId) {
      setApiMessage("Batch ID is missing");
      setShowPopup(true);
      return;
    }

    setLoadingFile(`transaction-${batchId}`);
    try {
      const baseUrl = DataMigrationUrl.replace(/\/+$/, '');
      const apiUrl = `${baseUrl}/ctopup-api-migration/bulk/postpaid-commission/transaction-details/${batchId}`;
      console.log("Transaction Details API URL:", apiUrl);

      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Transaction Details Response Status:", response.status);

      const contentType = response.headers.get("content-type");
      
      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        console.log("Transaction Details Response Data:", data);
        
        if (response.status === 404 || data.status === 404) {
          setApiMessage(data.message || "No transaction details found");
          setShowPopup(true);
          return;
        }

        if (data.data && Array.isArray(data.data) && data.data.length > 0) {
          setTransactionData(data.data);
          setShowTransactionPopup(true);
          setApiMessage(`Found ${data.data.length} transaction records`);
        } else if (data.data && typeof data.data === 'object' && Object.keys(data.data).length > 0) {
          setTransactionData([data.data]);
          setShowTransactionPopup(true);
          setApiMessage("Transaction details found");
        } else if (data.data && typeof data.data === 'string') {
          try {
            const blob = new Blob([data.data], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `postpaid-transaction-details.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            setApiMessage("Transaction details downloaded successfully");
            setShowPopup(true);
          } catch (err) {
            setApiMessage(data.message || "No transaction details found");
            setShowPopup(true);
          }
        } else if (data.message) {
          setApiMessage(data.message);
          setShowPopup(true);
        } else {
          setApiMessage("No transaction details found");
          setShowPopup(true);
        }
      } else {
        const blob = await response.blob();
        if (blob.size === 0) {
          setApiMessage("No transaction details found");
          setShowPopup(true);
          return;
        }
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `postpaid-transaction-details.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        setApiMessage("Transaction details downloaded successfully");
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error fetching transaction details:", error);
      setApiMessage("Failed to fetch transaction details. Please try again.");
      setShowPopup(true);
    } finally {
      setLoadingFile(null);
    }
  };

  const handleOkPopup = () => {
    setShowPopup(false);
  };

  const handleNoDataOk = () => {
    setShowNoDataPopup(false);
    setNoDataMessage('');
    setSearched(false);
    setStatusData([]);
    setFromDate("");
    setToDate("");
    setFromDateError("");
    setToDateError("");
    setApiMessage("");
    setIsLoading(false);
  };

  const handleReset = () => {
    setFromDate("");
    setToDate("");
    setFromDateError("");
    setToDateError("");
    setStatusData([]);
    setSearched(false);
    setShowPopup(false);
    setShowNoDataPopup(false);
    setApiMessage("");
    setNoDataMessage("");
    setIsLoading(false);
    setLoadingFile(null);
    setTransactionData(null);
    setShowTransactionPopup(false);
  };

  const handleCloseTransactionPopup = () => {
    setShowTransactionPopup(false);
    setTransactionData(null);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="container-fluid px-0">
      <div className='heading-wallet mt-3 mb-3'>
        <h2 className="font-bold text-xl" style={{ color: '#02066F' }}>Postpaid Commission Report</h2>
      </div>

      <div className='card p-4 shadow-sm border-0' style={{ backgroundColor: 'lightgray', borderRadius: '8px' }}>
        <div className="row">
          {/* From Date */}
          <div className="col-md-4 mb-3">
            <label className='form-label font-medium text-sm d-block mb-1'>
              From Date <span style={{ color: '#fc692a' }}>*</span>
            </label>
            <input
              type="date"
              className="form-control"
              max={today}
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                setFromDateError("");
              }}
              disabled={isLoading}
              style={{
                borderColor: fromDateError ? '#fc692a' : '#ced4da'
              }}
            />
            {fromDateError && (
              <div style={{
                color: "#fc692a",
                marginTop: "6px",
                fontSize: "13px",
                fontWeight: "500"
              }}>
                {fromDateError}
              </div>
            )}
          </div>

          {/* To Date */}
          <div className="col-md-4 mb-3">
            <label className='form-label font-medium text-sm d-block mb-1'>
              To Date <span style={{ color: '#fc692a' }}>*</span>
            </label>
            <input
              type="date"
              className="form-control"
              max={today}
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                setToDateError("");
              }}
              disabled={isLoading}
              style={{
                borderColor: toDateError ? '#fc692a' : '#ced4da'
              }}
            />
            {toDateError && (
              <div style={{
                color: "#fc692a",
                marginTop: "6px",
                fontSize: "13px",
                fontWeight: "500"
              }}>
                {toDateError}
              </div>
            )}
          </div>
          
          <div className="col-md-4 mb-3 d-flex align-items-end">
            <button
              type="button"
              className='btn text-white me-2'
              style={{
                backgroundColor: isLoading ? '#fca67e' : '#fc692a',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                padding: '8px 30px',
                fontWeight: '500',
                border: 'none',
                borderRadius: '6px',
                transition: 'all 0.3s ease'
              }}
              onClick={fetchPostpaidCommissionStatus}
              disabled={isLoading}
            >
             Search
            </button>

            <button
              type="button"
              className='btn text-white'
              style={{
                backgroundColor: '#fc692a',
                padding: '8px 30px',
                fontWeight: '500',
                border: 'none',
                borderRadius: '6px',
                transition: 'all 0.3s ease'
              }}
              onClick={handleReset}
              disabled={isLoading}
            >
              Reset
            </button>
          </div>
        </div>

        {isLoading && (
          <div className="text-center mt-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {statusData.length > 0 && !isLoading && (
          <div
            className="mt-4"
            style={{
              overflow: 'auto',
              maxHeight: '550px',
              maxWidth: '100%',
              position: 'relative',
              border: '1px solid #dee2e6',
              borderRadius: '4px'
            }}
          >
            <table
              className="table table-bordered table-striped"
              style={{
                minWidth: '1480px',
                width: '100%',
                marginBottom: 0,
                fontSize: '13px'
              }}
            >
              <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
                <tr style={{ backgroundColor: '#212529' }}>
                  <th style={{
                    minWidth: '60px',
                    whiteSpace: 'nowrap',
                    backgroundColor: '#212529',
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    S.No
                  </th>
                  <th style={{
                    minWidth: '200px',
                    whiteSpace: 'nowrap',
                    backgroundColor: '#212529',
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    File Name
                  </th>
                  <th style={{ 
                    minWidth: '130px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Entity Type
                  </th>
                  <th style={{ 
                    minWidth: '130px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Operation Type
                  </th>
                  <th style={{ 
                    minWidth: '170px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Created At
                  </th>
                  <th style={{ 
                    minWidth: '170px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Completed At
                  </th>
                  <th style={{ 
                    minWidth: '130px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Uploaded By
                  </th>
                  <th style={{ 
                    minWidth: '120px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Total Records
                  </th>
                  <th style={{ 
                    minWidth: '120px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Success Count
                  </th>
                  <th style={{ 
                    minWidth: '115px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Failed Count
                  </th>
                  <th style={{ 
                    minWidth: '115px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Created Count
                  </th>
                  <th style={{ 
                    minWidth: '115px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Updated Count
                  </th>
                  <th style={{ 
                    minWidth: '115px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Not Found Count
                  </th>
                  <th style={{ 
                    minWidth: '120px', 
                    whiteSpace: 'nowrap', 
                    backgroundColor: '#212529', 
                    color: 'white',
                    padding: '8px 10px'
                  }}>
                    Status
                  </th>
                  <th style={{
                    minWidth: '140px',
                    whiteSpace: 'nowrap',
                    backgroundColor: '#212529',
                    color: 'white',
                    padding: '8px 10px',
                    textAlign: 'center'
                  }}>
                    Transaction Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {statusData.map((item, index) => (
                  <tr key={item.batchId || index}>
                    <td style={{
                      fontWeight: 'bold',
                      whiteSpace: 'nowrap',
                      padding: '8px 10px',
                      textAlign: 'center'
                    }}>
                      {index + 1}
                    </td>
                    <td style={{
                      whiteSpace: 'nowrap',
                      padding: '8px 10px'
                    }}>
                      {item.fileName || '-'}
                    </td>
                    <td style={{ whiteSpace: 'nowrap', padding: '8px 10px' }}>
                      {item.entityType || '-'}
                    </td>
                    <td style={{ whiteSpace: 'nowrap', padding: '8px 10px' }}>
                      {item.operationType || '-'}
                    </td>
                    <td style={{ whiteSpace: 'nowrap', padding: '8px 10px',textAlign: 'center',}}>
                      {formatDateTime(item.createdAt)}
                    </td>
                    <td style={{ whiteSpace: 'nowrap', padding: '8px 10px' }}>
                      {formatDateTime(item.completedAt)}
                    </td>
                    <td style={{ whiteSpace: 'nowrap', padding: '8px 10px' }}>
                      {item.uploadedBy || '-'}
                    </td>
                    <td style={{ whiteSpace: 'nowrap', textAlign: 'center', padding: '8px 10px' }}>
                      {item.totalRecords || 0}
                    </td>
                    <td style={{ 
                      color: 'green', 
                      fontWeight: 'bold', 
                      whiteSpace: 'nowrap', 
                      textAlign: 'center',
                      padding: '8px 10px'
                    }}>
                      {item.successCount || 0}
                    </td>
                    <td style={{ 
                      color: 'red', 
                      fontWeight: 'bold', 
                      whiteSpace: 'nowrap', 
                      textAlign: 'center',
                      padding: '8px 10px'
                    }}>
                      {item.failureCount || 0}
                    </td>
                    <td style={{
                      color: '#0d6efd',
                      fontWeight: 'bold',
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      padding: '8px 10px'
                    }}>
                      {item.createdCount || 0}
                    </td>
                    <td style={{
                      color: '#6f42c1',
                      fontWeight: 'bold',
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      padding: '8px 10px'
                    }}>
                      {item.updatedCount || 0}
                    </td>
                    <td style={{
                      color: '#fd7e14',
                      fontWeight: 'bold',
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      padding: '8px 10px'
                    }}>
                      {item.notFoundCount || 0}
                    </td>
                    <td style={{ whiteSpace: 'nowrap', padding: '8px 10px' }}>
                      <span className={`badge ${
                        item.status === 'SUCCESS' || item.status === 'COMPLETED' ? 'bg-success' :
                        item.status === 'FAILED' ? 'bg-danger' :
                        item.status === 'PROCESSING' || item.status === 'IN_PROGRESS' ? 'bg-warning' :
                        item.status === 'PENDING' ? 'bg-info' :
                        'bg-secondary'
                      }`}>
                        {item.status || 'N/A'}
                      </span>
                    </td>
                    <td style={{ 
                      whiteSpace: 'nowrap', 
                      textAlign: 'center', 
                      padding: '8px 10px' 
                    }}>
                      {item.batchId ? (
                        <a
                          href="#"
                          style={{
                            color: loadingFile === `transaction-${item.batchId}` ? '#999' : '#02066F',
                            textDecoration: 'underline',
                            cursor: loadingFile === `transaction-${item.batchId}` ? 'not-allowed' : 'pointer',
                            fontSize: '13px',
                            fontWeight: '500',
                            pointerEvents: loadingFile === `transaction-${item.batchId}` ? 'none' : 'auto'
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            handleTransactionDetails(item.batchId);
                          }}
                        >
                          {loadingFile === `transaction-${item.batchId}` ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                              Loading...
                            </>
                          ) : (
                            'Transaction Details'
                          )}
                        </a>
                      ) : (
                        <span style={{ color: '#999' }}>-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {searched && statusData.length === 0 && !isLoading && !showPopup && !showNoDataPopup && (
          <div className="text-center mt-4">
            <p style={{ color: '#666', fontSize: '16px' }}>No data found for the selected date range.</p>
          </div>
        )}
        
        {/* No Data Found Popup */}
        {showNoDataPopup && (
          <div className="popup-overlay">
            <div className="popup-container">
              <div className="popup-content" style={{
                boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
                border: '2px solid #fc692a',
                maxWidth: '380px',
                minWidth: '300px',
                width: '100%',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <p style={{ 
                  fontWeight: '600', 
                  marginBottom: '4px', 
                  fontSize: '15px', 
                  textAlign: 'center', 
                  color: 'black'
                }}>
                  No Data Found
                </p>
                <button
                  className='border-0 rounded text-white mt-2'
                  style={{ 
                    backgroundColor: '#fc692a', 
                    padding: '6px 30px', 
                    fontSize: '13px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={handleNoDataOk}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#e55a1e'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#fc692a'}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Success Popup */}
        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-container">
              <div className="popup-content" style={{
                boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
                border: '2px solid #fc692a',
                maxWidth: '380px',
                minWidth: '300px',
                width: '100%',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <p style={{ 
                  fontWeight: '600', 
                  marginBottom: '8px', 
                  fontSize: '15px', 
                  textAlign: 'center', 
                  color: '#333'
                }}>
                  {apiMessage || "No data found"}
                </p>
                <button
                  className='border-0 rounded text-white mt-2'
                  style={{
                    backgroundColor: '#fc692a',
                    padding: '6px 30px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onClick={handleOkPopup}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#e55a1e'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#fc692a'}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Transaction Details Popup */}
        {showTransactionPopup && transactionData && (
          <div className="popup-overlay">
            <div className="popup-container">
              <div className="popup-content" style={{
                boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
                border: '2px solid #02066F',
                maxWidth: '800px',
                minWidth: '300px',
                width: '90%',
                maxHeight: '80vh',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <h4 style={{ 
                  color: '#02066F', 
                  marginBottom: '15px',
                  borderBottom: '2px solid #fc692a',
                  paddingBottom: '10px'
                }}>
                  Transaction Details
                </h4>
                <div style={{ 
                  overflow: 'auto',
                  flex: 1,
                  marginBottom: '15px'
                }}>
                  <table className="table table-bordered table-striped" style={{ fontSize: '12px' }}>
                    <thead style={{ backgroundColor: '#02066F', color: 'white', position: 'sticky', top: 0 }}>
                      <tr>
                        {Object.keys(transactionData[0] || {}).map((key) => (
                          <th key={key} style={{ padding: '6px 8px', whiteSpace: 'nowrap' }}>
                            {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {transactionData.map((item, idx) => (
                        <tr key={idx}>
                          {Object.values(item).map((value, valIdx) => (
                            <td key={valIdx} style={{ padding: '6px 8px' }}>
                              {typeof value === 'object' ? JSON.stringify(value) : (value || '-')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  className='border-0 rounded text-white'
                  style={{
                    backgroundColor: '#fc692a',
                    padding: '8px 30px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    alignSelf: 'center'
                  }}
                  onClick={handleCloseTransactionPopup}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#e55a1e'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#fc692a'}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .heading-wallet h2 {
          color: #02066F;
          font-weight: 200;
        }

        .badge {
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 500;
        }

        .table td {
          vertical-align: middle;
        }

        .table th {
          font-size: 13px;
          font-weight: 600;
        }

        .form-control {
          height: 38px;
          font-size: 14px;
        }

        .form-control:focus {
          border-color: #fc692a;
          box-shadow: 0 0 0 0.2rem rgba(252, 105, 42, 0.25);
        }

        .btn {
          border-radius: 6px;
          transition: all 0.3s ease;
        }

        .btn:hover:not(:disabled) {
          opacity: 0.85;
          transform: translateY(-1px);
        }

        .btn:active:not(:disabled) {
          transform: translateY(0);
        }

        /* Link styles */
        a {
          transition: all 0.2s ease;
        }

        a:hover:not([style*="pointer-events: none"]) {
          opacity: 0.7;
        }

        /* Scrollbar styling */
        div[style*="overflow: auto"]::-webkit-scrollbar {
          width: 10px;
          height: 10px;
        }

        div[style*="overflow: auto"]::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 5px;
        }

        div[style*="overflow: auto"]::-webkit-scrollbar-thumb {
          background: #fc692a;
          border-radius: 5px;
        }

        div[style*="overflow: auto"]::-webkit-scrollbar-thumb:hover {
          background: #e05a1e;
        }

        /* Firefox scrollbar */
        div[style*="overflow: auto"] {
          scrollbar-width: thin;
          scrollbar-color: #fc692a #f1f1f1;
        }

        /* Popup styles */
        .popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          animation: fadeIn 0.3s ease-in;
        }

        .popup-container {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 100%;
          padding: 20px;
        }

        .popup-content {
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
          animation: slideIn 0.3s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideIn {
          from {
            transform: translateY(-30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .popup-content button:hover:not(:disabled) {
          opacity: 0.85;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(252, 105, 42, 0.3);
        }

        .popup-content button:active:not(:disabled) {
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .table th, .table td {
            font-size: 11px;
            padding: 6px 4px;
          }
          .popup-content {
            padding: 25px 20px;
            min-width: 280px;
          }
        }
      `}</style>
    </div>
  );
};

export default PostpaidCommissionReport;