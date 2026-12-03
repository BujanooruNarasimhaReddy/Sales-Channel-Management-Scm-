import React, { useState, useEffect } from 'react';

const OTPModal = ({
  show,
  onClose,
  onSubmit,
  otp,
  onOtpChange,
  message,
  otpMessage,
  showResend,
  timerActive,
  seconds,
  maskedNumber,
}) => {
  const [localOtp, setLocalOtp] = useState(otp);

  useEffect(() => {
    setLocalOtp(otp);
  }, [otp, show]);

  if (!show) return null;

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 8);
    setLocalOtp(value);
    onOtpChange(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(localOtp);
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="popup">
      <div className="popup-content p-2">
        <label className="form-label d-flex align-items-center ms-3">
          Enter Otp Received for the {maskedNumber}
        </label>
        <form onSubmit={handleSubmit}>
          <input
            className="form-input w-100"
            type="tel"
            placeholder="Enter Otp Number"
            required
            maxLength={8}
            value={localOtp}
            onChange={handleOtpChange}
          />
          <span style={{ color: '#fc692a', textAlign: 'center' }}>{message}</span>
          <div className="d-flex justify-content-between align-items-center mt-1">
            {timerActive ? (
              <div className="timer m-1">Time Remaining: {formatTime(seconds)}</div>
            ) : (
              <span
                style={{ textDecoration: 'underline', color: 'blue', cursor: 'pointer' }}
                onClick={showResend}
              >
                Resend OTP
              </span>
            )}
            {otpMessage && (
              <span style={{ color: '#fc692a', textAlign: 'center' }}>{otpMessage}</span>
            )}
          </div>
          <div className="d-flex justify-content-end mt-2">
            <button className="border-0 rounded text-white m-1" type="submit">
              Submit
            </button>
            <button
              className="border-0 rounded text-white m-1"
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OTPModal;
