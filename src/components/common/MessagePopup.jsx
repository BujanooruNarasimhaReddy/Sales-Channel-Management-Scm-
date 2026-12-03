import React from "react";

const MessagePopup = ({ show, message, type = "success", onClose }) => {
  if (!show) return null;

  const borderColor = "#fc692a";

  return (
    <div
      style={{
        position: "fixed",
        top: "41%",
        left: "60%",
        transform: "translate(-50%, -50%)",
        background: "#fc692a",
        width: "400px",
        padding: "2px",
        borderRadius: "5px",
        textAlign: "center",
        zIndex: 1050,
      }}
    >
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          background: "#fff",
          padding: "10px",
          borderRadius: "5px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
          border: `1px solid ${borderColor}`,
        }}
      >
        <p style={{ marginTop: 0, marginBottom: "-1rem" }}>{message}</p>
        <button
          className="border-0 rounded text-white m-3"
          style={{
            padding: "2px",
            width: "100px",
            background: borderColor,
          }}
          type="button"
          onClick={onClose}
        >
          OK
        </button>
      </div>
    </div>
  );
};

export default MessagePopup;
