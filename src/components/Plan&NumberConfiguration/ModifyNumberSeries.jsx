
import React, { useState , useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Use useHistory instead of useNavigate
// import Baseurl, { baseurlotp } from '../Baseurl';
   import {getbaseurlotp  } from "../../ConfigLoader"; 
const ModifyNumberseries = () => {

    const [baseurlotp, setbaseurlotp] = useState("");
          useEffect(() => {
                        const fetchbaseurlotp = async () => {
                          try {
                            const url = await getbaseurlotp();
                            setbaseurlotp(url);
                          } catch (error) {
                            console.error("Error fetching base URL:", error);
                          }
                        };
                     
                        fetchbaseurlotp();
                      }, []);
  

  const history = useNavigate(); // Initialize useHistory hook
  const [value, setValue] = useState({
    "mobile": ""
  });
  const username1 = localStorage.getItem("username");
  const username = username1.replace(/"/g, "");
  const [showPopup, setShowPopup] = useState(false);
  const [dealercreated, setDealercreated] = useState("");
  const handleButtonClick = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    const mobileNumber = value['mobile']; // Get the mobile number from state
 
    const OPTIONS = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
     
    };
 
    // Make fetch request to your backend API
    try {
        const response = await fetch(`${baseurlotp}/masterdata-db-api/getnumberseries?username=${username}&series=${mobileNumber}` , OPTIONS);
 
        console.log(response);
      const deData = await response.json();
 
      console.log(deData)
      if (deData.status == 200) {
        history('/ModifyNumberseriesEdit', { state: { apiData: deData } });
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
    // window.location.href = '/ModifyNumberseries'
    history('/ModifyNumberseries');
    setShowPopup(false);
  setValue ({
    "mobile": ""
  });
 
  };
 
  return (
    <div className='container  mt-3 '>
      <div className="head">
          <h5>Modify Number Series</h5>
        </div>
      <div className='card me-3' style={{ backgroundColor: 'lightgray' }}>
        
        <form className='m-2 row' onSubmit={handleButtonClick}>
          <label className='form-label col-4 m-4 p-1'>
           Enter Number Series<span style={{ color: '#fc692a' }}>*</span> <br />
            <input
              className='form-input'
              type='tel'
              name='mobile'
              value={value.mobile}
              disabled={showPopup}
              placeholder=' Enter Number Series'
              pattern="[0-9]*"
                 
                  maxLength={8}
              onChange={handleChange}
              required
            />
          </label>
        
          <button
            style={{ backgroundColor: "#fc692a" }}
            className="btn text-white my-5 col-1"
            type="submit"
          >
            Search
          </button>
        </form>
        {showPopup && (
            <div className="popup ">
              <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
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
 
 
export default ModifyNumberseries;