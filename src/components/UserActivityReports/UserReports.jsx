import React, { useState, useEffect } from 'react';
// import Baseurl, { getUserurl } from '../Baseurl';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import {getUserurl , getbaseurlotp} from "../../ConfigLoader"
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
 
const UserReports = () => {
  const [Userurl, setUserurl] = useState("");
  useEffect(() => {
    const fetchUserurl = async () => {
      try {
        const url = await getUserurl();
        setUserurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
 
    fetchUserurl();
  }, []);

  const username1 = localStorage.getItem("username");
  const gui_user = username1.replace(/"/g, '');
  const [username, setUsername] = useState('');
  const [operation1, setOperation1] = useState([]);
  const [fromdate, setFromDate] = useState('');
  const [todate, setTodate] = useState('');
  const [userreports, setUserreports] = useState([]);
  const [userreports1, setUserreports1] = useState([]);
  const [userpopup, setUserpopup] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOperation, setSelectedOperation] = useState("");
  const [buttonClicked, setButtonClicked] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 30;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = userreports.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(userreports.length / itemsPerPage);
 
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) {
      return;
    }
    setCurrentPage(newPage);
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setUserreports1([]);
    setSearchQuery('');
    const inputDate = fromdate;
    const [year, month, day] = inputDate.split('-');
    const fromdat1 = `${day}-${month}-${year}`;
    const inputDate1 = todate;
    const [year1, month1, day1] = inputDate1.split('-');
    const todate1 = `${day1}-${month1}-${year1}`;
 
    const OPTIONS = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    };
 
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/userActivityReport?username=${username}&fromdate=${fromdat1}&todate=${todate1}&guiUser=${gui_user}`, OPTIONS);
      const data1 = await response.json();
      console.log("User Activity" +JSON.stringify(data1));
      if (data1.status === 200) {
        setUserreports(data1.data);
        setUserreports1(data1.data);
        setButtonClicked(true);
      } else {
        setShowPopup(true);
        setUserpopup(data1.message);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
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
 
  const handleUsername = (e) => {
    setUsername(e.target.value);
  };
 
  const handleFromDate = (e) => {
    setFromDate(e.target.value);
  };
 
  const handleToDate = (e) => {
    setTodate(e.target.value);
  };
 
  const handleOkPopup = () => {
    window.location.reload();
  };
 
  const handleSearchChange = (e) => {
    const { value } = e.target;
    setSelectedOperation(value);
    setSearchQuery(value);
  };
 
  const filterSearch = () => {
    let filteredBalance = [...userreports1];
    const operationFilter = selectedOperation.replace(/"/g, "").trim();
 
    if (operationFilter) {
      filteredBalance = filteredBalance.filter(
        (item) => item.transaction_type === operationFilter
      );
      setUserreports(filteredBalance);
    }
  };
 
  useEffect(() => {
    if (userreports1.length > 0) {
      const opera = userreports1.map(item => item.transaction_type);
      const uniqueTransaction_type = [...new Set(opera)];
      setOperation1(uniqueTransaction_type);
    }
  }, [userreports1]);
 
  const exportToCSV = (data, fileName) => {
    const csvData = [];
    const headers = ['S.No', 'User Name', 'Msisdn', 'Date&Time', 'Dealer Id', 'Operation Type', 'Transaction Id', 'IP Address', 'Remarks'];
    csvData.push(headers);
    
    data.forEach((item, index) => {
      const row = [
        index + 1,
        item.gui_user,
        item.dest_msisdn,
        item.cdt,
        item.dealer_id,
        item.transaction_type,
        item.transaction_id,
        item.ip,
        item.remarks
      ];
      csvData.push(row);
    });
  
    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  };
  
  // Usage within a React component
  const YourComponent = ({ currentItems }) => {
  
    const handleExport = () => {
      exportToCSV(currentItems, 'user_activity_report.csv');
    };
  };
 
 
  return (
    <>
      <form className=' mt-3' onSubmit={handleSubmit}>
      <h4 > User Activity Report </h4>
        <div className='card  me-3' style={{ backgroundColor: 'lightgray'}} >
         
          <div className='form-group'>
            <label className='form-label col-3 m-3'>
              Username
              <span style={{ color: '#fc692a' }}>*</span>
              <input className='form-input'
                type="text"
                placeholder='Enter Username'
                required
                name="username"
                onChange={handleUsername}
                value={username}
              ></input>
            </label>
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
            <label className='form-label col-3 m-3'>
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
            <button className='border-0 col-1 rounded py-1 text-white m-3' type="submit">Search</button>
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
                <p>{userpopup}</p>
                <button
                  className="border-0 rounded text-white m-3 "
                  onClick={handleOkPopup}
                >
                  OK
                </button>
              </div>
            </div>
          )}
 
  {buttonClicked && userreports !== null && (
  <div className='m-3' style={{overflow: 'scroll' }}>
 
    {/* Search and Download Buttons - FIXED */}
    <div className="d-flex flex-wrap align-items-center justify-content-between mb-3">
      <label className="mb-2 me-2">
        Search
        <select
          className='form-select'
          onChange={handleSearchChange}
          name="searchQuery"
          value={searchQuery}
        >
          <option value="">--Select Operation--</option>
          {operation1.map((type, index) => (
            <option key={index} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <div className="d-flex align-items-center">
        <button
          className="btn btn-primary me-2"
          type="button"
          onClick={filterSearch}
        >
          Search
        </button>
        <button
          className="btn btn-success"
          onClick={() => exportToCSV(userreports, 'userreports.csv')}
        >
          Download
        </button>
      </div>
    </div>
 
    {/* Scrollable Table Section */}
    <div className='custom-scroll' style={{ maxHeight: '400px', overflow: 'scroll' }}>
      <table className='table table-bordered table-hover' >
        <thead className='bordered-row' style={{ position: 'sticky', top: 0, backgroundColor: '#fc692a', zIndex: 1  }}>
          <tr>
            <th>S.No</th>
            <th>User Name</th>
            <th>Msisdn</th>
            <th>Date&Time</th>
            <th>Dealer Id</th>
            <th>Operation Type</th>
            <th>Transaction Id</th>
            <th>IP Address</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {userreports.length > 0 ? (
            currentItems.map((item, index) => (
              <tr key={index}>
                <td>{indexOfFirstItem + index + 1}</td>
                <td>{item.gui_user}</td>
                <td>{item.dest_msisdn}</td>
                <td>{item.cdt}</td>
                <td>{item.dealer_id}</td>
                <td>{item.transaction_type}</td>
                <td>{item.transaction_id}</td>
                <td>{item.ip}</td>
                <td>{item.remarks}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No data available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
 
    {/* Pagination */}
    <div className="pagination mt-3 d-flex justify-content-end align-items-center">
      <FontAwesomeIcon
        icon={faAngleLeft}
        className="arr"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      />
      <div className='mx-2'>
        <span>{currentPage} of {totalPages}</span>
      </div>
      <FontAwesomeIcon
        icon={faAngleRight}
        className="arr"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      />
    </div>
  </div>
)}
 
        </div>
      </form>
 
    
    </>
  );
};
 
export default UserReports;
 
 
 