import React from 'react';

const SuccessPopup = ({ show, message, onOk }) => {
  if (!show) return null;

  return (
    <div className="popup">
      <div
        className="popup-content d-flex justify-content-center align-items-center"
        style={{
          boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
          border: '1px solid #fc692a',
        }}
      >
        <p>{message}</p>
        <button className="border-0 rounded text-white m-3" type="button" onClick={onOk}>
          OK
        </button>
      </div>
    </div>
  );
};

export default SuccessPopup;
