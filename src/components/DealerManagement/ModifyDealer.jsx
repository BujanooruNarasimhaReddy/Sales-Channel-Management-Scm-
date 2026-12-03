import React, { useState , useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Use useHistory instead of useNavigate
// import Baseurl, { DealerUrl } from '../Baseurl';
 import {getDealerUrl  } from "../../ConfigLoader"
function ModifyDealer() {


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
      const response = await fetch(`${DealerUrl}/ctopup-dealer-api/fetchDealer?mobile=${mobileNumber}&gui_username=${username}`);
      console.log(response);
      const deData = await response.json();

      console.log(deData)
      if (deData.status == 200) {
        history('/ModifyDealerEdit', { state: { apiData: deData } });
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
    <div className='container mt-3'>
         <div className="head text-black">
          <h5>SEARCH DEALER</h5>
        </div>
      <div className='card me-3' style={{ backgroundColor: 'lightgray' }}>
     
        <form className='m-2 ' onSubmit={handleButtonClick}>
          <label className='form-label  m-4 p-1'>
            Authorised mobile Number<span style={{ color: '#FE7235' }}>*</span> <br />
            <input
              className='form-input'
              type='tel'
              name='mobile'
              value={value.mobile}
              placeholder='Enter Authorised mobile Number'
              pattern="[0-9]*"
                maxLength={10}
                minLength={10}
              onChange={handleChange}
              required
            />
          </label>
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
          <button
            style={{ backgroundColor: "#FE7235" }}
            className="btn text-white my-5"
            type="submit"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
}


export default ModifyDealer;
