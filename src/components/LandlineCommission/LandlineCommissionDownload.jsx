import React, { useState, useEffect } from 'react';
import { getDataMigrationUrl, getbaseurlotp } from "../../ConfigLoader";

const LandlineCommissionDownload = () => {
  const [zones, setZones] = useState([]);
  const [circles, setCircles] = useState([]);
  const [selectedZone, setSelectedZone] = useState('');
  const [selectedCircle, setSelectedCircle] = useState('');
  const [isLoadingDropdowns, setIsLoadingDropdowns] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [zoneError, setZoneError] = useState('');
  const [circleError, setCircleError] = useState('');
  const [backendError, setBackendError] = useState('');
  const [DataMigrationUrl, setDataMigrationUrl] = useState("");
  const [baseurlotp, setbaseurlotp] = useState("");
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpMessage, setOtpMessage] = useState('');
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const [otpError, setOtpError] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [showResultPopup, setShowResultPopup] = useState(false);
  const [resultMessage, setResultMessage] = useState('');
  const [showNoDataPopup, setShowNoDataPopup] = useState(false);
  const [noDataMessage, setNoDataMessage] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [showPerformanceWarning, setShowPerformanceWarning] = useState(false);
  const [estimatedCircles, setEstimatedCircles] = useState(0);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [showTimeoutWarning, setShowTimeoutWarning] = useState(false);
  const [timeoutTimer, setTimeoutTimer] = useState(null);
  const [selectedZoneName, setSelectedZoneName] = useState('');

  const username1 = localStorage.getItem("username");
  const username = username1 ? username1.replace(/"/g, "") : "";
  const usermsdin = localStorage.getItem('mssdin');
  const cleanedPhoneNumber = usermsdin ? usermsdin.replace(/"/g, '') : "";
  const mobileNumber = cleanedPhoneNumber;
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");

  useEffect(() => {
    const fetchIpAddress = async () => {
      try {
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();
        setIpAddress(ipData.ip);
      } catch (error) {
        console.error('Failed to fetch IP address:', error);
        setIpAddress('0.0.0.0');
      }
    };
    fetchIpAddress();
  }, []);

  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const DataMigrationUrl = await getDataMigrationUrl();
        setDataMigrationUrl(DataMigrationUrl);

        const otpUrl = await getbaseurlotp();
        setbaseurlotp(otpUrl);
      } catch (error) {
        console.error("Error fetching URLs:", error);
      }
    };
    fetchUrls();
  }, []);

  useEffect(() => {
    if (timerActive && seconds > 0) {
      const timerId = setInterval(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timerId);
    } else if (seconds === 0) {
      setTimerActive(false);
    }
  }, [timerActive, seconds]);

  useEffect(() => {
    const fetchZones = async () => {
      if (!baseurlotp) return;

      setIsLoadingDropdowns(true);
      try {
        const response = await fetch(`${baseurlotp}/masterdata-db-api/zones`);
        const data = await response.json();
        if (data.statusCode === 2000 || data.status === 200) {
          setZones(data.data || []);
        } else {
          setBackendError('Failed to load zones from server.');
        }
      } catch (err) {
        console.error('Failed to load zones:', err);
        setBackendError('System error: Unable to retrieve operational Zones from server.');
      } finally {
        setIsLoadingDropdowns(false);
      }
    };

    fetchZones();
  }, [baseurlotp]);

  useEffect(() => {
    if (!selectedZone || !baseurlotp) {
      setCircles([]);
      return;
    }

    const fetchCirclesByZone = async () => {
      try {
        const response = await fetch(
          `${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${selectedZone}`
        );
        const data = await response.json();
        if (data.statusCode === 2000 || data.status === 200) {
          setCircles(data.data || []);
        } else {
          setCircles([]);
          setBackendError('Failed to load circles for selected zone.');
        }
      } catch (err) {
        console.error('Failed to load circles:', err);
        setCircles([]);
        setBackendError('System error: Unable to load regional Circles for the selected Zone.');
      }
    };

    fetchCirclesByZone();
  }, [selectedZone, baseurlotp]);

  useEffect(() => {
    if (selectedCircle === 'all' && selectedZone) {
      setEstimatedCircles(circles.length);
    } else {
      setEstimatedCircles(0);
    }
  }, [selectedCircle, selectedZone, circles]);

  const handleZoneChange = (e) => {
    const val = e.target.value;
    setSelectedZone(val);
    setSelectedCircle('');
    setCircles([]);
    setZoneError('');
    setEstimatedCircles(0);
    if (val) {
      const selectedZoneObj = zones.find(zone => {
        const zoneId = zone.zoneId || zone.id || zone;
        return String(zoneId) === String(val);
      });

      if (selectedZoneObj) {
        const zoneName = selectedZoneObj.zoneName || selectedZoneObj.name || val;
        setSelectedZoneName(zoneName);
        localStorage.setItem('selectedZoneName', JSON.stringify(zoneName));
      }
    } else {
      setSelectedZoneName('');
      localStorage.removeItem('selectedZoneName');
    }

    if (val) setZoneError('');
  };

  const handleCircleChange = (e) => {
    const val = e.target.value;
    setSelectedCircle(val);
    setCircleError('');
    if (val) setCircleError('');
  };

  const handleOtpChange = (e) => {
    const { value, type } = e.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      setOtp(processedValue);
    }
  };

  const handleCloseOtpPopup = () => {
    if (otp !== '') {
      validateOtp();
      setOtpError('');
    } else {
      setOtpError('OTP is Required');
      setOtpMessage("");
    }
  };

  const handleCancelOtpPopup = () => {
    setShowOtpPopup(false);
    setOtp('');
    setOtpError('');
    setOtpMessage('');
    setOtppop(false);
    setIsDownloading(false);
    clearTimeout(timeoutTimer);
    setShowTimeoutWarning(false);
  };

  const ResendOtp = () => {
    setTimerActive(true);
    setSeconds(60);
    sendOtp();
    setOtp("");
    setOtppop(false);
    setOtpMessage('');
    setOtpError("");
  };

  const sendOtp = async () => {
    const OPTIONS = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        msisdn: cleanedPhoneNumber,
        operation: '10069',
        topic: "LandlineCommissionDownload"
      })
    };
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, OPTIONS);
      const data = await response.json();
      if (data.status === 200 || data.statusCode === 2000) {
        setOtp('');
        setShowOtpPopup(true);
        setTimerActive(true);
        setSeconds(60);
        setOtpMessage('');
      } else {
        setOtp('');
        setShowOtpPopup(false);
        setBackendError(data.message || 'Failed to send OTP. Please try again.');
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      setBackendError('Error sending OTP. Please try again.');
    }
  };

  const validateOtp = async () => {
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

      if (data.status === 200 || data.statusCode === 2000) {
        setShowOtpPopup(false);
        setOtpMessage('');
        setIsDownloading(true);
        await downloadFile();
      } else {
        setOtp('');
        setOtppop(true);
        setOtpMessage(data.message || 'Invalid OTP. Please try again.');
        setOtpError(data.message || 'Invalid OTP');
      }
    } catch (error) {
      console.error("Error validating OTP:", error);
      setOtpMessage('Error validating OTP. Please try again.');
    }
  };

  const handleDownload = async (e) => {
    e.preventDefault();
    let hasValidationError = false;
    setZoneError('');
    setCircleError('');
    setBackendError('');
    setShowNoDataPopup(false);
    setShowPerformanceWarning(false);

    if (!selectedZone) {
      setZoneError('Please select a Zone');
      hasValidationError = true;
    }
    if (!selectedCircle) {
      setCircleError('Please select a Circle');
      hasValidationError = true;
    }

    if (hasValidationError) {
      const formElement = document.querySelector('.card');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (selectedCircle === 'all') {
      setShowPerformanceWarning(true);
      return;
    }
    // No setIsDownloading here — spinner appears only after OTP validation
    await sendOtp();
  };

  const handlePerformanceConfirm = async () => {
    setShowPerformanceWarning(false);
    setShowTimeoutWarning(false);
    await sendOtp();
  };

  const handlePerformanceCancel = () => {
    setShowPerformanceWarning(false);
    setSelectedZone('');
    setSelectedCircle('');
    setCircles([]);
    setZoneError('');
    setCircleError('');
    setBackendError('');
    setEstimatedCircles(0);
    setSelectedZoneName('');
    setIsDownloading(false);
    setShowTimeoutWarning(false);
    clearTimeout(timeoutTimer);
    localStorage.removeItem('selectedZoneName');
  };

  const downloadFile = async () => {
    setDownloadProgress(0);

    const storedZoneName = localStorage.getItem('selectedZoneName');
    let zoneName = selectedZoneName;

    if (storedZoneName) {
      try {
        zoneName = JSON.parse(storedZoneName);
      } catch (e) {
        zoneName = storedZoneName;
      }
    }
    if (!zoneName && selectedZone) {
      const zoneObj = zones.find(z => {
        const zoneId = z.zoneId || z.id || z;
        return String(zoneId) === String(selectedZone);
      });
      if (zoneObj) {
        zoneName = zoneObj.zoneName || zoneObj.name || selectedZone;
        setSelectedZoneName(zoneName);
        localStorage.setItem('selectedZoneName', JSON.stringify(zoneName));
      }
    }

    let circleName = '';
    if (selectedCircle !== 'all') {
      const circleObj = circles.find(c => {
        const circleId = c.circleId || c.id || c;
        return String(circleId) === String(selectedCircle);
      });
      if (circleObj) {
        circleName = circleObj.circleName || circleObj.name || selectedCircle;
      }
    }

    try {
      const requestedBy = localStorage.getItem("username") || "";
      const cleanRequestedBy = requestedBy.replace(/"/g, "");
      let filterType, filterValue;

      if (selectedCircle === 'all') {
        filterType = "ALL";
        filterValue = selectedZone;
      } else {
        filterType = "CIRCLE";
        filterValue = selectedCircle;
      }

      const requestBody = {
        requestedBy: cleanRequestedBy,
        filterType: filterType,
        filterValue: filterValue,
        ipAddress: ipAddress,
        isZoneWise: filterType === "ALL",
        circleCount: filterType === "ALL" ? circles.length : 1
      };

      const apiUrl = `${DataMigrationUrl}/ctopup-api-migration/bulk/landline-commission/download`;

      console.log('Downloading from:', apiUrl);
      console.log('Request Body:', requestBody);

      const progressInterval = setInterval(() => {
        setDownloadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 1000);

      const timer = setTimeout(() => {
        setShowTimeoutWarning(true);
      }, 30000);
      setTimeoutTimer(timer);

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        },
        body: JSON.stringify(requestBody)
      });

      clearInterval(progressInterval);
      clearTimeout(timeoutTimer);
      setShowTimeoutWarning(false);

      if (response.status === 404) {
        setNoDataMessage('No data found for the selected criteria.');
        setShowNoDataPopup(true);
        setIsDownloading(false);
        setDownloadProgress(0);
        return;
      }

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Download error response:', errorText);
        throw new Error(`Download failed with status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const jsonData = await response.json();
        console.error('API Error:', jsonData);
        if (jsonData.message && jsonData.message.toLowerCase().includes('no data')) {
          setNoDataMessage(jsonData.message || 'No data found.');
          setShowNoDataPopup(true);
          setIsDownloading(false);
          setDownloadProgress(0);
          return;
        }
        throw new Error(jsonData.message || 'API returned an error');
      }

      setDownloadProgress(100);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);

      const contentDisposition = response.headers.get('content-disposition');
      let filename = `Landline_Commission_${selectedZone}_${selectedCircle}.csv`;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1].replace(/['"]/g, '');
        }
      }

      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      const displayZoneName = zoneName || selectedZone || 'Selected';
      let message = '';

      if (filterType === "ALL") {
        message = `Landline Commission data for all circles under ${displayZoneName} Zone has been downloaded successfully.`;
      } else {
        const displayCircleName = circleName || selectedCircle || 'Selected';
        message = `Landline Commission data for ${displayCircleName} under ${displayZoneName} Zone has been downloaded successfully.`;
      }

      setResultMessage(message);
      setShowResultPopup(true);
      setDownloadProgress(0);

    } catch (err) {
      clearTimeout(timeoutTimer);
      setShowTimeoutWarning(false);
      console.error('Download error:', err);
      setDownloadProgress(0);

      if (err.message && err.message.toLowerCase().includes('no data')) {
        setNoDataMessage(err.message || 'No data found.');
        setShowNoDataPopup(true);
      } else {
        setBackendError(err.message || 'An unexpected server error occurred during data generation.');
      }
    } finally {
      setIsDownloading(false);
    }
  };

  const handleReset = () => {
    setSelectedZone('');
    setSelectedCircle('');
    setCircles([]);
    setZoneError('');
    setCircleError('');
    setBackendError('');
    setShowOtpPopup(false);
    setShowResultPopup(false);
    setShowNoDataPopup(false);
    setNoDataMessage('');
    setOtp('');
    setIsDownloading(false);
    setOtppop(false);
    setOtpMessage('');
    setOtpError('');
    setShowPerformanceWarning(false);
    setDownloadProgress(0);
    setEstimatedCircles(0);
    setShowTimeoutWarning(false);
    setSelectedZoneName('');
    localStorage.removeItem('selectedZoneName');
    clearTimeout(timeoutTimer);
  };

  const handleOkResultPopup = () => {
    setShowResultPopup(false);
    handleReset();
  };

  const handleNoDataOk = () => {
    setShowNoDataPopup(false);
    setNoDataMessage('');
    setSelectedZone('');
    setSelectedCircle('');
    setCircles([]);
    setZoneError('');
    setCircleError('');
    setBackendError('');
    setIsDownloading(false);
    setDownloadProgress(0);
    setShowTimeoutWarning(false);
    setSelectedZoneName('');
    localStorage.removeItem('selectedZoneName');
    clearTimeout(timeoutTimer);
  };

  const getCircleName = (circle) => {
    return circle.circleName || circle.name || circle;
  };

  const getCircleId = (circle) => {
    return circle.circleId || circle.id || circle;
  };
  const getDisplayZoneName = () => {
    const storedName = localStorage.getItem('selectedZoneName');
    let name = '';
    if (storedName) {
      try {
        name = JSON.parse(storedName);
      } catch (e) {
        name = storedName;
      }
    } else {
      name = selectedZoneName || selectedZone || 'Selected';
    }

    if (typeof name === 'string' && name.length > 0) {
      return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    }
    return name;
  };

  return (
    <div className="container-fluid px-0">
      <div className='heading-wallet mt-3 mb-3'>
        <h2 className="font-bold text-xl" style={{ color: '#02066F' }}>Landline Commission Download</h2>
      </div>

      <div className='card p-4 shadow-sm border-0' style={{ backgroundColor: 'lightgray', borderRadius: '8px' }}>
        <form onSubmit={handleDownload}>
          {backendError && (
            <div className="alert alert-danger p-3 mb-3 text-sm font-medium border border-red-300 rounded" style={{ backgroundColor: '#fff3f3', color: '#d9534f' }}>
              {backendError}
            </div>
          )}

          <div className='row mb-3'>
            <div className="col-md-4">
              <label className='form-label font-medium text-sm d-block mb-1'>
                Zone <span style={{ color: '#fc692a' }}>*</span>
              </label>
              <select
                value={selectedZone}
                onChange={handleZoneChange}
                disabled={isLoadingDropdowns || isDownloading || showOtpPopup}
                className={`form-select mt-1 block w-full bg-white text-sm ${zoneError ? 'border border-danger' : ''}`}
                style={zoneError ? { borderColor: '#fc692a' } : {}}
              >
                <option value="">--Select Zone--</option>
                {zones.map((zone) => (
                  <option key={zone.zoneId || zone.id || zone} value={zone.zoneId || zone.id || zone}>
                    {zone.zoneName || zone.name || zone}
                  </option>
                ))}
              </select>
              {zoneError && (
                <p style={{ color: "#fc692a", marginTop: "4px" }} className="text-xs font-semibold">
                  {zoneError}
                </p>
              )}
            </div>
            <div className="col-md-4">
              <label className='form-label font-medium text-sm d-block mb-1'>
                Circle <span style={{ color: '#fc692a' }}>*</span>
              </label>
              <select
                value={selectedCircle}
                onChange={handleCircleChange}
                disabled={!selectedZone || isDownloading || showOtpPopup}
                className={`form-select mt-1 block w-full bg-white text-sm ${circleError ? 'border border-danger' : ''}`}
                style={circleError ? { borderColor: '#fc692a' } : {}}
              >
                <option value="">--Select Circle--</option>
                <option value="all">All Circles</option>
                {circles.map((circle) => (
                  <option key={getCircleId(circle)} value={getCircleId(circle)}>
                    {getCircleName(circle)}
                  </option>
                ))}
              </select>
              {circleError && (
                <p style={{ color: "#fc692a", marginTop: "4px" }} className="text-xs font-semibold">
                  {circleError}
                </p>
              )}
            </div>
          </div>
          <div className='row mt-4'>
            <div className='col'>
              <button
                className='border-0 rounded px-4 py-2 text-white font-medium me-2 shadow-sm'
                style={{
                  backgroundColor: (isDownloading || showOtpPopup) ? '#fca67e' : '#fc692a',
                  cursor: (isDownloading || showOtpPopup) ? 'not-allowed' : 'pointer'
                }}
                type='submit'
                disabled={isDownloading || showOtpPopup}
              >
                Download CSV
              </button>

              <button
                className='border-0 rounded px-4 py-2 text-white font-medium shadow-sm'
                style={{ backgroundColor: '#fc692a' }}
                onClick={handleReset}
                type='button'
                disabled={isDownloading}
              >
                Reset
              </button>
              {isDownloading && (
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  marginLeft: '16px',
                  gap: '10px',
                  verticalAlign: 'middle'
                }}>
                  <div style={{
                    width: '22px',
                    height: '22px',
                    border: '3px solid #f0f0f0',
                    borderTop: '3px solid #fc692a',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }} />
                  <span style={{ fontSize: '13px', color: '#555' }}>
                    {selectedCircle === 'all'
                      ? `Processing ${estimatedCircles} circles...`
                      : 'Processing...'}
                    {downloadProgress > 0 && ` (${downloadProgress}%)`}
                  </span>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>

      {showPerformanceWarning && (
        <div className="popup-overlay">
          <div className="popup-container">
            <div className="popup-content" style={{
              boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
              border: '2px solid #fc692a',
              maxWidth: '420px',
              minWidth: '320px',
              width: '100%',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                <h4 style={{ color: '#fc692a', marginBottom: '12px' }}>All Circles Selected</h4>
                <p style={{ fontSize: '14px', color: '#333', lineHeight: '1.5' }}>
                  Note: You have selected <strong>{getDisplayZoneName()}</strong> Zone.
                  The download will process data for all circles under the <strong>{getDisplayZoneName()}</strong> Zone,
                  so it may take some time.
                </p>
                <p style={{ fontSize: '13px', color: '#666', marginTop: '8px' }}>
                  <strong>{estimatedCircles}</strong> circles will be processed.
                  {estimatedCircles > 10 && ' This may take several minutes.'}
                </p>
                <p style={{ fontSize: '13px', color: '#888', marginTop: '8px' }}>
                  Do you want to continue with the download?
                </p>
              </div>
              <div className="d-flex justify-content-center" style={{ gap: '12px' }}>
                <button
                  className='border-0 rounded text-white'
                  style={{
                    backgroundColor: '#fc692a',
                    padding: '8px 30px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={handlePerformanceConfirm}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#e55a1e'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#fc692a'}
                >
                  Continue
                </button>
                <button
                  className='border-0 rounded text-white'
                  style={{
                    backgroundColor: '#fc692a',
                    padding: '8px 30px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={handlePerformanceCancel}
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
                {otppop && (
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
              <p style={{
                fontWeight: 'bold',
                marginBottom: '4px',
                fontSize: '14px',
                textAlign: 'center',
                color: 'black'
              }}>
                Download Completed Successfully
              </p>
              <p style={{
                fontSize: '13px',
                textAlign: 'center',
                color: '#555',
                marginTop: '4px'
              }}>
                {resultMessage}
              </p>
              <button
                className='border-0 rounded text-white mt-3'
                style={{
                  backgroundColor: '#fc692a',
                  padding: '6px 30px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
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

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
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
      `}</style>
    </div>
  );
};

export default LandlineCommissionDownload;