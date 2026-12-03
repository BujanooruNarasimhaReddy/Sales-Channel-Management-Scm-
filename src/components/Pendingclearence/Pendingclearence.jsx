import React, { useState, useEffect } from "react";
import { getbaseurlotp, getReconcillationUrl } from "../../ConfigLoader";
import { Bar } from 'react-chartjs-2';
import '../Pendingclearence/Pending.css';
function Pendingclearence() {
  const [baseurlotp, setbaseurlotp] = useState("");
  const [Reconcillationurl, setReconcillationurl] = useState("");
  const [errors, setErrors] = useState({});
  const [showIn, setshowIn] = useState(false);
  const [PendingClearancedata, setPendingClearancedata] = useState([]);
  const [Pendingdata, setPendingdata] = useState([]);
  const [zone, setzone] = useState("");
  const [Inavail, setInavail] = useState("");
  const [date, setDate] = useState("");
   const [message, setMessage] = useState("");
     const [sucCount, setsucCount] = useState("");
       const [failCount, setfailCount] = useState("");
       const [total, setTotal] = useState("");
   const [showPopup, setShowPopup] = useState(false);
    const [showPopupsuc, setShowPopupsuc] = useState(false);
   const [loading, setloading] = useState(false);
  const [Zones, setZones] = useState([]);
  const username1 = localStorage.getItem("username");

  let username = "";
  if (username1){
  username = username1.replace(/"/g, "");
  } 
  const [Shouscssbtn , setShouscssbtn] = useState(false);
    const [Shousfailsbtn , setShousfailsbtn] = useState(false);
 const [checkcount, setCheckcount] = useState("");
  // Load URLs
  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const url = await getbaseurlotp();
        const recurl = await getReconcillationUrl();
        setbaseurlotp(url);
        setReconcillationurl(recurl);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
    fetchUrls();
  }, []);

  // Load Zones
  useEffect(() => {
    if (baseurlotp) fetchZones();
  }, [baseurlotp]);

  const fetchZones = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/zones`);
      const data = await response.json();
      setZones(data.data);
    } catch (error) {
      console.error("Error fetching zones:", error);
    }
  };

  // Form handlers
    const handleZoneChange = (e) => {
    setzone(e.target.value);
  setPendingdata([]);
setshowIn(false);
  }

  const today = new Date().toISOString().split("T")[0];
  const handleDatechange = (e) => {
  const selectedDate = e.target.value;
  const today = new Date().toISOString().split("T")[0];
setPendingdata([]);
setshowIn(false);
  if (selectedDate <= today) {
    setDate(selectedDate);
  }
};

const handleInChange = (e) => {
  const value = e.target.value;
  setInavail(value);
if (value == ""){
 setShouscssbtn(false);
 setShousfailsbtn(false);
}

};


  const validateForm = () => {
    const newErrors = {};
    if (!zone) newErrors.zone = "Zone is required";
    if (!date) newErrors.todate = "Date is required";
    if (showIn && !Inavail) newErrors.Inavail = "IN Availability is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Fetch Pending
const handleSubmit = async (e) => {
  e.preventDefault();
  setInavail("");
    setShouscssbtn(false);
    setShousfailsbtn(false);
  if (!validateForm()) return;
  try {
    const response = await fetch(
      `${Reconcillationurl}/ctopup-reconciliation-api/pending-transactions?date=${date}&zone=${zone}`
    );
    const data = await response.json();
setMessage(data.message);
    if (data.statusCode === 2000){
   
    // SAFE: Convert API output into ARRAY always
    const normalizedData = Array.isArray(data?.data) ? data.data : [];

    // Attach checkbox to every row
    const attachCheckbox = normalizedData.map(item => ({
      ...item,
      isChecked: false,
    }));

    setPendingdata(attachCheckbox);  
    setshowIn(response.ok);
      setShowPopup(false);
      }
      else{
  setShowPopup(true);
      }
  } catch (error) {
    console.error(error);
  }
};


  // Fetch based on IN Availability dropdown
  const handleDropSubmit = async (e) => {
    e.preventDefault();
    setPendingdata("");
    if (!validateForm()) return;

    try {
      const endpoint =
        Inavail === "1"
          ? "in-cdr"
          : "not-in-cdr";

      const response = await fetch(
        `${Reconcillationurl}/ctopup-reconciliation-api/pending-transactions/${endpoint}?date=${date}&zone=${zone}`
      );
      const data = await response.json();
setMessage(data.message);
     if (data.statusCode === 2000) {
  const apiData = data.data || [];

  // Attach checkbox field properly
  const attachCheckbox = apiData.map((item) => ({
    ...item,
    isChecked: false,
  }));

  setPendingdata(attachCheckbox);

  // Button logic
  if (Inavail === "1") {
    setShouscssbtn(true);
    setShousfailsbtn(false);
  } else if (Inavail === "2") {
    setShouscssbtn(false);
    setShousfailsbtn(true);
  } else {
    setShouscssbtn(false);
    setShousfailsbtn(false);
  }

  setshowIn(response.ok);
  setShowPopup(false);
}
      else{
        setPendingdata([]);
           setshowIn(false);
  setShowPopup(true);
      }
    
    } catch (error) {
      console.error(error);
    }
  };

  // Checkbox Handlers
const handleCheckboxChange = (index) => {
  const updated = Pendingdata.map((item, i) => ({
    ...item,
    isChecked: i === index ? !item.isChecked : item.isChecked,
  }));

  setPendingdata(updated);

  // Collect selected inTxnIds (dynamic: one or many)
  const selectedIds = updated
    .filter(item => item.isChecked)
    .map(item => item.tid);

  setTransactionIds(selectedIds);  // Always array (1 or many)
};



 const handleSelectAll = (e) => {
  const checked = e.target.checked;

  // Update all rows
  const updated = Pendingdata.map(item => ({
    ...item,
    isChecked: checked,
  }));

  setPendingdata(updated);

  // Collect IDs only if "select all" is checked
  const selectedIds = checked
    ? updated.map(item => item.tid
)   // all selected
    : [];                                 // none selected

  setTransactionIds(selectedIds);
};


const [transactionIds , setTransactionIds] = useState ([]);
const [messagepop , Setmessagepop] = useState (false);
const [warnpopsuc , setWarnpopsuc] = useState (false);
const [warnpopfail , setwarnpopfail] = useState (false);
const [arrlength , setarrlength] = useState ("");

 const handlefailTableSubmit = async() => {
  // Ensure transactionIds is always an array
  setwarnpopfail(false);
  setloading(true);
  const idsArray = Array.isArray(transactionIds)
    ? transactionIds
    : String(transactionIds || "").split(",").map(id => id.trim()).filter(Boolean);

  // ❗ Check if array is empty
  const idlength = idsArray.length ;
setarrlength(idlength);
  if (idlength === 0) {
    Setmessagepop(true);
    return;
  } else {
    Setmessagepop(false);
  }

  // Final body format
  const bodyData = {
    transactionIds: idsArray,   // Always an array now
    guiUserName: username
  };
  const OPTIONS = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bodyData)
  };
console.log( "with Body" , transactionIds)
try{
  const Response = await fetch(`${Reconcillationurl}/ctopup-reconciliation-api/reconcile/credit-wallet`,OPTIONS)
const data = await Response.json();
setMessage(data.message);
if (data.statusCode == 2000){
     const responseData = data?.data || {};
setsucCount(responseData.success || 0);
setfailCount(responseData.failed || 0);
setTotal(responseData.total || 0);
     setwarnpopfail(false);
     setloading(false);
setShowPopupsuc(true);
}
else{
  setwarnpopfail(false);
  setShowPopupsuc(false);
  setShowPopup(true);
    setloading(false);
 
}



console.log(data);
}
catch(error){
console.error("Something Went Wrong")
}

 }


 

  const handlesucsTableSubmit = async() => {
  // Ensure transactionIds is always an array
    setloading(true);
  const idsArray = Array.isArray(transactionIds)
    ? transactionIds
    : String(transactionIds || "").split(",").map(id => id.trim()).filter(Boolean);

  // ❗ Check if array is empty
  const idlength = idsArray.length ;
setarrlength(idlength);
  if (idlength === 0) {
    Setmessagepop(true);
     setWarnpopsuc(false);

    return;
  } else {
    Setmessagepop(false);
     setWarnpopsuc(false);
  }

  // Final body format
  const bodyData = {
    transactionIds: idsArray,   // Always an array now
    guiUserName: username
  };
  const OPTIONS = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bodyData)
  };
console.log( "with Body" , transactionIds)
try{
  const Response = await fetch(`${Reconcillationurl}/ctopup-reconciliation-api/reconcile/commission`,OPTIONS)
const data = await Response.json();
setMessage(data.message);
if (data.statusCode == 2000){
    setloading(false);
     const responseData = data?.data || {};
setsucCount(responseData.success || 0);
setfailCount(responseData.failed || 0);
setTotal(responseData.total || 0);
     setWarnpopsuc(false);
setShowPopupsuc(true);

}
else{
    setloading(false);
  setShowPopupsuc(false);
  setShowPopup(true);
  setWarnpopsuc(false);
 
}



console.log(data);
}
catch(error){
console.error("Something Went Wrong")
}

 }

const handlesucwarnSubmit = async() =>{
  const idsArray = Array.isArray(transactionIds)
    ? transactionIds
    : String(transactionIds || "").split(",").map(id => id.trim()).filter(Boolean);

  // ❗ Check if array is empty
  const idlength = idsArray.length ;
setarrlength(idlength);
  if (idlength === 0) {
    Setmessagepop(true);
      setWarnpopsuc(false);
    return;
  } else {
    Setmessagepop(false);
    setWarnpopsuc(true);
  }



}
const handlefailwarnSubmit = async() =>{
  const idsArray = Array.isArray(transactionIds)
    ? transactionIds
    : String(transactionIds || "").split(",").map(id => id.trim()).filter(Boolean);

  // ❗ Check if array is empty
  const idlength = idsArray.length ;
setarrlength(idlength);
  if (idlength === 0) {
    Setmessagepop(true);
      setwarnpopfail(false);
    return;
  } else {
    Setmessagepop(false);
    setwarnpopfail(true);
  }



}

 const handleClosePopup = () => {
    setShowPopup(false);
    setShowPopupsuc(false);
    setzone("");
    setDate("");
         setPendingdata(""); 
          setshowIn(false);

  };
   const handleClosemesgPopup = () => {
    setShowPopup(false);
    Setmessagepop(false);
     setshowIn(false);
      setShowPopup(false);
    setzone("");
    setDate("");
         setPendingdata(""); 
          setshowIn(false);
  };
    const handlewarnpop = () => {
    setWarnpopsuc(false);
        setwarnpopfail(false);
  };


  return (
    <div className="container">
      <div className="head mt-3">
        <h3> Prepaid Pending Clearance</h3>
      </div>

      <div className="card p-3" style={{ background: "lightgray" }}>
        {/* Fetch Pending Form */}
        <form onSubmit={handleSubmit}>
          <div className="row align-items-end">
            
              <label className="form-label col-4">
                Select Zone <span style={{ color: '#FE7235' }}>*</span>
                <select className="form-select" value={zone} onChange={handleZoneChange}>
                  <option value="">Select Zone</option>
                  {Zones.map((z) => (
                    <option key={z.zoneId} value={z.zoneName}>{z.zoneName}</option>
                  ))}
                </select>
                {errors.zone && <p style={{ color: '#FE7235' }}>{errors.zone}</p>}
              </label>
            

           
              <label className="form-label col-4">
                Date <span style={{ color: '#FE7235' }}>*</span>
                <input
                  className="form-input"
                  type="date"
                  value={date}
                  max={today}
                  onChange={handleDatechange}
                />
                {errors.todate && <p style={{ color: '#FE7235' }}>{errors.todate}</p>}
              </label>
            

            <div className="col-2 mb-2">
              <button className="btn text-white w-100" style={{ backgroundColor: "#FE7235" }} type="submit">
                Fetch Pending
              </button>
            </div>
          </div>
        </form>

        {/* IN Availability Dropdown */}
          {showIn && (
          <div className="mt-3 row align-items-end">
          
              <label className=" col-4 form-label">
                IN Availability <span style={{ color: '#FE7235' }}>*</span>
                <select className="form-select" value={Inavail} onChange={handleInChange}>
                  <option value="">Select Availability</option>
                  <option value="1">Available in IN CDR</option>
                  <option value="2">Not Available in IN CDR</option>
                </select>
                {errors.Inavail && <p style={{ color: '#FE7235' }}>{errors.Inavail}</p>}
              </label>
         

            <div className="col-2 mb-2">
              <button className="btn text-white w-100" style={{ backgroundColor: "#FE7235" }} onClick={handleDropSubmit}>
                Submit
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        {Pendingdata.length > 0 && (
          <div className ="scrollbar-visible mt-3" style={{ width: "100%", overflowX: "auto" }}>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>ClientId</th>
                  <th>Dealer Id</th>
                  <th>Channel Type Id</th>
                  <th>SRC Msisdn</th>
                  <th>Dest Msisdn</th>
                  <th>Product Price</th>
                  <th>CDT</th>
                  <th>Status</th>
                  <th>InTxnId</th>
                  <th>SrcCircleId</th>
                  <th>DestCircleId</th>
                  <th>Category_id</th>
                  <th>Transaction_type</th>
                  <th>IP</th>
                  <th>Commission Type</th>
                  <th>Commission ID</th>
                  <th>Zone ID</th>
                  <th>Roaming</th>
                  <th>SSA ID</th>
                  <th>TID</th>
                  <th>
                    <input
                      type="checkbox"
                      checked={Pendingdata.every(item => item.isChecked)}
                      onChange={handleSelectAll}
                    /> Select All
                  </th>
                </tr>
              </thead>
              <tbody>
                {Pendingdata.map((item, index) => (
                  <tr key={index}>
                    <td>{item.clientTid}</td>
                    <td>{item.dealerId || "-"}</td>
                    <td>{item.channelTypeId || "-"}</td>
                    <td>{item.srcMsisdn || "-"}</td>
                    <td>{item.destMsisdn || "-"}</td>
                    <td>{item.productPrice || "-"}</td>
                    <td>{item.cdt}</td>
                    <td>{item.status || "-"}</td>
                    <td>{item.inTxnId || "-"}</td>
                    <td>{item.srcCircleId || "-"}</td>
                    <td>{item.destCircleId || "-"}</td>
                    <td>{item.category_id || "-"}</td>
                    <td>{item.transaction_type || "-"}</td>
                    <td>{item.ip || "-"}</td>
                    <td>{item.commissionType || "-"}</td>
                    <td>{item.commissionId || "-"}</td>
                    <td>{item.zone_id || "-"}</td>
                    <td>{item.is_roaming || "-"}</td>
                    <td>{item.ssa_id || "-"}</td>
                    <td>{item.tid || "-"}</td>
                    <td>
                      <input
                        type="checkbox"
                        checked={item.isChecked}
                        onChange={() => handleCheckboxChange(index)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>



            </table>
                     
<div className="d-flex justify-content-end">
  {Shouscssbtn&&(
 <button
    className="btn text-white w-15 mt-3"
    style={{ backgroundColor: "#FE7235" }}
    onClick={handlesucwarnSubmit}
  >
    Success pending Clearance
  </button>
  )}
  {Shousfailsbtn&&(
    <button
    className="btn text-white w-15 mt-3"
    style={{ backgroundColor: "#FE7235" }}
    onClick={handlefailwarnSubmit}
  >
    Failed pending Clearance
  </button>
  )}
</div>
          </div>
        )}

          {showPopup && (
            <div className="popup ">
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #FE7235' }}>
              <div className="summary-box">
  <p className="summary-message">{message}</p>

 
</div>
                <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handleClosePopup}>OK</button>
              </div>
            </div>
          )}
             {showPopupsuc && (
            <div className="popup ">
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #FE7235' }}>
              <div className="summary-box">
  <p className="summary-message">{message}</p>

  <div className="summary-item">
    Total Count: <span className="summary-value">{total}</span>
  </div>

  <div className="summary-item success-text">
    Success Count: <span className="summary-value">{sucCount}</span>
  </div>

  <div className="summary-item failed-text">
    Failure Count: <span className="summary-value">{failCount}</span>
  </div>
</div>
                <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handleClosePopup}>OK</button>
              </div>
            </div>
          )}

          {messagepop && (
            <div className="popup ">
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #FE7235' }}>
                <p> Please select at least one checkbox before submitting</p>
                <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handleClosemesgPopup}>OK</button>
              </div>
            </div>
          )}
          {warnpopsuc && (
              <div className="popup ">
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #FE7235' }}>
                <p> Are you sure you want to proceed with clearing the selected {arrlength} success pending clearance record(s)? This action cannot be undone</p>
                <div className="d-flex">
  <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handlesucsTableSubmit}>Yes</button>
                   <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handlewarnpop}>No</button>
                </div>
              
              </div>
            </div>
          )}
               {warnpopfail && (
              <div className="popup ">
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #FE7235' }}>
                <p> Are you sure you want to proceed with clearing the  selected {arrlength} Fail pending clearance record(s)? This action cannot be undone</p>
                <div className="d-flex">
  <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handlefailTableSubmit}>Yes</button>
                   <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handlewarnpop}>No</button>
                </div>
              
              </div>
            </div>
          )}

            {loading && (
                    <div className="loading-overlay">
                      <div className="loading-popup">
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Please wait..</span>
                      </div>
                    </div>
 
                  )}
      </div>
    </div>
  );
}

export default Pendingclearence;
