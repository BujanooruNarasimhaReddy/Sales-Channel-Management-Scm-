import React, { useState, useEffect } from "react";
import { getTransactionurl } from "../../ConfigLoader";
import toast from 'react-hot-toast';
function MultirechargeRetry() {
  const [loading, setLoading] = useState(false);
  const [Transactionurl, setTransactionurl] = useState("");
const [showpopup, setShowpopup] = useState(false);
  const [formData, setFormData] = useState({
    fromDate: "",
    toDate: "",
  });
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  const selectedDate = new Date(
    Math.min(currentDate.getFullYear(), 9999),
    currentDate.getMonth(),
    currentDate.getDate()
  );
   const formattedSelectedDate = `${selectedDate.getFullYear()}-${(
    selectedDate.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}-${selectedDate
    .getDate()
    .toString()
    .padStart(2, "0")}`;

  const [varepMessage, setVarepMessage] = useState("");
  const [tableData, setTableData] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(50);
  const [hasMore, setHasMore] = useState(false);

  // LocalStorage values
  const username =
    localStorage.getItem("username")?.replace(/"/g, "") || "";
  const hrms_Id =
    localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
  const Circleid =
    localStorage.getItem("circleId")?.replace(/"/g, "") || "";

  useEffect(() => {
    const fetchUrl = async () => {
      const url = await getTransactionurl();
      setTransactionurl(url);
    };
    fetchUrl();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // API call
  const fetchData = async (pageNumber = 0) => {
    setLoading(true);
    try {
      const { fromDate, toDate } = formData;
      const url = `${Transactionurl}/ctopup-transaction-api/varep/retry/failed-transactions?circleId=${Circleid}&fromDate=${fromDate}&toDate=${toDate}&guiUsername=${username}&hrmsId=${hrms_Id}&page=${pageNumber}&size=${size}`;
      const response = await fetch(url);
      const data = await response.json();
setVarepMessage(data.message);

      if (data.statusCode === 2000) {
       setTableData((data.data || []).map(item => ({
  ...item,
  isChecked: false
})));
        setHasMore((data.data || []).length === size);
      } else {
         setShowpopup(true);
        setTableData([]);
      }
    } catch (error) {
      console.error("Error:", error);
    }
    setLoading(false);
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setPage(0);
    fetchData();
  };

  // Pagination handlers
  const handleNext = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchData(nextPage);
  };

  const handlePrev = () => {
    if (page === 0) return;
    const prevPage = page - 1;
    setPage(prevPage);
    fetchData(prevPage);
  };

const handlecheck = (e, item) => {
  const updatedValue = e.target.checked;

  const updatedData = tableData.map((row) =>
    row.varepId === item.varepId
      ? { ...row, isChecked: updatedValue }
      : row
  );

  setTableData(updatedData);
};

const handleRetry = async () => {
  setLoading(true);

  const selectedItems = tableData.filter((item) => item.isChecked);
  const count = selectedItems.length;

 if (count === 0) {
  toast.error("Please select at least one record", {
    duration: 3000,
    position: 'top-center',
  });
  setLoading(false);
  return;
}

  const endpoint = count === 1 ? "single" : "bulk";

  try {
    const url = `${Transactionurl}/ctopup-transaction-api/varep/retry/${endpoint}`;

     const requestBody = {
    circleId: Circleid,
    guiUsername: username,
    hrmsId: hrms_Id,
    ...(count === 1
      ? { varepId: selectedItems[0].varepId }
      : { varepIds: selectedItems.map(item => item.varepId) }
    )
  };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    const resData = await response.json();
setVarepMessage(resData.message);
 setShowpopup(true);
   // ... inside your async function
if (resData.statusCode === 2000) {
    // Standardizing the success popup
   
   

    // Refresh the table data
    fetchData(page);
} else {
    toast.error("Retry Failed", {
        duration: 3000,
        position: 'top-center',
    });
}
  }
   catch (error) {
    toast.error("Retry Failed", {
        duration: 3000,
        position: 'top-center',
    });
  }

  setLoading(false);
};

const handleOkPopup = () => {
 setShowpopup(false);
}

  return (
    <div className="container-fluid p-4">
      <h4 className="fw-bold text-secondary mb-3">
        Multi Recharge Retry
      </h4>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="card p-4 shadow-sm mb-4"
      >
        <div className="row">
          <div className="col-md-4">
            <label>From Date</label>
            <input
              type="date"
              name="fromDate"
              className="form-control"
              value={formData.fromDate}
              onChange={handleChange}
              max={formattedSelectedDate}
              required
            />
          </div>

          <div className="col-md-4">
            <label>To Date</label>
            <input
              type="date"
              name="toDate"
              className="form-control"
              value={formData.toDate}
              onChange={handleChange}
              max={formattedSelectedDate}
              required
            />
          </div>

          <div className="col-md-4 d-flex align-items-end gap-2">
            <button
              type="submit"
              className="btn btn-primary w-50"
              style={{
                backgroundColor: "#fc692a",
                borderColor: "#fc692a",
              }}
              disabled={loading}
            >
              {loading ? "Loading..." : "Search"}
            </button>

            <button
              type="button"
              className="btn btn-secondary w-50"
              onClick={() => {
                setFormData({ fromDate: "", toDate: "" });
                setTableData([]);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>

      {/* TABLE */}
      <div className="card shadow-sm p-3">
        <h5 className="mb-3">Failed Transactions</h5>

        {loading ? (
          <p>Loading data...</p>
        ) : tableData.length === 0 ? (
          <p>No data found</p>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Multi Recharge ID</th>
                    <th>Src Mobile</th>
                      <th>Dest Mobile</th>
                    <th>Amount</th>
                     <th>Dest CircleId</th>
                    <th>Status</th>
                    <th>Failure Reason</th>
                    <th>Date</th>
                      <th>Retry Allowed</th>
                         <th>Retry Status</th>
                             <th>Transaction Id</th>
                  <th>
  <input
    type="checkbox"
    onChange={(e) => {
      const checked = e.target.checked;
      const updated = tableData.map(item =>
        item.retryAllowed ? { ...item, isChecked: checked } : item
      );
      setTableData(updated);
    }}
  />
</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((item) => (
                    <tr key={item.varepId}>
                      <td>{item.varepId}</td>
                         <td>{item.sourceMsisdn}</td>
                      <td>{item.destMsisdn}</td>
                      <td>{item.amount}</td>
                        <td>{item.destCircleId}</td>
                      <td>{item.currentStatus}</td>
                      <td>{item.failureReason}</td>
                      <td>
                        {new Date(
                          item.createdTimestamp
                        ).toLocaleString()}
                      </td>
                       <td>{String(item.retryAllowed)}</td>
                          <td>{item.retryStatus}</td>
                               <td>{item.transactionId}</td>
                     <td>
 {item.retryAllowed ? (
  <input
    type="checkbox"
    checked={item.isChecked || false}
    onChange={(e) => handlecheck(e, item)}
  />
) : (
  "N/A"
)}
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="d-flex justify-content-end">
   <button
  className="btn btn-outline-primary flex-end"
  onClick={handleRetry}

  disabled={!tableData.some(item => item.isChecked)}

style={{
  backgroundColor: "#fc692a",
  borderColor: "#fc692a",
  color: "white"
}}
>
  Submit
</button>
              </div>


            </div>

            {/* PAGINATION */}
            <div className="d-flex justify-content-between mt-3">
              <button
                className="btn btn-outline-primary"
                onClick={handlePrev}
                disabled={page === 0}
              >
                Previous
              </button>

              <span>Page: {page + 1}</span>

              <button
                className="btn btn-outline-primary"
                onClick={handleNext}
                disabled={!hasMore}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>

         {showpopup && (
                        <div className="popup ">
                            <div
                                className="popup-content  d-flex justify-content-center align-items-center"
                                style={{
                                    boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                                    border: "1px solid #fc692a",
                                }}
                            >
                                <p>{varepMessage}</p>
                                <button
                                    className="border-0 rounded text-white m-3 "
                                    onClick={handleOkPopup}
                                >
                                    OK
                                </button>
                            </div>
                        </div>
                    )}
    </div>
  );
}

export default MultirechargeRetry;