import React, { useState, useEffect } from 'react';
import '../WalletManagement/Dealerstatus.css';
import { getDealerUrl, getbaseurlotp } from '../../ConfigLoader';

const Purgedealer = () => {
  const [baseurlotp, setBaseurlotp] = useState('');
  const [dealerUrl, setDealerUrl] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [otpMessage, setOtpMessage] = useState('');
  const [message, setMessage] = useState('');
  const [purgedealer, setPurgedealer] = useState('');
  const [showPopup1, setShowPopup1] = useState(false);
  const [showPopupAlert, setShowPopupAlert] = useState(false);
  const [showTable1, setShowTable1] = useState(false);
  const [tableData, setTableData] = useState('');
    const [Msisdn, setMsisdn] = useState('');
  
  const [walletTableData, setWalletTableData] = useState('');
  const [nameTableData, setNameTableData] = useState('');

  const username = localStorage.getItem('username')?.replace(/"/g, '');
  const msisdn = localStorage.getItem('mssdin')?.replace(/"/g, '');

  const maskedNumber = msisdn ? msisdn.slice(-4).padStart(msisdn.length, '*') : '';

  // Timer state
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    getbaseurlotp().then(setBaseurlotp).catch(console.error);
    getDealerUrl().then(setDealerUrl).catch(console.error);
  }, []);

  // Countdown Timer
  useEffect(() => {
    let interval;
    if (timerActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (seconds <= 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, seconds]);

  const handleMobileNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 13);
    setMobileNumber(value);
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    setOtp(value);
  };

  const fetchDealer = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
      `${dealerUrl}/ctopup-dealer-api/fetchDealerData?msisdn=${mobileNumber}`,
        { method: 'GET', headers: { 'Content-Type': 'application/json' } }
      );
      const data = await res.json();
      if (data.status === 200) {
        const dealerData = data.data.dealerData;
        setMsisdn(dealerData.dealerData.ctopupMsisdn)
        setTableData(dealerData.dealerData);
        setWalletTableData(dealerData.WalletData);
        setNameTableData(data.data);
       
        setShowTable1(true);
      } else {
        setPurgedealer(data.message);
        setShowPopup1(true);
          setShowTable1(false);
      }
    } catch (error) {
      console.error('Error fetching dealer data:', error);
    }
  };

  const handleMobileNumberSubmit = (e) => {
    e.preventDefault();
    setSeconds(60);
    setTimerActive(true);
    sendOtp();
    setOtp('');
    setOtpMessage('');
    setMessage('');
    setShowPopup(true);
    setShowPopupAlert(false);
  };

  const sendOtp = async () => {
    try {
      const res = await fetch(`${baseurlotp}/masterdata-db-api/sendOtp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          msisdn,
          operation: '10069',
          topic: 'Purgedealer',
        }),
      });
      const data = await res.json();
      if (data.status === 200) {
        setShowPopupAlert(false);
        setShowPopup(true);
        setTimerActive(true);
      } else {
        setShowPopup(false);
        setShowPopupAlert(false);
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
    }
  };

  const validateOtp = async () => {
    if (!otp) {
      setMessage('Otp is required');
      return;
    }
    try {
      const res = await fetch(
        `${baseurlotp}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${msisdn}`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' } }
      );
      const data = await res.json();
      if (data.status === 200) {
        setShowPopup(false);
        purgeDealer();
      } else {
        setOtp('');
        setOtpMessage(data.message);
      }
    } catch (error) {
      console.error('Error validating OTP:', error);
    }
  };

  const purgeDealer = async () => {
    try {
      const res = await fetch(
        `${dealerUrl}/ctopup-dealer-api/purgeDealer?msisdn=${mobileNumber}&username=${username}`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' } }
      );
      const data = await res.json();
      setPurgedealer(data.message);
      setShowPopup1(true);
    } catch (error) {
      console.error('Error purging dealer:', error);
      window.location.href = '/Purgedealer';
    }
  };

  const handleResendOtp = () => {
    setSeconds(60);
    setTimerActive(true);
    sendOtp();
    setOtp('');
    setOtpMessage('');
  };
    const handlePurge = () => {
 setShowPopupAlert(true);
    }

  return (
    <>
      <div className="heading-wallet mt-3">
        <h4>Purge Dealer</h4>
      </div>

      <form className="card me-3" onSubmit={fetchDealer} style={{ background: 'lightgray' }}>
        <div className="row m-2">
          <label className="form-label col-4">
            Dealer Mobile No <span style={{ color: '#fc692a' }}>*</span>
            <input
              className="form-input"
              type="tel"
              placeholder="Enter Dealer Number"
              required
              name="mobilenumber"
              onChange={handleMobileNumberChange}
              value={mobileNumber}
              disabled={showPopup || showPopup1 || showPopupAlert}
            />
          </label>
        </div>

        <div className="row m-2">
          <div className="col">
            <button
              className="border-0 rounded px-3 py-1 text-white m-2"
              type="submit"
              disabled={showPopup || showPopup1 || showPopupAlert}
            >
              Process
            </button>
            <button
              className="border-0 rounded px-3 py-1 text-white m-2"
              type="button"
              onClick={() => window.location.href = '/Purgedealer'}
              disabled={showPopup || showPopup1 || showPopupAlert}
            >
              Cancel
            </button>
          </div>
        </div>

        {showTable1 && (
          <div className="table-responsive scroll m-3">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Circle Name</th>
                  <th>CBP Balance</th>
                  <th>C-Topup Balance</th>
                  <th>Dealer ID</th>
                  <th>Dealer Name</th>
                  <th>SSA</th>
                  <th>Status</th>
                  <th>Type</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{nameTableData?.dealerCategory || '-'}</td>
                  <td>{nameTableData?.dealerCircle || '-'}</td>
                  <td>{walletTableData?.cbpBalance ?? '-'}</td>
                  <td>{walletTableData?.prepaidBalance || '-'}</td>
                  <td>{tableData?.dealerId || '-'}</td>
                  <td>{tableData?.firstName || '-'}</td>
                  <td>{nameTableData?.dealerSSA || '-'}</td>
                  <td>{nameTableData?.dealerStatus || '-'}</td>
                  <td>{nameTableData?.dealerType || '-'}</td>
                </tr>
              </tbody>
            </table>
            <center>
             <button
            className="border-0 rounded px-3 py-1 text-white m-2 -items-center mt-4"
            onClick={handlePurge}
              disabled={showPopup || showPopup1 || showPopupAlert}
            >
              Purge Dealer
            </button>
            </center>
          </div>
        )}
      </form>

      {/* OTP Popup */}
      {showPopup && (
        <div className="popup">
          <div className="popup-content p-2">
            <label className="form-label ms-3">
              Enter OTP received on {maskedNumber}
            </label>
            <input
              className="form-input w-100"
              type="tel"
              placeholder="Enter OTP"
              maxLength={8}
              onChange={handleOtpChange}
              value={otp}
            />
            <span style={{ color: '#fc692a' }}>{message}</span>

            <div className="d-flex justify-content-between align-items-center mt-1">
              <div className="timer m-1">
                {timerActive ? (
                  <>Time Remaining: {Math.floor(seconds / 60)}:{seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}</>
                ) : (
                  <span
                    style={{ textDecoration: 'underline', color: 'blue', cursor: 'pointer' }}
                    onClick={handleResendOtp}
                  >
                    Resend OTP
                  </span>
                )}
              </div>
              <span style={{ color: '#fc692a' }}>{otpMessage}</span>
            </div>

            <div className="d-flex justify-content-end mt-2">
              <button className="border-0 rounded text-white m-1" onClick={validateOtp}>
                Submit
              </button>
              <button
                className="border-0 rounded text-white m-1"
                onClick={() => window.location.href = '/Purgedealer'}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Final Result Popup */}
      {showPopup1 && (
        <div className="popup">
          <div className="popup-content d-flex justify-content-center align-items-center" style={{ border: '1px solid #fc692a' }}>
            <p>{purgedealer}</p>
            <button className="border-0 rounded text-white m-3" onClick={() => window.location.href = '/Purgedealer'}>
              OK
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Popup */}
      {showPopupAlert && (
        <div className="popup">
          <div className="popup-content d-flex flex-column align-items-center" style={{ border: '1px solid #fc692a' }}>
            <p>
             Once you purge the wallet {Msisdn} will become zero and the Number will be deleted from the system. Do you want to proceed            </p>
            <div>
              <button className="border-0 rounded text-white m-3" onClick={handleMobileNumberSubmit}>
                Continue
              </button>
              <button className="border-0 rounded text-white m-3" onClick={() => window.location.href = '/Purgedealer'}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Purgedealer;
