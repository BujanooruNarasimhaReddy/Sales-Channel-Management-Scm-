import React, { useEffect, useState } from 'react';
 import {getUserurl , getbaseurlotp , getTransactionurl} from "../../ConfigLoader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
 
const Multirechargecancelreport = () => {
    const username1 = localStorage.getItem("username");
    const username = username1.replace(/"/g, '');
  
    const [showCircle, setShowCircle] = useState(false);
    const [showZone, setShowZone] = useState(false);
    const [msisdn, setMsisdn] = useState('');
    const [transactionId, settransactionId] = useState('');
      const [fromdate, setFromDate] = useState('');
      const [todate, setTodate] = useState('');
      const [circles, setCircles] = useState([]);
      const [circless, setCircless] = useState([]);
       const [selectedCircle, setSelectedCircle] = useState("");
        const [selectedZone, setSelectedZone] = useState("");
    const [varep, setVarep] = useState([]);
    const [showPop, setShowpop] = useState(false);
    const [varep1, setVarep1] = useState("");
      const [errors, setErrors] = useState({});
     const [showTid , setShowTid] = useState(false);
    const [showmsisdn , setShowmsisdn] = useState(false);
    const [Transaction_Id, setTransaction_Id] = useState("");
     const [validitybefore, setValiditybefore] = useState("");
      const [validityafter, setvalidityafter] = useState("");
        const [baseurlotp, setbaseurlotp] = useState("");
          const [Transactionurl, setTransactionurl] = useState("");
           const [Userurl, setUserurl] = useState("");
  useEffect(() => {
  const fetchUrls = async () => {
    try {
      const [otpUrl, txnUrl , userUrl] = await Promise.all([
        getbaseurlotp(),
        getTransactionurl(),
        getUserurl()
      ]);
        

      console.log("OTP URL:", otpUrl);
      console.log("Transaction URL:", txnUrl);

      setbaseurlotp(otpUrl);
      setTransactionurl(txnUrl);
      setUserurl(userUrl);
    } catch (error) {
      console.error("Error fetching URLs:", error);
    }
  };

  fetchUrls();
}, []);

   
   
  useEffect(() => {
    const fetchUserurl = async () => {
      try {
     
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    }; 
    fetchUserurl();
  }, []);


 const handleCircleChange = (event) => {
  const value = event.target.value;

  setSelectedCircle(value);

  setErrors((prev) => ({
    ...prev,
    circleId: value ? "" : "Circle is required",
  }));
};

      const CircleId = localStorage.getItem('circleId');
  let Circleid = "";
  if(CircleId) {
  Circleid = CircleId.replace(/"/g, '');
  }
    const [varepqueppopup, setVarepqueppopup] = useState('')
    const [showpopup, setShowpopup] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 30;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
 
 
    
    let currentItems = [];
    if (Array.isArray(varep)) {
      currentItems = varep.slice(indexOfFirstItem, indexOfLastItem);
    }
    
    const totalPages = Math.ceil(varep.length / itemsPerPage);
    console.log(currentItems);
  
    const handlePageChange = (newPage) => {
        if (newPage < 1 || newPage > totalPages) {
            return;
        }
        setCurrentPage(newPage);
    };

    const formatCancelDate = (value) => {
        if (value === null || value === undefined || value === "") return "";
        const text = String(value).trim();

        const sqlFormat = text.match(/^(\d{2})-(\d{2})-(\d{4})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?/);
        if (sqlFormat) {
            const [, mm, dd, yyyy, hh = "00", min = "00", ss = "00"] = sqlFormat;
            return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
        }

        const zonelessIso = text.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
        if (zonelessIso) {
            const [, yyyy, mm, dd, hh = "00", min = "00", ss = "00"] = zonelessIso;
            return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
        }

        const parsed = new Date(value);
        if (isNaN(parsed.getTime())) return String(value);
        const year = parsed.getFullYear();
        if (year < 1990 || year > 2100) return String(value);
        return parsed.toISOString().slice(0, 19).replace("T", " ");
    };

    const reportColumns = [
        { key: 'historyId', label: 'History Id' },
        { key: 'varepId', label: 'Varep Id' },
        { key: 'transactionId', label: 'TID', nowrap: true },
        { key: 'sourceMsisdn', label: 'Subscriber Msisdn', nowrap: true },
        { key: 'destMsisdn', label: 'Dest Msisdn', nowrap: true },
        { key: 'amount', label: 'Amount' },
        { key: 'bundleName', label: 'Bundle Name' },
        { key: 'groupName', label: 'Group Name' },
        { key: 'circleName', label: 'Circle' },
        { key: 'zoneName', label: 'Zone' },
        { key: 'destCircleId', label: 'Circle Id' },
        { key: 'destZoneId', label: 'Zone Id' },
        { key: 'cancelDate', label: 'Cancel Date', nowrap: true },
        { key: 'cancellationUser', label: 'Cancelled By' },
        { key: 'cancelReason', label: 'Cancel Reason' },
    ];

    const renderCell = (item, key) => {
        if (key === 'cancelDate') return formatCancelDate(item[key]);
        const value = item[key];
        return value === null || value === undefined || value === '' ? '-' : value;
    };
 
    const handleSearch = async (e) => {
        e.preventDefault();
        setShowpopup(false);
        setCurrentPage(1);

        setErrors((prev) => ({
            ...prev,
            zoneId: selectedZone ? "" : "Zone is required",
            circleId: selectedCircle ? "" : "Circle is required",
        }));

        if (!selectedZone || !selectedCircle || !fromdate || !todate) {
            setVarep([]);
            setVarepqueppopup("Please select a zone, a circle, a from date and a to date.");
            setShowpopup(true);
            return;
        }
        if (fromdate > todate) {
            setVarep([]);
            setVarepqueppopup("From Date cannot be later than To Date.");
            setShowpopup(true);
            return;
        }
        if (!Transactionurl) {
            setVarep([]);
            setVarepqueppopup("Configuration not loaded yet. Please try again.");
            setShowpopup(true);
            return;
        }
        const params = new URLSearchParams({
            fromDate: fromdate,
            toDate: todate,
            circleId: selectedCircle,
            zoneId: selectedZone,
        });
        const OPTIONS = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        };
        try {
            const response = await fetch(`${Transactionurl}/ctopup-transaction-api/varep/queue/cancelled/report?${params.toString()}`, OPTIONS);
            const raw = await response.text();
            let data1 = null;
            try { data1 = JSON.parse(raw); } catch (p) { console.error('Non-JSON response:', raw); }

            if (response.ok && data1 && data1.statusCode == 2000 && Array.isArray(data1.data) && data1.data.length > 0) {
                setVarep(data1.data);
            } else {
                setVarep([]);
                setVarepqueppopup((data1 && (data1.message || data1.status)) || `Request failed (${response.status} ${response.statusText})`);
                setShowpopup(true);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            setVarep([]);
            setVarepqueppopup(error.message || 'Unable to reach the server. Please try again.');
            setShowpopup(true);
        }
    };
    
  const [message, setmessage] = useState("");
    const [showOtpPopup, setShowOtpPopup] = useState(false);
    const usermsdin = localStorage.getItem("mssdin");
    const cleanedPhoneNumber = usermsdin.replace(/"/g, "");
    const mobileNumber = usermsdin.replace(/"/g, "");
  const [otpmessage, setOtpMessage] = useState("");
  const last4Digits = mobileNumber.slice(-4);
  const maskedNumber = last4Digits.padStart(mobileNumber.length, "*");
  const [otp, setOtp] = useState("");
  const [otppop, setOtppop] = useState(false);
   
  // Timer State ///
   
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60); // 3 minutes in seconds
   
  var timerId = "" ;
  useEffect(() => {
  if (timerActive && seconds > 0) {
      timerId = setInterval(() => {
       setSeconds((prevSeconds) => prevSeconds - 1);
     }, 1000);
     return () => clearInterval(timerId);
  } else {
     setTimerActive(false);
  }
  }, [timerActive, seconds]);
   
   
 
  const handleCancelPopup = () => {
    setOtp("");
    setShowOtpPopup(false);
    setmessage("");    
  };
 
  
      
    const handleCancel = () => {
        // window.location.reload('');
           setVarep([]);
        setMsisdn("");
        setTransaction_Id('');
        setSelectedZone("");
        setSelectedCircle("");
        setCircles([]);
        setFromDate("");
        setTodate("");
        setCurrentPage(1);
        setShowpopup(false);
        
    }
const handleSearchType = (e) => {
const value = e.target.value;

if (value == 1) {
setShowTid(true);
setShowmsisdn(false);
}
else if (value == 2){
  setShowTid(false);
setShowmsisdn(true);
}


}
const fetchCircless = async (zoneId) => {
  try {
    const response = await fetch(
      `${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`
    );
    const data1 = await response.json();
    setCircles(data1.data);
    setSelectedCircle("");
  } catch (error) {
    console.error("Error fetching circles:", error);
  }
};
  const [Zones, setZones] = useState([]); // Define Zones as a state variable
 const role_id = localStorage.getItem("roleId");
  const [RoleId, setRoleId] = useState(role_id ? role_id.replace(/"/g, "") : "");
  useEffect(() => {
    if (RoleId == 1){
  const zoneid = localStorage.getItem("zoneid");
  let zoneId = "";

  if (zoneid) {
    zoneId = zoneid.replace(/"/g, "");
  }
  fetchCircless();
    }
  
    
    fetchZones(); // Call fetchZones() when component mounts
  }, [baseurlotp]); 
    const fetchZones = async () => {
    try {
      const response = await fetch(`${baseurlotp}/masterdata-db-api/zones`);
      const data = await response.json();
      setZones(data.data);
      console.log(data.data);
    } catch (error) {
      console.error("Error fetching zones:", error);
    }
  };
    const handleOkPopup = () => {
        // window.location.reload('');
        setVarep([]);
        setShowpop(false)
        setShowpopup(false);
        setMsisdn("");
    }
  
    const [currentItemss, setCurrentItemss] = useState([
        // Initial state of your items, assuming isChecked is a property on each item
        { id: 1, isChecked: false },
        { id: 2, isChecked: false },
        // Add more items as needed
      ]);
  
      const [selectedVarepId, setSelectedVarepId] = useState(null);

      const handleRadioChange = (selectedIndex) => {
          const updatedItems = currentItems.map((item, index) => ({
              ...item,
              isChecked: index === selectedIndex,
          }));
          setVarep(updatedItems);
          setSelectedVarepId(currentItems[selectedIndex].varepId);
          console.log("Selected VarepId:",selectedVarepId);
      };
 
  const handleFromDate = (e) => {
    setFromDate(e.target.value);
  };
 
  const handleToDate = (e) => {
    setTodate(e.target.value);
  };

const handleZoneChange = (event) => {
  const value = event.target.value;

  // set zone
  setSelectedZone(value);

  // reset dependent fields
  setSelectedCircle("");
  setCircles([]);

  // validation
  setErrors((prev) => ({
    ...prev,
    zoneId: value ? "" : "Zone is required",
  }));

  // fetch circles
  if (value) {
    fetchCircless(value);
  }
};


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

    return (
        <>
            <form className='mt-3' onSubmit={handleSearch}>
            <h4 >Multi Recharge Cancel Report</h4>
                <div className='card  me-3' style={{ backgroundColor: 'lightgray'}}>
                  
                    <div className='row form-group my-3 d-flex justify-content-center align-items-center'>
               
   <label
                htmlFor="circleDropdown"
                className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
              >
                Select-zone<span style={{ color: "#fc692a" }}>*</span>
                <select
                  className="form-select"
                  id="zoneDropdown"
                  onChange={handleZoneChange}
                  name="zoneId"
                  value={selectedZone}
                >
                  <option value="">Select Zone</option>{" "}
                  {/* Default option */}
                  {Zones.map((zone) => (
                    <option key={zone.zoneId} value={zone.zoneId}>
                      {zone.zoneName}
                    </option>
                  ))}
                </select>
                {errors.zoneId ? (
                  <p className="error-message" style={{ color: "#fc692a" }}>
                    {errors.zoneId}
                  </p>
                ) : (
                  ""
                )}
              </label>
          

            {/* {showCircle && ( */}
              <label
  htmlFor="circleDropdown"
  className="col-sm col-md-4 col-lg-4 col-xl-4 col-xxl-4 form-label"
>
  Circle Name <span style={{ color: "#fc692a" }}>*</span>
  <select
    className="form-select"
    id="circleDropdown"
    onChange={handleCircleChange}
    name="circleId"
    value={selectedCircle}
  >
    <option value="">Select Circle</option>
    {/* If circles has more than 1 item, use it */}
    {circles && circles.length > 1 ? (
      circles.map((circle) => (
        <option key={circle.circleId} value={circle.circleId}>
          {circle.circleName}
        </option>
      ))
    ) : (
      // If circles has exactly 1 item, use circless array
      circless && circless.length > 0 ? (
        circless.map((circle) => (
          <option key={circle.circleId} value={circle.circleId}>
            {circle.circleName}
          </option>
        ))
      ) : (
        <option value="" disabled>No circles available</option>
      )
    )}
  </select>
  {errors.circleId ? (
    <p className="error-message" style={{ color: "#fc692a" }}>
      {errors.circleId}
    </p>
  ) : (
    ""
  )}
</label>

            {/* )} */}

             <label className='form-label col-3 m-3'>
              From Date
              <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="date"
                name="fromdate"
                placeholder='Enter From date'
                required
                onChange={handleFromDate}
                value={fromdate}
                max={formattedSelectedDate}
              ></input>
            </label>
            
           
<div className='row form-group ms-4 mb-3 d-flex align-items-center'>
  <label className='form-label col-4 m-3'>
              To Date
              <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="date"
                placeholder='Enter To Date'
                required
                name="todate"
                onChange={handleToDate}
                value={todate}
                max={formattedSelectedDate}
              ></input>
            </label>

</div>
          
                      <button
  className='border-0 col-1 rounded py-1 text-white mt-4'
  disabled={showOtpPopup || showpopup || showPop}
  type="submit"
>
  Search
</button>
                        <button className='border-0 col-1 rounded py-1 text-white mt-4 ms-3' 
                            disabled ={showOtpPopup || showpopup || showPop}
                        type="button" onClick={handleCancel} >Cancel</button>
                    
                       
                    </div>
                 
 
                    {varep !== null ? <>
                        {varep.length > 0 && (
                            <div className='table-responsive mx-2'>
                                <table className='table table-bordered table-sm'>
                                    <thead className='bordered-row'>
                                        <tr>
                                            <th>S.NO </th>                                          
                                            {reportColumns.map((column) => (
                                                <th key={column.key} className={column.nowrap ? 'text-nowrap' : ''}>{column.label}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentItems.map((item, index) => (
                                            <tr key={index}>
                                                <td>{indexOfFirstItem + index + 1}</td>
                                                {reportColumns.map((column) => (
                                                    <td key={column.key}>{renderCell(item, column.key)}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

 
 
 
                                <div className="pagination mt-3">
                               
  
                       
                         <div className='row m-1'>
            <div className='col ms-1'>
              
              <button
                className='border-0 rounded px-2 py-1 text-white m-1 ms-3'
                style={{ fontSize: '0.9rem' }}
                disabled ={showOtpPopup || showpopup || showPop}
                type="button"
            onClick={handleCancelPopup}
           
              >
                Cancel
              </button>
            </div>
            <div className="pagination mt-3">
            <FontAwesomeIcon
                                        icon={faAngleLeft}
                                        className="arr"
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                    />
                                    <div className='mx-2'>
                                        <span className=""> Page {currentPage} of {totalPages} </span>
                                    </div>
                                    <FontAwesomeIcon
                                        icon={faAngleRight}
                                        className="arr"
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                    />
                                    </div>
          </div>      
                       
                                </div>
                            </div>)}
 
                    </> : (<>
                        <div className='table-responsive m-3'>
                            <table className='table table-bordered table-sm'>
                                <thead className='bordered-row'>
                                    <tr>
                                        <th>S.NO </th>
                                        {reportColumns.map((column) => (
                                            <th key={column.key} className={column.nowrap ? 'text-nowrap' : ''}>{column.label}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td colSpan={reportColumns.length + 1}> No Data Available</td></tr>
                                </tbody>
                            </table>
                        </div>

                    </>)}
                </div>
 
          
            </form>
         
            {showPop && (
                <div className="popup ">
                  <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                    <p>{varep1} <span className='ms-3'>TransactionID =</span>  {Transaction_Id} </p>
                    <button
                      className='border-0 rounded text-white m-3 '
                      onClick={handleOkPopup}>OK</button>
                  </div>
 
                </div>
              )}
            {showpopup && (
                        <div className="popup ">
                            <div
                                className="popup-content  d-flex justify-content-center align-items-center"
                                style={{
                                    boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                                    border: "1px solid #fc692a",
                                }}
                            >
                                <p>{varepqueppopup}</p>
                                <button
                                    className="border-0 rounded text-white m-3 "
                                    onClick={handleOkPopup}
                                >
                                    OK
                                </button>
                            </div>
                        </div>
                    )}
        </>
    );
};
 
export default Multirechargecancelreport;


