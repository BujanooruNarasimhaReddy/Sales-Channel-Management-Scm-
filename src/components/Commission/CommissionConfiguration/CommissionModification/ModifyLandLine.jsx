import { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom';
import Baseurl, { baseurlotp, Plansurl, Userurl } from '../../../Baseurl';
 import Landlineedit from "./Landlineedit";
    import {getUserurl , getbaseurlotp , getPlansurl } from "../../../../ConfigLoader";
const  ModifyLandLine = ()  => {
 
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
    let hrmsid = '';
    if(hrmsid1){
    hrmsid = hrmsid1.replace(/"/g, '');
    }
    let usercreated_by = localStorage.getItem('username');
    let gui_username = '';
    
    if (usercreated_by) {
      gui_username = usercreated_by.trim(); // Remove leading/trailing spaces
      gui_username = gui_username.replace(/^"|"$/g, ''); // Remove double quotes at start and end
    }
    
    console.log("Final GUI Username:", gui_username);
    const history = useNavigate();
    const username1 = localStorage.getItem("username");
    const [selllerlevel , setsellerlevel] = useState([]);
    const username = username1.replace(/"/g, "");
    const [circles, setCircles] = useState([]);
    const [selectedCircle, setSelectedCircle] = useState("");
    const [category1, setCategory] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [errors, setErrors] = useState("");
    const [showOtpPopup, setShowOtpPopup] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [showPopup1, setShowPopup1] = useState(false);
    const [modify, setModify] = useState("");
    const [inputs, setInputs] = useState({

      circleId : "",
      categoryId:"",
      toAmount:"",
   fromAmount:"",
   sellerLevel:"",

  
      })
 
      useEffect(() => {
      
        fetchCategory();
    
      }, [baseurlotp]);
 
    const fetchCategory = async () => {
        try {
          const response = await fetch(`${baseurlotp}/masterdata-db-api/getCategory`);
          const datact = await response.json();
          // console.log(datact);
          setCategory(datact.data);
        } catch (error) {
          console.error("Error fetching circles:", error);
        }
      };
      console.log(category1);
      const handleChange1 = (event) => {
        const { name, value } = event.target;
    
        // Update state with the selected value
        setInputs((prevInputs) => ({
            ...prevInputs,
            [name]: value,
        }));
    
        // Validate field: if empty, show an error
        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: value ? "" : "D-Type is required",
        }));
    };
    
    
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
 
 
      const handleSubmit = async (e) => {
        e.preventDefault();
      
        // Convert inputs to numbers for comparison
        const fromAmount = parseFloat(inputs.fromAmount);
        const toAmount = parseFloat(inputs.toAmount);
      
        // Check if fromAmount is greater than or equal to toAmount
        if (fromAmount <= toAmount) {
          setShowPopup1(false);
       
          const OPTIONS = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...inputs,
              guiUsername: gui_username,
         
            }),
          };
          try {
            const response = await fetch(`${Plansurl}/ctopup-product-api/fetchLandlineCommission`, OPTIONS);
            const data = await response.json();
            console.log("modify commission response: " + JSON.stringify(data));
            
            // Set modify message
            setModify(data.message);
            
            if (data.status === 200) {
              // Navigate to Landlineedit page with data
              history('/Landlineedit', { state: { apiData: data } });
            } else {
              // Show popups if there are issues
              setShowOtpPopup(true);
              setShowPopup(true);
              setModify(data.message);
            }
          } catch (error) {
            console.error('Error:', error);
          }
        }
       else {
     setShowPopup1(true);
      }
    };
      
    const handleClosePopup = () => {
      // window.location.href = '/ModifyLandLine';
      setShowPopup(false);
  }
  const handleClosePopup1 = () => {
    // window.location.href = '/ModifyLandLine';
    setShowPopup1(false);
}
  
const handleChange = (event) => {
  const { name, value, type } = event.target;

  let processedValue = value;

  if (type === "tel") {
      processedValue = value.replace(/\D/g, ""); // Remove non-numeric characters
      processedValue = processedValue.slice(0, 5); // Limit to 5 characters
  }
  processedValue = processedValue.trim(); // Trim leading/trailing spaces
  setInputs((prevInputs) => ({
      ...prevInputs,
      [name]: processedValue,
  }));
  setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: processedValue ? "" : `${name} is required`,
  }));
};

// Circles API //
 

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
window.location.href="/ModifyCommission"
}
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

  return (

    <>
        <div className="head mt-3 ">
      <h3>Modify  Landline   </h3>
    </div>
   
    <div className='card  me-3' style={{backgroundColor: 'lightgray' }}>

    <form onSubmit={handleSubmit} >
    <div className='row m-2'>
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
              disabled = {showPopup || showPopup1}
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
              disabled = {showPopup || showPopup1}
              onChange={handleCategoryChange}
              name="category_id"
              value={inputs.category_id}  // Use value instead of inputs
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
                required
                disabled = {showPopup || showPopup1}
                name='sellerLevel'
                value={inputs.sellerLevel}>
                <option value="">Select Seller</option>
                <option value="1">Franchise</option>
                <option value="2">Sub-Franchise</option>
                <option value="3">Retailer</option>
              </select>
          
              {errors.sellerLevel ? <p style={{ color: "#fc692a" }}>
            {"Seller level is required"}
              </p> : ''}
            </label>
 
        </div>
        <div className='row m-2'>
        <label className='form-label col-4' >From Amount  (₹)  <span style={{ color: '#fc692a' }}>*</span>
    <input  className='form-input' 
     type="tel" 
     name='fromAmount'
     onChange={handleChange}
     required
     value={inputs.fromAmount}
     disabled = {showPopup || showPopup1}
     placeholder="Enter From Amount " 
     ></input>
      {/* {errors.fromAmount ? <p style={{ color: "#fc692a" }}>
      {errors.fromAmount}</p> : ''} */}

{errors.fromAmount ? <p style={{ color: "#fc692a" }}>
            {"From Amount is required"}
              </p> : ''}
     </label>
        <label className='form-label col-4' >To Amount  (₹)  <span style={{ color: '#fc692a' }}>*</span>
    <input  className='form-input'
      type="tel" 
      name='toAmount'
      required
      value={inputs.toAmount}
      disabled = {showPopup || showPopup1}
      onChange={handleChange}
       placeholder="Enter To Amount" ></input>
        {errors.toAmount ? <p style={{ color: "#fc692a" }}>
            {"To Amount is required"}
              </p> : ''}
       </label>
       


          </div>
    
        <div className="row m-2">
       <button className='border-0 col-1 rounded py-1 text-white mt-3 me-2 ms-3 me-2' type="submit">Submit</button>
                    <button className='border-0 col-1 rounded py-1 text-white mt-3 ms-2 me-2'  type="button" onClick={handleCancel}>Cancel</button>
 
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
                  {showPopup1 && (
                    <div className="popup ">
                        <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                            <p>To Amount must be Greater than from amount</p>
                            <button
                                className='border-0 rounded text-white m-3 '
                                onClick={handleClosePopup1}>OK</button>
                        </div>
                    </div>
                )}
        </div>
        </>
  )
}
export default ModifyLandLine
