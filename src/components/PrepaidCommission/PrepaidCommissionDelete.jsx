import React, { useState, useRef, useEffect } from 'react';
import { getDataMigrationUrl, getbaseurlotp } from "../../ConfigLoader";

const PrepaidCommissionDelete = () => {
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState(null);
  const [errorFileUrl, setErrorFileUrl] = useState(null);
  const [validationError, setValidationError] = useState('');
  const [batchId, setBatchId] = useState(null);
  const fileInputRef = useRef(null);
  const [DataMigrationUrl, setDataMigrationUrl] = useState("");
  const [baseurlotp, setbaseurlotp] = useState("");
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpMessage, setOtpMessage] = useState('');
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const [otpError, setOtpError] = useState('');
  const [showResultPopup, setShowResultPopup] = useState(false);
  const [message, setMessage] = useState("");

  const username1 = localStorage.getItem("username");
  const username = username1 ? username1.replace(/"/g, "") : "";
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin ? usermsdin.replace(/"/g, '') : "";
  const mobileNumber = cleanedPhoneNumber;
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");

  const start = Date.now();
  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const migrationUrl = await getDataMigrationUrl();
        console.log("Raw Data Migration URL from config:", migrationUrl);
        
        let cleanUrl = migrationUrl.replace(/\/+$/, '');
        
        if (cleanUrl.includes('ctoupup')) {
          console.error("❌ URL contains typo: 'ctoupup' should be 'ctopup'");
          cleanUrl = cleanUrl.replace(/ctoupup/g, 'ctopup');
          console.log("✅ Fixed URL:", cleanUrl);
        }
        
        setDataMigrationUrl(cleanUrl);
        console.log("✅ Clean Data Migration URL:", cleanUrl);
        
        const otpUrl = await getbaseurlotp();
        console.log("OTP URL:", otpUrl);
        setbaseurlotp(otpUrl);
      } catch (error) {
        console.error("Error fetching URLs:", error);
        setValidationError("Failed to load configuration URLs");
      }
    };
    fetchUrls();
  }, []);
  
  useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        const millis = Date.now() - start;
        setSeconds(prevSeconds => prevSeconds - Math.floor(millis / 1000));
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      setTimerActive(false);
    }
  }, [timerActive, seconds, start]);
  
  const validateCSVContent = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target.result;
          const lines = text.split('\n').filter(line => line.trim() !== '');
          if (lines.length <= 1) {
            reject('CSV file contains only headers or is empty. Please provide data rows with both "denomination" and "circleId" values.');
            return;
          }
          const headers = lines[0].split(',').map(header => header.trim().toLowerCase());
          console.log("CSV Headers:", headers);
          const hasDenomination = headers.some(header => header.includes('denomination'));
          const hasCircleId = headers.some(header => header.includes('circleid') || header.includes('circle_id'));
          const errors = [];
          if (!hasDenomination) {
            errors.push('CSV file must contain a "denomination" column.');
          }
          
          if (!hasCircleId) {
            errors.push('CSV file must contain a "circleId" or "circle_id" column.');
          }
          
          if (errors.length > 0) {
            reject(errors.join(' '));
            return;
          }
          const denomIndex = headers.findIndex(h => h.includes('denomination'));
          const circleIndex = headers.findIndex(h => h.includes('circleid') || h.includes('circle_id'));
          let missingDenominationRows = [];
          let missingCircleIdRows = [];
          let hasDenominationData = false;
          let hasCircleIdData = false;
          for (let i = 1; i < lines.length; i++) {
            const columns = lines[i].split(',').map(col => col.trim());
            if (denomIndex !== -1) {
              const denomValue = columns[denomIndex] ? columns[denomIndex].trim() : '';
              if (denomValue === '' || denomValue === '0') {
                missingDenominationRows.push(i + 1); 
              } else {
                hasDenominationData = true;
              }
            }
            
            if (circleIndex !== -1) {
              const circleValue = columns[circleIndex] ? columns[circleIndex].trim() : '';
              if (circleValue === '' || circleValue === '0') {
                missingCircleIdRows.push(i + 1); 
              } else {
                hasCircleIdData = true;
              }
            }
          }
          const errorMessages = [];
          if (!hasDenominationData && !hasCircleIdData) {
            reject('Both "denomination" and "circleId" columns have no data. Please provide valid values in both columns.');
            return;
          }
          if (!hasDenominationData && missingDenominationRows.length > 0) {
            const rowList = missingDenominationRows.length > 5 
              ? missingDenominationRows.slice(0, 5).join(', ') + ` and ${missingDenominationRows.length - 5} more`
              : missingDenominationRows.join(', ');
            errorMessages.push(`No data found in "denomination" column for rows: ${rowList}. Please provide valid values.`);
          }
          
          if (!hasCircleIdData && missingCircleIdRows.length > 0) {
            const rowList = missingCircleIdRows.length > 5 
              ? missingCircleIdRows.slice(0, 5).join(', ') + ` and ${missingCircleIdRows.length - 5} more`
              : missingCircleIdRows.join(', ');
            errorMessages.push(`No data found in "circleId" column for rows: ${rowList}. Please provide valid values.`);
          }
          if (errorMessages.length > 0) {
            reject(errorMessages.join(' '));
            return;
          }
          resolve(true);
        } catch (error) {
          console.error("Error parsing CSV:", error);
          reject('Error parsing CSV file. Please ensure it\'s a valid CSV format.');
        }
      };
      
      reader.onerror = () => {
        reject('Error reading file. Please try again.');
      };
      
      reader.readAsText(file);
    });
  };

  const handleFileChange = (e) => {
    resetStatus();
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      console.log("Selected file:", {
        name: selectedFile.name,
        size: selectedFile.size,
        type: selectedFile.type
      });
      
      if (!selectedFile.name.toLowerCase().endsWith('.csv')) {
        setValidationError('Invalid file format. Please upload a .csv file.');
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }
      
      const maxSize = 10 * 1024 * 1024;
      if (selectedFile.size > maxSize) {
        setValidationError('File size exceeds 10MB limit.');
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }
      
      if (selectedFile.size === 0) {
        setValidationError('File is empty. Please select a valid CSV file.');
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }
      validateCSVContent(selectedFile)
        .then(() => {
          setFile(selectedFile);
          setValidationError('');
        })
        .catch((errorMsg) => {
          setValidationError(errorMsg);
          setFile(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
        });
    }
  };

  const resetStatus = () => {
    setSummary(null);
    setErrorFileUrl(null);
    setValidationError('');
    setOtpError('');
    setOtpMessage('');
    setBatchId(null);
    setMessage('');
  };

  const handleOtpChange = (e) => {
    const { value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  };

  const handleCloseOtpPopup = (event) => {
    if (event) {
      event.preventDefault();
    }
    if (otp !== '') {
      fetchValidateOtp();
      setOtpError('');
    } else {
      setOtpError('OTP is Required');
      setOtpMessage("");
    }
  };

  const handleCancelOtpPopup = () => {
    setFile(null);
    setOtp('');
    setShowOtpPopup(false);
    setOtpError('');
    setOtpMessage('');
    setValidationError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const ResendOtp = () => {
    setTimerActive(true);
    setSeconds(60);
    fetchSendOtp();
    setOtp("");
    setOtpMessage('');
    setOtpError("");
  };

  const fetchSendOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        msisdn: cleanedPhoneNumber, 
        operation: '10069', 
        topic: "PrepaidCommissionDelete" 
      })
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      if (data.status === 200) {
        setOtp('');
        setShowOtpPopup(true);
        setTimerActive(true);
        setSeconds(60);
      } else {
        setOtp('');
        setShowOtpPopup(false);
        setValidationError('Failed to send OTP. Please try again.');
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      setValidationError('Error sending OTP. Please try again.');
    }
  };

  const fetchValidateOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    };
    try {
      const response = await fetch(
        `${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${cleanedPhoneNumber}`,
        OPTIONS
      );
      const data = await response.json();
      setOtpMessage(data.message);
      if (data.status === 200) {
        setShowOtpPopup(false);
        setOtpMessage('');
        await uploadFile();
      } else {
        setOtp('');
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
      setOtpMessage('Error validating OTP. Please try again.');
    }
  };

  const uploadFile = async () => {
    setIsLoading(true);

    try {
      console.log("=== Uploading File for Deletion ===");
      console.log("File name:", file.name);
      console.log("File size:", file.size, "bytes");
      console.log("Uploaded By (username):", username);
      
      if (!DataMigrationUrl) {
        throw new Error("Data Migration URL is not configured");
      }
      
      const baseUrl = DataMigrationUrl.replace(/\/+$/, '');
      const apiUrl = `${baseUrl}/ctopup-api-migration/bulk/prepaid-commission/delete`;
      
      console.log("Full API URL:", apiUrl);

      const formData = new FormData();
      formData.append('file', file);
      formData.append('uploadedBy', username);

      console.log("Making request to:", apiUrl);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        body: formData,
      });

      console.log("Response status:", response.status);
      console.log("Response status text:", response.statusText);
      console.log("Response ok:", response.ok);

      let data;
      try {
        const responseText = await response.text();
        console.log("Raw response text:", responseText);
        data = JSON.parse(responseText);
        console.log("Parsed response data:", data);
      } catch (parseError) {
        console.error("Failed to parse response:", parseError);
        throw new Error(`Server returned invalid response. Status: ${response.status}`);
      }

      if (!response.ok) {
        if (data && data.errorFileUrl) {
          setErrorFileUrl(data.errorFileUrl);
        }
        throw new Error(`${data.message || 'Unknown error'}`);
      }

      if (data && data.batchId) {
        console.log("✅ Batch ID received:", data.batchId);
        setBatchId(data.batchId);
        const totalRecords = data.totalRecords || data.totalCount || 0;
        const successCount = data.successCount || data.successfulCount || 0;
        const failureCount = data.failureCount || data.failedCount || 0;
        const skippedCount = data.skippedCount || data.skipped || 0;
        if (data.errorFileUrl) {
          setErrorFileUrl(data.errorFileUrl);
        }
        
        setSummary({
          total: totalRecords,
          deleted: successCount,
          notAvailable: skippedCount,
          failed: failureCount,
          status: data.status || 'COMPLETED',
          message: data.message || 'File processed',
          batchId: data.batchId,
          errorFileDownloadHint: data.errorFileDownloadHint,
          topErrors: data.topErrors || []
        });
        
        let statusMessage = data.message || 'Deletion processed successfully.';
        if (data.status === 'PROCESSING') {
          statusMessage = `File accepted. ${totalRecords} row(s) queued for asynchronous processing.`;
        } else if (data.status === 'COMPLETED' && failureCount === 0) {
          statusMessage = `Deletion completed successfully! ${successCount} records deleted.`;
        } else if (data.status === 'COMPLETED' && failureCount > 0) {
          statusMessage = `Deletion completed with ${failureCount} error(s). Please check the error file.`;
        }
        setMessage(statusMessage);
        setShowResultPopup(true);
        
      } else {
        throw new Error('No batch ID received from server');
      }

    } catch (err) {
      console.error("=== Upload Error ===");
      console.error("Error message:", err.message);
      console.error("Full error:", err);
      const errorMsg = `Upload failed: ${err.message}`;
      setValidationError(errorMsg);
      setMessage(`Error: ${err.message}`);
      setShowResultPopup(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    if (!file) {
      setValidationError('Deletion CSV file is required.');
      return;
    }

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setValidationError('Please upload a valid CSV file.');
      return;
    }

    console.log("=== Starting Deletion Process ===");
    console.log("File:", file.name);
    console.log("Username:", username);
    console.log("Phone:", cleanedPhoneNumber);
    
    resetStatus();
    await fetchSendOtp();
  };

  const handleReset = () => {
    setFile(null);
    setValidationError('');
    setErrorFileUrl(null);
    setBatchId(null);
    setSummary(null);
    setMessage('');
    setOtp('');
    setOtpError('');
    setOtpMessage('');
    setShowOtpPopup(false);
    setShowResultPopup(false);
    setIsLoading(false);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleOkResultPopup = () => {
    setShowResultPopup(false);
    setFile(null);
    setValidationError('');
    setErrorFileUrl(null);
    setBatchId(null);
    setSummary(null);
    setMessage('');
    setOtp('');
    setOtpError('');
    setOtpMessage('');
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const downloadErrorFile = async () => {
    if (!errorFileUrl) return;
    
    try {
      const response = await fetch(errorFileUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `error_records_${batchId || 'unknown'}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Error downloading error file:", error);
      setValidationError("Error downloading error file. Please try again.");
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className='heading-wallet mt-3 mb-3'>
        <h2 className="font-bold text-xl" style={{ color: '#02066F' }}>Prepaid Commission Delete</h2>
      </div>

      <div className='card p-4 shadow-sm border-0' style={{ backgroundColor: 'lightgray', borderRadius: '8px' }}>
        <form onSubmit={handleDelete}>
          <div className='row mb-3'>
            <div className="col-md-6">
              <label className='form-label font-medium text-sm d-block mb-1'>
                Upload Deletion CSV File <span style={{ color: '#fc692a' }}>*</span>
              </label>
              <input
                ref={fileInputRef}
                className='form-control mt-1 text-sm block w-full bg-white'
                type="file"
                accept=".csv"
                disabled={showOtpPopup || showResultPopup || isLoading}
                onChange={handleFileChange}
              />
              {validationError && (
                <p style={{ color: "#fc692a", marginTop: "6px" }} className="text-sm font-medium">
                  {validationError}
                </p>
              )}
              {file && !validationError && (
                <p style={{ color: "green", marginTop: "6px" }} className="text-sm">
                  ✓ {file.name} ({(file.size / 1024).toFixed(2)} KB) selected
                </p>
              )}
              {isLoading && (
                <p style={{ color: "#02066F", marginTop: "6px" }} className="text-sm">
                  ⏳ Processing deletion, please wait...
                </p>
              )}
            </div>
          </div>

          <div className='row mt-4'>
            <div className='col'>
              <button
                className='border-0 rounded px-4 py-2 text-white font-medium me-2 shadow-sm'
                style={{
                  backgroundColor: '#fc692a',
                  cursor: (showOtpPopup || showResultPopup || isLoading) ? 'not-allowed' : 'pointer',
                  opacity: (showOtpPopup || showResultPopup || isLoading) ? 0.6 : 1
                }}
                type='submit'
                disabled={showOtpPopup || showResultPopup || isLoading}
              >
                {isLoading ? 'Processing...' : 'Delete'}
              </button>

              <button
                className='border-0 rounded px-4 py-2 text-white font-medium shadow-sm'
                style={{ backgroundColor: '#fc692a' }}
                onClick={handleReset}
                type='button'
                disabled={showOtpPopup || isLoading}
              >
                Reset
              </button>
            </div>
          </div>
        </form>
      </div>
      
      {showOtpPopup && (
        <div className="popup-overlay">
          <div className="popup-container">
            <div className="popup-content" style={{ 
              border: '2px solid #fc692a',
              maxWidth: '320px',
              minWidth: '280px',
              width: '100%',
              padding: '20px'
            }}>
              <label className="form-label d-block mb-2" style={{ fontSize: '13px', fontWeight: '500', color: '#333' }}>
                Enter OTP Received for {maskedNumber}
              </label>
              
              <input 
                className="form-input w-100"
                type="tel"
                placeholder="Enter OTP Number"
                required
                name="otp"
                maxLength={8}
                onChange={handleOtpChange}
                value={otp}
                style={{
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  padding: '8px 12px',
                  fontSize: '14px',
                  width: '100%',
                  marginBottom: '4px',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#fc692a'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
              
              {otpError && (
                <span style={{ color: "#fc692a", textAlign: 'center', display: 'block', fontSize: '12px', marginTop: '4px' }}>
                  {otpError}
                </span>
              )}
              
              <div className="d-flex justify-content-between align-items-center mt-2">
                <div className="timer" style={{ fontSize: '13px', color: '#555' }}>
                  {timerActive ? (
                    <>
                      Time Remaining: {Math.floor(seconds / 60)}:
                      {seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
                    </>
                  ) : seconds === 0 ? (
                    <span
                      style={{
                        textDecoration: "underline",
                        color: "#0066cc",
                        cursor: "pointer",
                        fontWeight: "500"
                      }}
                      onClick={ResendOtp}
                    >
                      Resend OTP
                    </span>
                  ) : (
                    <>Time Remaining: --:--</>
                  )}
                </div>
                {otpMessage && (
                  <span style={{ color: "#fc692a", textAlign: 'center', fontSize: '12px' }}>
                    {otpMessage}
                  </span>
                )}
              </div>
              
              <div className="d-flex justify-content-end mt-3" style={{ gap: '8px' }}>
                <button
                  className="border-0 rounded text-white"
                  style={{ 
                    backgroundColor: '#fc692a',
                    padding: '6px 20px',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: '500',
                    fontSize: '13px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={handleCloseOtpPopup}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#e55a1e'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#fc692a'}
                >
                  Submit
                </button>
                <button
                  className="border-0 rounded text-white"
                  style={{ 
                    backgroundColor: '#fc692a',
                    padding: '6px 20px',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: '500',
                    fontSize: '13px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={handleCancelOtpPopup}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#e55a1e'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#fc692a'}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {showResultPopup && (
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
              <p style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '14px', textAlign: 'center' }}>
                {message}
              </p>
              {summary && (
                <div className="count-data" style={{ 
                  textAlign: 'center',
                  width: '100%',
                  background: '#f8f9fa',
                  padding: '10px 15px',
                  borderRadius: '6px',
                  marginTop: '8px'
                }}>
                  <p style={{ margin: '3px 0', fontSize: '13px' }}>
                    <strong>Status:</strong> 
                    <span style={{ 
                      color: summary.status === 'COMPLETED' ? 'green' : 
                             summary.status === 'FAILED' ? 'red' : '#ff8c00',
                      fontWeight: 'bold',
                      marginLeft: '5px'
                    }}>
                      {summary.status || 'PROCESSING'}
                    </span>
                  </p>
                  <p style={{ margin: '3px 0', fontSize: '13px' }}>
                    <strong>Total Records:</strong> {summary.total || 0}
                  </p>
                  {summary.deleted > 0 && (
                    <p style={{ margin: '3px 0', fontSize: '13px', color: 'green' }}>
                      <strong>Deleted:</strong> {summary.deleted}
                    </p>
                  )}
                  {summary.notAvailable > 0 && (
                    <p style={{ margin: '3px 0', fontSize: '13px', color: 'orange' }}>
                      <strong>Not Available:</strong> {summary.notAvailable}
                    </p>
                  )}
                  {summary.failed > 0 && (
                    <p style={{ margin: '3px 0', fontSize: '13px', color: 'red' }}>
                      <strong>Failed:</strong> {summary.failed}
                    </p>
                  )}
                  {summary.failed > 0 && errorFileUrl && (
                    <div className='mt-2'>
                      <button 
                        onClick={downloadErrorFile}
                        className="text-danger font-semibold border-0 bg-transparent"
                        style={{ cursor: 'pointer', textDecoration: 'underline', fontSize: '12px' }}
                      >
                        ⚠️ Download Deletion Error Log File
                      </button>
                    </div>
                  )}
                  {summary.topErrors && summary.topErrors.length > 0 && (
                    <div className='mt-2' style={{ maxHeight: '80px', overflowY: 'auto' }}>
                      <p style={{ margin: '3px 0', fontWeight: 'bold', fontSize: '12px' }}>Top Errors:</p>
                      {summary.topErrors.map((error, index) => (
                        <p key={index} style={{ margin: '2px 0', color: 'red', fontSize: '11px' }}>
                          {error}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <button
                className='border-0 rounded text-white mt-3'
                style={{ 
                  backgroundColor: '#fc692a', 
                  padding: '6px 30px', 
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
                onClick={handleOkResultPopup}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#e55a1e'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#fc692a'}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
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

        .popup-content .form-input {
          border: 1px solid #ddd;
          border-radius: 6px;
          padding: 8px 12px;
          font-size: 14px;
          width: 100%;
        }

        .popup-content .form-input:focus {
          border-color: #fc692a;
          box-shadow: 0 0 0 0.2rem rgba(252, 105, 42, 0.25);
          outline: none;
        }

        .count-data {
          background: #f8f9fa;
          padding: 10px 15px;
          border-radius: 6px;
          margin-top: 8px;
          width: 100%;
        }

        .text-warning {
          color: #fc692a !important;
        }
      `}</style>
    </div>
  );
};

export default PrepaidCommissionDelete;