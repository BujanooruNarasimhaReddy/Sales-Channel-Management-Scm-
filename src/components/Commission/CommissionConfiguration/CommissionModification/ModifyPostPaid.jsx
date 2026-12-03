import React from 'react'
import { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom';
// import Baseurl, { baseurlotp, Plansurl, Userurl } from '../../../Baseurl';
   import {getUserurl , getbaseurlotp , getPlansurl } from "../../../../ConfigLoader";
function ModifyPostPaid() {

   const [Userurl, setUserurl] = useState("");
            const [baseurlotp, setbaseurlotp] = useState("");
            const [Plansurl , setPlansurl] = useState("");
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
    const history = useNavigate();
    const username1 = localStorage.getItem("username");
    const username = username1.replace(/"/g, "");

    const [selllerlevel , setsellerlevel] = useState([]);
    const [circles, setCircles] = useState([]);
    const [selectedCircle, setSelectedCircle] = useState("");
    const [category1, setCategory] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [errors, setErrors] = useState("");
    const [showOtpPopup, setShowOtpPopup] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [modify, setModify] = useState("");
    const [inputs, setInputs] = useState({
      sellerLevel:"",
      circleId : "",
   categoryId:"",
  //  commission_type:'1',  

      })
 
      useEffect(() => {
       
        fetchCategory();
    
      }, [baseurlotp]);
 
    const fetchCategory = async () => {
        try {
          const response = await fetch(`${baseurlotp}/masterdata-db-api/getCategory`);
          const datact = await response.json();
          setCategory(datact.data);
        } catch (error) {
          console.error("Error fetching circles:", error);
        }
      };
      console.log(category1);
    
      const handleCategoryChange = (event) => {
        let selectedCategoryId = event.target.value;
        setSelectedCategory(selectedCategoryId);
        console.log(" category " + selectedCategoryId)
        setInputs((inputs) => ({
          ...inputs,
          categoryId: selectedCategoryId
    
        }));
        const { name, value } = event.target;
        setErrors({ ...errors, [name]: value.trim() ? "" : `${name} is required` });
      };
    console.log(selectedCategory);
      const HandleSeller = (event) => {
        let selllerlevel = event.target.value;
        setsellerlevel(selllerlevel);
        setInputs((inputs) => ({
          ...inputs,
          sellerLevel: selllerlevel
        }));
        const { name, value } = event.target;
        setErrors({ ...errors, [name]: value.trimStart() ? "" : `${name} is required` });
      }
      console.log(selllerlevel);
      const handleCircleChange = (event) => {
        let selectedCircleId = event.target.value;
        setSelectedCircle(selectedCircleId);
        console.log(" circles " + selectedCircleId)
        setInputs((inputs) => ({
          ...inputs,
          circleId: selectedCircleId
        }));
    
        const { name, value } = event.target;
        setErrors({ ...errors, [name]: value.trim() ? "" : `${name} is required` });
      };
 
      console.log(selectedCircle);
      const handleSubmit = async (e) => {
        e.preventDefault();
        const OPTIONS = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        };
        
        try {
            const response = await fetch(`${Plansurl}/ctopup-product-api/fetchPostpaidCommission?circleId=${inputs.circleId}&category=${inputs.categoryId}&sellerLevel=${selllerlevel}&username=${username}`, OPTIONS);
            const data = await response.json();
            console.log("modify  commisision response 33" +JSON.stringify(data))
            setModify(data.message);
            if (data.status == 200) {
                setShowPopup(true);
                setShowOtpPopup(true);
                history('/Postpaidedit', { state: { apiData: data } });
            }
             else {
                setShowOtpPopup(true);
                 setShowPopup(true);
                setModify(data.message);
             
            }
        } catch (error) {
            console.error('Error:', error);
    
        }
    };
 
    const handleClosePopup = () => {
      window.location.href = '/ModifyPostPaid';
  }
  
      const handleChange = (event) => {
        const { name, value, type } = event.target;
    
        let processedValue = value;
        if (type === "tel") {
          // processedValue = value.replace(/\D/g, "");
          processedValue = processedValue.slice(0, 5);
        }
        setInputs({
          ...inputs,
          [name]: processedValue.trim(),
          
        }, );
    
        // setInputs((prevInputs) => ({ ...prevInputs, [name]: processedValue }));
        setErrors({ ...errors, [name]: processedValue.trim() ? "" : `${name} is required` });
    
      };
 

            const zoneid = localStorage.getItem("zoneid");
  let zoneId = "";

  if (zoneid) {
    zoneId = zoneid.replace(/"/g, "");
  }
  const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');

// Circles API //
 const fetchCircles = async () => {
  const OPTIONS = {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  };
  try {
    const response = await fetch(`${Userurl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsid}`, OPTIONS);
    const data = await response.json();
    if (response.ok && data.data) {
      setCircles(data.data);
    } else {
      setCircles([]);
    }
  } catch (error) {
    setCircles([]);
    console.error('Error fetching circles:', error);
  }
};

const fetchCircless = async () => {
  try {
    const response = await fetch(`${baseurlotp}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`);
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
useEffect(() => {
  // Defensive: Only fetch if required values are present
  if (RoleId && zoneId && hrmsid) {
    if (RoleId === "1"   ) {
       fetchCircless();
     
    } else {
      fetchCircles();
    }
  } else {
    setCircles([]);
  }
}, [RoleId, zoneId, hrmsid , baseurlotp]);

   

 
const handleCancel = () => {
window.location.href="/ModifyPostPaid"
}


 
  return (

    <>
    <div className="head mt-3 ">
      <h3>Modify Postpaid  </h3>
    </div>
    <div className='card  me-3' style={{  backgroundColor: 'lightgray' }}>
    
    <form onSubmit={handleSubmit} >
    <div className='row m-2 mt-3'>
    <label
            htmlFor="circleDropdown"
            className="col-sm col-md col-lg col-xl col-xxl form-label"
          >
            Circle Name<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="circleDropdown"
              required
              onChange={handleCircleChange}
              disabled = {showOtpPopup}
              name="circleId"
              value={inputs.circleId}
            >
              <option value="">Select Circle </option> {/* Default option */}
              {circles.map((circle) => (
                <option key={circle.circleId} value={circle.circleId}>
                  {circle.circleName}
                </option>
              ))}
            </select>
            {errors.circleId ? <p style={{ color: "#fc692a" }}>
              {errors.circleId}</p> : ''}
          </label>
          <label className="col-4 form-label">
            Category<span style={{ color: '#fc692a' }}>*</span>
            <select
              className="form-select"
              id="categoryDropdown"
              required
              disabled = {showOtpPopup}
              onChange={handleCategoryChange}
              name="categoryId"
              value={inputs.categoryId}  // Use value instead of inputs
            >
              <option value="">Select Category</option>
              {category1.map((categoryItem) => (
                <option
                  key={categoryItem.category_id}
                  value={categoryItem.category_id}
                >
                  {categoryItem.categoryShortName}
                </option>
              ))}
            </select>
          </label>
          <label className='form-label col-4' htmlFor="SellerDropdown">Seller Level <span style={{ color: '#fc692a' }}>*</span>
              <select className='form-select'
                onChange={HandleSeller}
                name='sellerLevel'
                required
                value={inputs.sellerLevel}>
                <option value="">Select Seller</option>
                <option value="1">Franchise</option>
                <option value="2">Sub-Franchise</option>
                <option value="3">Retailer</option>
              </select>
            </label>
        </div>
        <div className="row m-2 ms-4 mb-4">
       <button className='border-0 col-1 rounded py-1 text-white mt-2' type="submit">Submit</button>
                    <button className='border-0 col-1 rounded py-1 text-white mt-2 ms-4'  type="button" onClick={handleCancel}>Cancel</button>
 
        </div>
       
        </form>
        {showPopup && (
                    <div className="popup ">
                        <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                            <p>{modify}</p>
                            <button
                                className='border-0 rounded text-white m-3 '
                                onClick={handleClosePopup}>OK</button>
                        </div>
                    </div>
                )}
        </div>
        </>
  )
}
export default ModifyPostPaid