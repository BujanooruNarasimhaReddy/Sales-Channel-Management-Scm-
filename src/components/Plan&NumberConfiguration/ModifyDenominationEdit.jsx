import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import Baseurl, { baseurlotp, Plansurl, Userurl } from '../Baseurl';
   import {getUserurl , getbaseurlotp , getPlansurl } from "../../ConfigLoader";
const ModifyDenominationEdit = () => {


     const [Plansurl , setPlansurl] = useState("");
          const [Userurl, setUserurl] = useState("");
                  const [baseurlotp, setbaseurlotp] = useState("");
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
                   useEffect(() => {
                     const fetchPlansUrl = async () => {
                       try {
                         const url = await getPlansurl();
                         setPlansurl(url);
                       } catch (error) {
                         console.error("Error fetching base URL:", error);
                       }
                     }; 
                     fetchPlansUrl();
                   }, []);
                 

    const hrmsid1 = localStorage.getItem("hrmsid");
    const hrmsid = hrmsid1.replace(/"/g, '');
 

  
   let history = useNavigate();
    const [inputs, setInputs] = useState({
        price: '',
        circleId : '',
        planType : '',
    });
 
    const [circles, setCircles] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    const [denomination, setDenomination] = useState("");
 
 
    const handlesubmit = async (e) => {
        e.preventDefault();
 
        const OPTIONS = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
 
        };
        
        try {
            const response = await fetch(`${Plansurl}/ctopup-product-api/rechargePlan?price=${inputs.price}&circleId=${inputs.circleId}&planType=${inputs.planType}`, OPTIONS);
            const data = await response.json();
            console.log("modify response 33" +   data)
            if (data.status === 200) {
          
                history('/ModifyDenomination', { state: { apiData: data } });
            } else {
              
                setShowPopup(true);
                setDenomination(data.message)
            }
        } catch (error) {
            console.error('Error:', error);
            // Handle network or other errors here
        }
    };
 




     const zoneid = localStorage.getItem("zoneid");
  let zone_id = "";

  if (zoneid) {
    zone_id = zoneid.replace(/"/g, "");
  }
    const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');
  console.log("pavan"+RoleId);
 
    // Circles API //
    const fetchCircles = async () => {
        const OPTIONS = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        };
       
        try {
            const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsid}`, OPTIONS);
            const data = await response.json();
            
            if (response.ok) {
                setCircles(data.data);
            } else {
                setCircles([]);
            }
        } catch (error) {
            setCircles([]);
            console.error('Error fetching circles:', error);
        }
    };
              const [selectedCircle, setSelectedCircle] = useState([]);
    useEffect(() => {
    // Defensive: Only fetch if required values are present
    if (RoleId && zone_id && hrmsid) {
      if (RoleId === "1"   ) {
         fetchCircless();
       
      } else {
        fetchCircles();
      }
    } else {
      setCircles([]);
    }
  }, [RoleId, zone_id, hrmsid , baseurlotp , Userurl]);

  const fetchCircless = async () => {
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${zone_id}`);
    const data1 = await response.json();
    if (response.ok && data1.data) {
      setCircles(data1.data);
    } else {
      setCircles([]);
    }
    setSelectedCircle("");
  } catch (error) {
    setCircles([]);
    console.error("Error fetching circles:", error);
  }
};
 
 
    const handleChange1 = (event) => {
        const { name, value, type } = event.target;
        let processedValue = value;
        if (type === "tel") {
            processedValue = value.replace(/[^\d.]/g, "");
            processedValue = processedValue.slice(0, 15);
        }
        setInputs({
            ...inputs,
            [name]: processedValue.trimStart(),
        });
      
    };
 
  const handleCancel = () => {
    // window.location.reload("");

    setInputs({
        price: '',
        circleId : '',
        planType : '',
    });
    
  }
  const handleClosePopup = () => {
    // window.location.href = '/ModifyDenominationEdit';
    // history = '/ModifyDenominationEdit';
    setShowPopup(false);
    setInputs({
        price: '',
        circleId : '',
        planType : '',
    });
    
}
    return (
<>
        <div className="head mt-3">
        <h3>Modify Denomination  </h3>
    </div>
        <div className='card me-3 ' style={{ backgroundColor: 'lightgray' }}>
           
            <form onSubmit={handlesubmit}>
                <div className='row m-2 mt-4'>
                    <label className='form-label col-4'>
                        Amount
                        <span style={{ color: '#fc692a' }}>*</span>
                        <input
                            className='form-input'
                            type="tel"
                            placeholder='Enter Amount'
                            name="price"
                            required
                                        disabled = {showPopup}
                            maxLength={6}
                            value={inputs.price}
                            onChange={handleChange1}
                        />
   
                    </label>
                    <label className='form-label col-4' htmlFor="circleDropdown">
                    Circle Name<span style={{ color: '#fc692a' }}>*</span>
                        <select
                            className='form-select'
                            id='circleDropdown'
                            required
                            onChange={handleChange1}
                            disabled = {showPopup}
                            name='circleId'
                            value={inputs.circleId}
                        >
                            <option value="">Select Circle</option>
                                                      {Array.isArray(circles) && circles.map((circle) => (
  <option key={circle.circleId} value={circle.circleId}>
    {circle.circleName}
  </option>
))}
                        </select>
 
                    </label>
                    <label className='form-label col-4 '>Plan Type <span style={{ color: '#fc692a' }}>*</span>
              <select
                className='form-select mt-1'
                name="planType"
                required
                value={inputs.planType}
                disabled = {showPopup}
                onChange={handleChange1}
              >
                <option value="">--Select--</option>
                <option value="1"> TOPUP</option>
                <option value="2"> RECHARGE</option>
                {/* <option value="3">CHILLER TOPUP</option> */}
              </select>
 
            </label>
                </div>
                <div className='row m-2'>
                    <button className='border-0 col-1 rounded py-1 text-white mt-2 mb-2 ms-3 me-2' type="submit">Submit</button>
                    <button className='border-0 col-1 rounded py-1 text-white mt-2 mb-2 ms-2'  type="button" onClick={handleCancel}>Cancel</button>
                </div>
                {showPopup && (
                    <div className="popup ">
                        <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                            <p>{denomination}</p>
                            <button
                                className='border-0 rounded text-white m-3 '
                                onClick={handleClosePopup}>OK</button>
                        </div>
                    </div>
                )}
            </form>
        </div>
        </>
    )
}
 
export default ModifyDenominationEdit;