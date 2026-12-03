import React, { useEffect, useState } from "react";
import { getDealerUrl} from "../../ConfigLoader";
 
function Bulkpurgereport() {
  const [DealerUrl, setDealerurl] = useState("");
 const [username, setUsername] = useState(() => {
    const storedUsername = localStorage.getItem("username");
    return storedUsername ? storedUsername.replace(/"/g, "") : "";
  });
  const [apiMessage, setApiMessage] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [statusData, setStatusData] = useState([]);
  const [searched, setSearched] = useState(false);
  const [usernameError, setUsernameError] = useState("");
  const [fromDateError, setFromDateError] = useState("");
  const [toDateError, setToDateError] =useState("");
 
  useEffect(() => {
    const fetchDealerUrl = async () => {
      try {
        const url = await getDealerUrl();
        setDealerurl(url);
      } catch (error) {
        console.error("Error fetching Dealer URL:", error);
      }
    };
 
    fetchDealerUrl();
  }, []);
 
  // const username1 = localStorage.getItem("username");
  // const username = username1 ? username1.replace(/"/g, "") : "";
 
  // Convert yyyy-MM-dd -> dd-MM-yyyy
  const formatDate = (date) => {
    if (!date) return "";
 
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
 
    return `${day}-${month}-${year}`;
  };
 
  const fetchBulkPurgeStatus = async () => {
  setUsernameError("");
  setFromDateError("");
  setToDateError("");
 
 
  if (!fromDate && !toDate) {
   
    setFromDateError("Please select From Date");
    setToDateError("Please select To Date");
    setStatusData([]);
    setSearched(false);
    return;
  }
 
  if (!username) {
    setUsernameError("Please enter username");
    setStatusData([]);
    setSearched(false);
    return;
  }
 
  if (!fromDate) {
    setFromDateError("Please select From Date");
    setStatusData([]);
    setSearched(false);
    return;
  }
 
  if (!toDate) {
    setToDateError("Please select To Date");
    setStatusData([]);
    setSearched(false);
    return;
  }
 
  const formattedFromDate = formatDate(fromDate);
  const formattedToDate = formatDate(toDate);
 
  try {
    const response = await fetch(
      `${DealerUrl}/ctopup-dealer-api/bulkPurge-status?fromDate=${formattedFromDate}&toDate=${formattedToDate}&username=${encodeURIComponent(username)}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
 
   const data = await response.json();
 
console.log("HTTP Status :", response.status);
console.log("Bulk Purge Status Response :", data);
 
setSearched(true);
setApiMessage(data.message);
 
if (
  response.status === 200 &&
  data.status === 200 &&
  Array.isArray(data.data) &&
  data.data.length > 0
) {
  setStatusData(data.data);
} else {
  setStatusData([]);
}
  } catch (error) {
  console.error("Bulk Purge Status Error:", error);
  setStatusData([]);
  setApiMessage("Something went wrong");
  setSearched(true);
}
};
 
  const handleOkPopup = () => {
    window.location.reload();
  }; 

const today = new Date().toISOString().split("T")[0];
 
  return (
    <div className="container mt-5">
         <h4 className="mb-3" style={{ color: "#02066F" }}>Bulk Purge Report </h4>
      <div className="card p-3">
 
     
 
        <div className="row align-items-start">
 
 
 
  {/* From Date */}
  <div className="col-md-3">
  <label className="form-label" style={{ color: "#02066F" }}>
    From Date <span style={{ color: "#FE7235" }}>*</span>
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
  />
 
  {fromDateError && (
  <div
    className="mt-1 fw-semibold"
    style={{ color: "#FE7235" }}
  >
    {fromDateError}
  </div>
)}
</div>
 
  {/* To Date */}
  <div className="col-md-3">
  <label className="form-label" style={{ color: "#02066F" }}>
    To Date <span style={{ color: "#FE7235" }}>*</span>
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
  />
 
{toDateError && (
  <div
    className="mt-1 fw-semibold"
    style={{ color: "#FE7235" }}
  >
    {toDateError}
  </div>
)}
</div>
 
  {/* Search Button */}
  <div className="col-md-2">
  <button
    type="button"
    style={{
      backgroundColor: "#FE7235",
      marginTop: "32px"
    }}
    className="btn text-white"
    onClick={fetchBulkPurgeStatus}
  >
    Search
  </button>
</div>
</div>
 
        {statusData.length > 0 && (
          <div className="table-responsive mt-4">
            <table className="table table-bordered table-striped">
 
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>File Name</th>
                  <th>File Location</th>
                  <th>Created Date</th>
                  <th>Modified Date</th>
                  <th>Gui User</th>
                  <th>Total Count</th>
                  <th>Success Count</th>
                  <th>Failed Count</th>
                  <th>No Dealer Count</th>
                  <th>Status</th>
                </tr>
              </thead>
 
              <tbody>
                {statusData.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.fileName}</td>
                    <td>{item.fileLocation && (
                      <a
                        href={item.fileLocation}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                      >
                        {item.fileLocation}
                      </a>
                    )}</td>
                    <td>{item.cdt}</td>
                    <td>{item.mdt}</td>
                    <td>{item.guiUser}</td>
                    <td>{item.totalCount}</td>
                    <td>{item.successCount}</td>
                    <td>{item.failedCount}</td>
                    <td>{item.noDealerCount}</td>
                    <td>{item.status}</td>
                  </tr>
                ))}
              </tbody>
 
            </table>
          </div>
        )}
 
{searched && statusData.length === 0 && (
  
  <div className="popup m-3">
            <div className="popup-content d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              <p> {apiMessage}</p>
              <button
                className='border-0 rounded text-white m-3'
                onClick={handleOkPopup}
              >
                OK
              </button>
            </div>
          </div>
)}

 
      </div>
    </div>
  );
}
 
export default Bulkpurgereport;
 
