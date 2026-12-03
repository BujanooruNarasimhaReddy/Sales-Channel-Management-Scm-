import React, { useState , useEffect } from 'react';
// import Baseurl, { transactionurl } from '../Baseurl';
  import {getTransactionurl, transactionurl  } from "../../ConfigLoader"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
 
const TransactionReports = () => {
      const [transactionurl , settransactionurl] = useState("");
            useEffect(() => {
                          const fetchTransactionurl = async () => {
                            try {
                              const url = await getTransactionurl();
                              settransactionurl(url);
                            } catch (error) {
                              console.error("Error fetching base URL:", error);
                            }
                          };
                       
                          fetchTransactionurl();
                        }, []);

    const username1 = localStorage.getItem("username");
    const username = username1.replace(/"/g, "");
    const [msisdn, setMsisdn] = useState('');
    const [transactionReports, setTransactionReports] = useState([]);
   const[transactionpopup,setTransactionpopup] = useState("");
   const[showPopup,setShowPopup] = useState(false);
   const [fromdate, setFromDate] = useState([]);
    const [todate, setTodate] = useState([]);
    const [errors1, setErrors1] = useState({});
    const [errors, setErrors] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 30;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = transactionReports.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(transactionReports.length / itemsPerPage);
    console.log(currentItems)
 
    const handlePageChange = (newPage) => {
        if (newPage < 1 || newPage > totalPages) {
            return;
        }
        setCurrentPage(newPage);
    };
 
 
 
    const handleSubmit = async (e) => {
        e.preventDefault();
        let fromdat1 = '';
        if (fromdate && typeof fromdate === 'string' && fromdate.trim() !== '') {
            const [year, month, day] = fromdate.split('-');
            fromdat1 = `${day}-${month}-${year}`;
        } else {
            console.error('Invalid fromdate:', fromdate);
        }
        
        let todate1 = '';
        if (todate && typeof todate === 'string' && todate.trim() !== '') {
            const [year1, month1, day1] = todate.split('-');
            todate1 = `${day1}-${month1}-${year1}`;
        } else {
            console.error('Invalid todate:', todate);
        }
if (fromdate != "" || todate != ""){
    if (fromdate != "" && todate != ""){
 
      if(fromdate > todate) {
        setErrors1({
            fromdate: 'From Date must be less than or equal to To-Date',
            todate: 'To Date must be greater than or equal to From-Date',
            msisdn:'please check format'
          });
      }
 
      else{
        setErrors1({});
        const OPTIONS = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        };
    
        try {
            const response = await fetch(`${transactionurl}/ctopup-transaction-api/transactionsReports?msisdn=${msisdn}&fromDate=${fromdat1}&toDate=${todate1}&username=${username}`, OPTIONS);
          
            const data = await response.json();
            if (data.status === 200) {
                setTransactionReports(data.data);
            } else {
                setShowPopup(true);
                setTransactionpopup(data.message);   
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }
 
    }
}
   else if (msisdn !== ""){
    const OPTIONS = {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    };
    // ctopup-transaction-api/transactionsReports?msisdn=9550652706&fromDate=22-04-2024&toDate=22-04-2024&username=raghureddy@gmail.com
    try {
        const response = await fetch(`${transactionurl}/ctopup-transaction-api/transactionsReports?msisdn=${msisdn}&fromDate=${fromdat1}&toDate=${todate1}&username=${username}`, OPTIONS);
        const data = await response.json();
        if (data.status === 200) {
            setTransactionReports(data.data);
        } else {
            setShowPopup(true);
            setTransactionpopup(data.message);
            
        }
    } catch (error) {
        console.error('Error fetching data:', error);
    }
   }
     
    };
 
 
    const handleclick = () => {
        window.location.reload('');
    }
    const handleMsisdn = (e) => {
        const { name, value, type } = e.target;
        let processedValue = value;
    
        if (type === "tel") {
            processedValue = value.replace(/\D/g, ""); // Remove non-digit characters
            processedValue = processedValue.slice(0, 15); // Limit to 15 characters
        }
    
        setMsisdn(processedValue);
        setErrors({
            ...errors,
            [name]: value.trimStart() ? "" : `${name} is required`,
          });
      
    };
    
 
const handleOkPopup = () => {
    window.location.reload();
}

const today = new Date();
today.setHours(0, 0, 0, 0); // Remove time part

const sevenDaysAgo = new Date();
sevenDaysAgo.setDate(today.getDate() - 7);
sevenDaysAgo.setHours(0, 0, 0, 0);

// Format to YYYY-MM-DD
const formatDate = (date) => {
  return `${date.getFullYear()}-${(date.getMonth() + 1)
    .toString()
    .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
};

const formattedToday = formatDate(today);
const formattedSevenDaysAgo = formatDate(sevenDaysAgo);

console.log("Today:", formattedToday); // max date
console.log("7 days ago:", formattedSevenDaysAgo); // min date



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
console.log(formattedSelectedDate);
 
const handleFromDate = (e) => {
    setFromDate(e.target.value)
}
const handleToDate = (e) => {
    setTodate(e.target.value)
}
 
const handleDownload = () => {
    const headers = ['S.NO', 'Transaction Id', 'Dealer Id', 'Channel Type', 'Src Msisdn', 'Dest Msisdn', 'Amount', 'Date & Time', 'Modified Date & Time', 'Status'];
    const csvRows = [
        headers.join(','),
        ...transactionReports.map((item, index) => [
            index + 1,
            item.transactionId,
            item.dealerId,
            item.channelType,
            item.srcmsisdn,
            item.destmsisdn,
            item.productPrice,
            item.cdt,
            item.mdt,
            item.status
        ].join(','))
    ];
 
    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transaction_reports.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
 
 
 
    return (
        <>
            <form onSubmit={handleSubmit}>
            <h4 className='mt-3' >Transaction Reports</h4>
                <div className='card me-3' style={{ backgroundColor: 'lightgray' }}>
                  
                    <div className='row ms-4 mt-4 '>
                    <label className='form-label col-4 mt-0 mb-4'>
    Msisdn
    <span style={{ color: '#fc692a' }}>*</span>
    <input
        className='form-input '
        type="tel"
        placeholder='Enter Msisdn'
        minLength={10}
        maxLength={10}
        pattern="[0-9]*"
        required
        name="msisdn"
        onChange={handleMsisdn}
        value={msisdn}
    />
   {/* {errors1.msisdn && <p style={{ color: '#fc692a' , fontSize:'14px'  }}>{errors1.msisdn}</p>} */}
</label>

                      
                        <label className='form-label col-4 '>
                            From Date
                            <input className='form-input'
                                type="date"
                                name="fromdate"
                                placeholder='Enter From date'
                                onChange={handleFromDate}
                                value={fromdate}
                                    min={formattedSevenDaysAgo}
                                max={formattedSelectedDate}
                            ></input>
                             {errors1.fromdate && <p style={{ color: '#fc692a' , fontSize:'14px'  }}>{errors1.fromdate}</p>}
                        </label>
                        <label className='form-label col-4 '>
                            To Date
                            <input className='form-input'
                                type="date"
                                placeholder='Enter To Date'
                                name="todate"
                                onChange={handleToDate}
                                value={todate}
                                    min={formattedSevenDaysAgo}
                                max={formattedSelectedDate}
                            ></input>
                            {errors1.todate && <p style={{ color: '#fc692a' , fontSize:'14px' }}>{errors1.todate}</p>}
                        </label>
                    </div>
              
<div className='row m-2'>
    <div className='col ms-1'>
    <button className='border-0 rounded px-3 py-1 text-white m-1 ms-4' style={{ fontSize: '0.9rem'}}  type="submit">Search</button>
    <button className='border-0 rounded px-3 py-1 text-white m-1 ms-3' style={{ fontSize: '0.9rem'}}  type="submit" onClick={handleclick} >Cancel</button>
    </div>
</div>
                    {showPopup && (
            <div className="popup ">
              <div
                className="popup-content  d-flex justify-content-center align-items-center"
                style={{
                  boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #fc692a",
                }}
              >
                <p>{transactionpopup}</p>
                <button
                  className="border-0 rounded text-white m-3 "
                  onClick={handleOkPopup}
                >
                  OK
                </button>
              </div>
            </div>
          )}
                    {transactionReports !== null ? <>
                    
                        {transactionReports.length > 0 && (
                            
                            <div className='table-responsive m-3' >
                                <div className='row ' style={{float:'right'}}>
      <div className='col m-2' >
    <button className='border-0 rounded px-2 py-1 text-white m-1'
     type="submit" onClick={handleDownload}>Download</button>
    </div>
   </div>
                                <table className='table table-bordered '>
                                    <thead className='bordered-row'>
                                        <tr>
                                            <th>S.NO</th>
                                            <th>Transaction Id</th>
                                            <th>Dealer Id</th>
                                            <th>Channel Type</th>
                                            <th>Src Msisdn</th>
                                            <th>Dest Msisdn</th>
                                            <th>Amount</th>
                                            <th>Date & Time</th>
                                            <th>Modified Date & Time</th>
                                            <th>Status</th>
 
                                        </tr>
 
 
                                    </thead>
                                    <tbody>
 
                                        {currentItems.map((item, index) => (
                                            <tr key={index}>
                                                <td>{indexOfFirstItem + index + 1}</td>
                                                <td>{item.transactionId}</td>
                                                <td>{item.dealerId}</td>
                                                <td>{item.channelType}</td>
                                                <td>{item.srcmsisdn}</td>
                                                <td>{item.destmsisdn}</td>
                                                <td>{item.productPrice}</td>
                                                <td>{item.cdt}</td>
                                                <td>{item.mdt}</td>
                                                <td>{item.status}</td>
                                            </tr>
                                        ))}
 
                                    </tbody>
                                </table>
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
 
 
                            </div>)}
                    </> : (<>
                        <div className='table-responsive m-3' >
                            <table className='table table-bordered '>
                                <thead className='bordered-row'>
                                    <tr>
                                        <th>Transaction Id</th>
                                        <th>Dealer Id</th>
                                        <th>Channel Type</th>
                                        <th>Src Msisdn</th>
                                        <th>Dest Msisdn</th>
                                        <th>Amount</th>
 
                                        <th>Date & Time</th>
                                        <th>Modified Date & Time</th>
                                        <th>Status</th>
 
                                    </tr>
 
 
                                </thead>
                                <tbody>
                                    <tr><td colspan="9"> No Data Available</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </>)}
 
                </div>
            </form>
 
        </>
    );
};
 
export default TransactionReports;