import React, { useState , useEffect , useMemo } from 'react';
import { useNavigate } from 'react-router-dom'; // Use useHistory instead of useNavigate
 import {getDealerUrl, getTransactionurl  } from "../../ConfigLoader"

function BulkRechargeReport() {
   const [Bulkdata, setBulkdata] = useState([]);
  const [Transactionurl, setTransactionurl] = useState("");
const sortedBulkData = useMemo(() => {
  if (!Bulkdata) return [];
  
  return [...Bulkdata].sort((a, b) => {
    if (!a.cdt) return 1;
    if (!b.cdt) return -1;
    return new Date(b.cdt) - new Date(a.cdt); // DESC order
  });
}, [Bulkdata]);
   useEffect(() => {
     const fetchUrls = async () => {
       try {
       
         const urlt = await getTransactionurl();
        
          setTransactionurl(urlt);
       } catch (error) {
         console.error("Error fetching base URL:", error);
       }
     };
     fetchUrls();
     
   }, [Transactionurl]);
 
 const handleDownload = async (fileName) => {
  try {
    const response = await fetch(
      `${Transactionurl}/ctopup-transaction-api/prepaidRequestBulk/download/${fileName}`
    );

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();

  } catch (error) {
    console.error("Error:", error);
  }
};

  let history = useNavigate(); // Initialize useHistory hook
  const [value, setValue] = useState({
    "mobile": ""
  });
  const username1 = localStorage.getItem("username");
  const username = username1.replace(/"/g, '');
console.log(username);
  const [showPopup, setShowPopup] = useState(false);
  const [dealercreated, setDealercreated] = useState("");
const handleButtonClick = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    const mobileNumber = value['mobile']; 
    // Get the mobile number from state
    // Make fetch request to your backend API
    try {
      const response = await fetch(`${Transactionurl}/ctopup-transaction-api/prepaidRequestBulk?srcmsdinid=${mobileNumber}`);
      console.log(response);
      const deData = await response.json();
const data = deData.data;
      console.log(data)
      if (deData.statusCode == 2000) {
      
       setBulkdata(deData.data)
      }
      else {
        console.error('Failed to fetch dealer data');
        setShowPopup(true);
        console.log(deData);
        setDealercreated(deData.message);
        // window.location.href='/ModifyDealer';
      }
    }
    catch (error) {
      console.error('Error:', error);
    }
  };


  const handleChange = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;
    if (type === "tel") {
      processedValue = value.replace(/\D/g, "");
      processedValue = processedValue.slice(0, 15);
    }
    if (name === "mobile") {
      setValue((prevValues) => ({ ...prevValues, [name]: processedValue.trimStart() }));
    } else {
    };
  };
  

  const handleClosePopup = () => {
    setShowPopup(false);
    setValue({
      "mobile": ""
    });


  };

  return (
    <div className='container mt-3 mb-5'>
         <div className="head text-black">
          <h5>Bulk Recharge Report</h5>
        </div>
      <div className='card me-3' style={{ backgroundColor: 'lightgray' }}>
     
        <form className='m-2 mb-0 ' onSubmit={handleButtonClick}>
          <label className='form-label  m-4 p-1'>
            Source Msisdn<span style={{ color: '#FE7235' }}>*</span> <br />
            <input
              className='form-input'
              type='tel'
              name='mobile'
              value={value.mobile}
              placeholder='Enter Source Msisdn'
              pattern="[0-9]*"
                maxLength={10}
                minLength={10}
              onChange={handleChange}
              required
            />
          </label>
           <button
            style={{ backgroundColor: "#FE7235" }}
            className="btn text-white my-5"
            type="submit"
          >
            Search
          </button>

          
         
         
        </form>
{Array.isArray(sortedBulkData) && sortedBulkData.length > 0 ? (
  <div
    className="scrollbar-visible"
    style={{ width: "98%", overflowX: "auto" }}
  >
    <table className="table table-bordered m-3">
      <thead className="bordered-row">
        <tr>
          <th>ID</th>
          <th>GUI User</th>
          <th>CSV File</th>
          <th>CDT</th>
          <th>Fail Count</th>
          <th>Success Count</th>
          <th>File Name</th>
          <th>MDT</th>
          <th>SRC Msisdn</th>
          <th>Status</th>
          <th>Report Download</th>
        </tr>
      </thead>

      <tbody>
        {sortedBulkData.map((item) => (
          <tr key={item.id ?? Math.random()}>
            <td>{item?.id ?? "-"}</td>
            <td>{item?.gui_user ?? "-"}</td>
            <td>{item?.csvFile ?? "-"}</td>
            <td>
              {item?.cdt
                ? new Date(item.cdt).toISOString().slice(0, 10)
                : "-"}
            </td>
            <td>{item?.failedCount ?? "-"}</td>
            <td>{item?.successCount ?? "-"}</td>
            <td
              style={{
                whiteSpace: "normal",
                wordBreak: "break-word",
                maxWidth: "150px",
              }}
            >
              {item?.fileName ?? "-"}
            </td>
            <td>
              {item?.mdt
                ? new Date(item.mdt).toISOString().slice(0, 10)
                : "-"}
            </td>
            <td>{item?.srcMsisdn ?? "-"}</td>
            <td>{item?.status ?? "-"}</td>
             <td>
  <button
    className="border-0 rounded text-white m-3"
    onClick={() => handleDownload(item?.fileName)}
  >
    Download
  </button>
</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
) : (
<p></p>
)}

         {showPopup && (
            <div className="popup ">
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #FE7235' }}>
                <p>{dealercreated}</p>
                <button
                  className='border-0 rounded text-white m-3 '
                  onClick={handleClosePopup}>OK</button>
              </div>
            </div>
          )}
      </div>
    </div>
  );
}


export default BulkRechargeReport;
