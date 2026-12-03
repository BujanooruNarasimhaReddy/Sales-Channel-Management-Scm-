import React, { useState, useEffect } from "react";
import { getDeffered } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";

function Generateinvoice() {
 
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
 const [differurl, setDifferurl] = useState("");
  // Fetch Base URL
  useEffect(() => {
    const fetchDealerUrl = async () => {
      try {
        const url = await getDeffered();
        setDifferurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchDealerUrl();
  }, []);

  // Submit Handler
  const handleButtonClick = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${differurl}/api/v1/invoices/${invoiceNumber}/generate`,
        {
          method: "POST",
        }
      );

      const deData = await response.json();

      console.log(deData);

      if (deData.status === 200) {
        setShowPopup(true);
        setInvoiceGenerated(deData.message);
      } else {
        setShowPopup(true);
        setInvoiceGenerated(deData.message);
      }
    } catch (error) {
      console.error("Error:", error);
      setShowPopup(true);
      setInvoiceGenerated("Something went wrong");
    }
  };

  // Input Change Handler
  const handleChange = (event) => {
    const { value } = event.target;

    // Allow only numbers
    // const processedValue = value.replace(/\D/g, "").slice(0, 15);

    setInvoiceNumber(value);
  };

  // Close Popup
  const handleClosePopup = () => {
    setShowPopup(false);
    setInvoiceGenerated("");
    setInvoiceNumber("");
  };

  return (
    <div className="container mt-4">
      <div className="head text-black">
        <h3>Generate Invoice</h3>
      </div>

      <div
        className="card me-3 p-3"
        style={{ backgroundColor: "lightgray" }}
      >
        <form className="m-2" onSubmit={handleButtonClick}>
          <label className="form-label m-4 p-1">
            Invoice Number
            <span style={{ color: "#FE7235" }}>*</span>
            <br />

            <input
              className="form-control w-100"
              type="text"
              name="invoiceNumber"
              value={invoiceNumber}
              placeholder="Enter Invoice Number"
              maxLength={15}
              onChange={handleChange}
              required
            />
          </label>

          <br />

          <button
            style={{ backgroundColor: "#FE7235" }}
            className="btn text-white my-3 ms-4"
            type="submit"
          >
            Generate
          </button>
        </form>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup">
          <div
            className="popup-content d-flex flex-column justify-content-center align-items-center p-4"
            style={{
              boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
              border: "1px solid #FE7235",
              backgroundColor: "#fff",
              borderRadius: "10px",
            }}
          >
            <p>{invoiceGenerated}</p>

            <button
              className="border-0 rounded text-white px-4 py-2"
              style={{ backgroundColor: "#FE7235" }}
              onClick={handleClosePopup}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Generateinvoice;