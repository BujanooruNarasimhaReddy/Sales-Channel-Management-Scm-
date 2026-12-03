import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
// import Baseurl, { DealerUrl } from '../Baseurl';
import { getDealerUrl } from "../../ConfigLoader";
import MessagePopup from "../common/MessagePopup";
const Dealertree = () => {
  const [DealerUrl, setDealerurl] = useState("");
  useEffect(() => {
    const fetchDealerUrl = async () => {
      try {
        const url = await getDealerUrl();
        setDealerurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchDealerUrl();
  }, []);

  const username1 = localStorage.getItem("username");
  const username = username1.replace(/"/g, "");
  const [msisdn, setMsisdn] = useState("");
  const [DealerTree, setDealerTree] = useState([]);
  const [DealerTreeDetails, setDealerTreeDetails] = useState("");
  const [showPopupNotf, setShowPopupNotf] = useState(false);
  const [showbuttons, setShowbuttons] = useState(false);
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");

  const Username = localStorage.getItem("username");
  const USERNAME = Username.replace(/"/g, "");

  localStorage.getItem("user");
  const handleChange = (event) => {
    const { value, type } = event.target;
    let processedValue = value;

    if (type === "tel") {
      processedValue = value.replace(/\D/g, ""); // Remove non-digit characters
      processedValue = processedValue.slice(0, 10); // Limit length to 15 characters
    }

    setMsisdn(processedValue); // Directly set the processedValue as a string
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const OPTIONS = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };

    try {
      const response = await fetch(
        `${DealerUrl}/ctopup-dealer-api/dealerList?msisdn=${msisdn}&username=${USERNAME}`,
        OPTIONS,
      );
      const data1 = await response.json();
      setDealerTreeDetails(data1.message);
      console.log(DealerTreeDetails);
      if (data1.status === 200) {
        setDealerTree(data1.data);
        setShowbuttons(true);
        // exportToCSV(data1.data, 'Dealer Hierarchy.csv');
        setShowPopupNotf(true);
      } else {
        setShowbuttons(false);
        setMsisdn("");
        setShowPopupNotf(true);
        console.log("Failed to fetch dealer data");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const exportToCSV = (data, fileName = "ExportedData.csv") => {
    if (!Array.isArray(data) || data.length === 0) {
      setAlertPopupMsg("No data to export.");
      setAlertPopupType("warning");
      setShowAlertPopup(true);
      return;
    }

    // Dynamically extract headers from the first object
    const headers = Object.keys(data[0]);
    const csvRows = [];

    // Push headers
    csvRows.push(headers.join(","));

    // Push data rows
    data.forEach((item, index) => {
      const row = headers.map((header) => {
        const cell = item[header] !== undefined ? item[header] : "";
        return `"${String(cell).replace(/"/g, '""')}"`; // Escape quotes
      });
      csvRows.push(row.join(","));
    });

    // Create CSV content
    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

    // Trigger download
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportToPDF = (data, fileName = "ExportedData.pdf") => {
    if (!Array.isArray(data) || data.length === 0) {
      setAlertPopupMsg("No data to export.");
      setAlertPopupType("warning");
      setShowAlertPopup(true);
      return;
    }

    // Dynamically extract headers from the first object
    const headers = Object.keys(data[0]);

    // Format rows
    const rows = data.map((item, index) =>
      headers.map((header) => item[header] || ""),
    );

    // Create PDF in landscape mode
    const doc = new jsPDF("landscape");

    // Add title
    doc.text(fileName.replace(".pdf", ""), 14, 10);

    // Generate table
    doc.autoTable({
      head: [headers],
      body: rows,
      startY: 20,
      styles: {
        fontSize: 8,
        lineColor: [0, 0, 0],
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: [252, 105, 42],
        textColor: [255, 255, 255],
        lineColor: [0, 0, 0],
        lineWidth: 0.2,
      },
      tableWidth: "auto",
    });

    // Save the PDF
    doc.save(fileName);
  };

  const handleClosePopuppdf = () => {
    setShowPopupNotf(false);
    setShowbuttons(false);
    setMsisdn("");
    // Use DealerTree (array from API response) for export
    if (DealerTree && Array.isArray(DealerTree) && DealerTree.length > 0) {
      // exportToCSV(DealerTree, 'Dealer Hierarchy.csv');
      exportToPDF(DealerTree, "Dealer Hierarchy.pdf");
    } else {
      setAlertPopupMsg("No dealer data available for export.");
      setAlertPopupType("warning");
      setShowAlertPopup(true);
    }
  };
  const handleokPopup = () => {
    // setShowbuttons(true);
    setShowPopupNotf(false);
    // setMsisdn("");
  };
  const handleClosePopup1 = () => {
    setShowPopupNotf(false);
    setShowbuttons(false);
    setMsisdn("");
    // Use DealerTree (array from API response) for export
    if (DealerTree && Array.isArray(DealerTree) && DealerTree.length > 0) {
      exportToCSV(DealerTree, "Dealer Hierarchy.csv");
      setShowbuttons(false);
      // exportToPDF(DealerTree, 'Dealer Hierarchy.pdf');
    } else {
      setAlertPopupMsg("No dealer data available for export.");
      setAlertPopupType("warning");
      setShowAlertPopup(true);
      setShowbuttons(false);
    }
  };
  return (
    <div className="container">
      <div className="head text-black mt-3">
        <h5>DEALER TREE VIEW</h5>
      </div>
      <div className="card me-3" style={{ background: "lightgray" }}>
        <form onSubmit={handleSubmit}>
          <div className="m-3 d-flex">
            <label>
              Msisdn
              <input
                type="tel"
                className="form-input"
                name="msisdn"
                disabled={showPopupNotf}
                required
                value={msisdn}
                onChange={handleChange}
                placeholder="Enter Msisdn"
              />
            </label>

            <button
              style={{
                backgroundColor: "#FE7235",
                height: "10%",
                marginTop: "24px", // ✅ Use camelCase for inline styles
              }}
              className="button btn text-white my-2 mt-4 me-4"
              type="submit"
              disabled={showPopupNotf}
            >
              Download
            </button>

            {showbuttons && (
              <div className="d-flex ms-5 mt-2">
                <button
                  className="border-0 rounded text-white m-3 ms-5 me-0 p-1 "
                  disabled={showPopupNotf}
                  onClick={handleClosePopup1}
                >
                  Export to CSV
                </button>
                                     {" "}
                <button
                  className="border-0 rounded text-white m-3 ms-0 p-2 "
                  disabled={showPopupNotf}
                  onClick={handleClosePopuppdf}
                >
                  {" "}
                  Export to Pdf
                </button>
                                  {" "}
              </div>
            )}
          </div>

          {showPopupNotf && (
            <div className="popup ">
              <div
                className="popup-content  d-flex justify-content-center align-items-center"
                style={{
                  boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #FE7235",
                }}
              >
                <p>{DealerTreeDetails}</p>

                <button
                  className="border-0 rounded text-white m-3 "
                  onClick={handleokPopup}
                >
                  Ok
                </button>
              </div>
            </div>
          )}
      <MessagePopup show={showAlertPopup} message={alertPopupMsg} type={alertPopupType} onClose={() => setShowAlertPopup(false)} />
        </form>
      </div>
    </div>
  );
};

export default Dealertree;
