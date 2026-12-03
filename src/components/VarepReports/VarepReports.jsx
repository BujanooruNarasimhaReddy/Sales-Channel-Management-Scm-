import React, { useState  , useEffect } from 'react';
import { getTransactionurl} from "../../ConfigLoader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
 
 
const VarepReports = () => {
    const username1 = localStorage.getItem("username");
    const username = username1.replace(/"/g, '');
const[msisdn,setmsisdn] = useState("");
     const [Transactionurl, setTransactionurl] = useState("");
       useEffect(() => {
            const fetchtransactionurl = async () => {
              try {
                const url = await getTransactionurl();
                setTransactionurl(url);
              } catch (error) {
                console.error("Error fetching base URL:", error);
              }
            };
         
            fetchtransactionurl();
          }, []);
const[vareppopup,setVareppopup] = useState("");
const [showPopup, setShowPopup] = useState(false);
    const [varepreports, setVarepreports] = useState([]);
    const [denomination, setDenomination] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 30;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = varepreports.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(varepreports.length / itemsPerPage);
    console.log(currentItems)
    
    const handlePageChange = (newPage) => {
      if (newPage < 1 || newPage > totalPages) {
        return;
      }
      setCurrentPage(newPage);
    };
  
     
 
 
 
    const handleSubmit = async (e) => {
        e.preventDefault();
        const OPTIONS = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        };
        
        try {
            const response = await fetch(`${Transactionurl}/ctopup-transaction-api/varepTransactions?msisdn=${msisdn}&denom=${denomination}&username=${username}`, OPTIONS);
            const data1 = await response.json();
 
            if (data1.status == 200) {
                setVarepreports(data1.data);
            }else {
                setShowPopup(true);
                setVareppopup(data1.message);
                  
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
 
    const handleMsisdn = (e) => {
        const { name, value, type } = e.target;
        let processedValue = value;
 
        // Apply maxlength validation for "tel" type input
        if (type === "tel") {
          processedValue = value.replace(/\D/g, ""); // Remove non-digit characters
          processedValue = processedValue.slice(0, 15); // Limit to 15 characters
        }
        setDenomination(processedValue);
    };
 
    const handleCancel = () =>{
        // window.location.reload('');

        setDenomination("");
        setmsisdn("");
    }
  
const handleMsisdn1 = (e) => {
    const { name, value, type } = e.target;
    let processedValue = value;
 
    // Apply maxlength validation for "tel" type input
    if (type === "tel") {
      processedValue = value.replace(/\D/g, ""); // Remove non-digit characters
      processedValue = processedValue.slice(0, 15); // Limit to 15 characters
    }
    setmsisdn(processedValue);
}
 
const handleOkPopup = () => {
    // window.location.reload();
    setShowPopup(false);
    setDenomination("");
    setmsisdn("");
}
 
    return (
        <>
            <form  className='mt-3'  onSubmit={handleSubmit}>
            <h4>Multi Recharge Reports</h4>
                <div className='card me-3' style={{ backgroundColor: 'lightgray' }}>
      
                   <div className='row m-2'>
          <label className='form-label col-4'>
           Mssidn<span style={{ color: '#fc692a' }}>*</span>
            <input
              className='form-input '
              type="tel"
              name='msisdn'
              minLength={10}
           maxLength={10}
           disabled = {showPopup}
              required
              placeholder="Enter Agent Ctopup Number"
              value={msisdn}
              onChange={handleMsisdn1}
            />
          </label>
                   <label className='form-label col-4 '>
                            Denomination
                            <span style={{ color: '#fc692a' }}>*</span>
                            <input
                                className='form-input'
                                type="tel"
                                placeholder='Enter Denomination'
                                required
                                name="denomination"
                                disabled = {showPopup}
                                maxLength={5}
                                pattern="[0-9]*"
                                onChange={handleMsisdn}
                                value={denomination}
                            />
                        </label>
                        
                 
                   <div className='row m-2'>
 
                   <button className='border-0 col-1 rounded py-1 text-white mt-4' 
                       disabled = {showPopup}
                   type="submit">Search</button>
                        <button className='border-0 col-1 rounded py-1 text-white mt-4 ms-3' 
                            disabled = {showPopup}
                        type="submit" onClick={handleCancel}>Cancel</button>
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
                <p>{vareppopup}</p>
                <button
                  className="border-0 rounded text-white m-3 "
                  onClick={handleOkPopup}
                >
                  OK
                </button>
              </div>
            </div>
          )}
 
                    {varepreports !== null ? <>
                        {varepreports.length > 0 && (
                            <div className='table-responsive m-3' >
 
                                <table className='table table-bordered '>
                                    <thead className='bordered-row'>
                                        <tr>
                                        <th>S.NO</th>
                                            <th>Channel Type</th>
                                            <th>CDT</th>
                                            <th>Dealer Id</th>
                                            <th>Dest Msisdn </th>
                                            <th>Src Msisdn</th>
                                            <th>mdt </th>
                                             <th>Mdt</th>
                                            <th>Product Price</th>
                                            <th>Status</th>
                                        </tr>
 
 
                                    </thead>
                                    <tbody>
 
 
                                        {currentItems.map((item, index) =>(
                                            <tr key={index}>
                                               <td>{indexOfFirstItem + index + 1}</td>
                                                <td>{item.channelType}</td>
                                                <td>{item.cdt}</td>
                                                <td>{item.dealerId}</td>
                                                <td>{item.destmsisdn}</td>
                                                <td>{item.srcmsisdn}</td>
                                                <td>{item.mdt}</td>
                                                <td>{item.transactionId}</td>
                                                <td>{item.productPrice}</td>
                                                 <td>{item.status}</td>
 
                                               
                                            </tr>
                                        ))}
 
                                    </tbody>
                                </table>
 
 
                               
                            </div>)}
                    </> : (<>
                        <div className='table-responsive m-3' >
                            <table className='table table-bordered '>
                                <thead className='bordered-row'>
                                    <tr>
                                        <th>Transaction Id</th>
                                        <th>Dealer Id</th>
                                        <th>Amount</th>
                                        <th>Before Balance </th>
                                        <th>After Balance</th>
                                        <th>Transaction Type</th>
                                        <th>Date & Time</th>
                                    </tr>
 
 
                                </thead>
                                <tbody>
                                    <tr><td colspan="7"> No Data Available</td></tr>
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
 
 
 
                        </div>
                    </>)}
 
                </div>
 
            </form>
 
        </>
    );
};
 
export default VarepReports;