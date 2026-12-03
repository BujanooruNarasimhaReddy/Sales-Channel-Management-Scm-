import { color } from "framer-motion";
import React from "react";

const Popup = ({ message, onClose }) => {
  return (
    <div style={styles.overlay}>
      <div style={styles.popup}>
    <p className="text-red">⚠️ User Already Login</p>
        <button onClick={onClose}>ok</button>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  popup: {
    background: "#fff",
    padding: "15px",
color:"red",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
    minWidth: "250px",
    textAlign: "center",
  },

};

export default Popup;
