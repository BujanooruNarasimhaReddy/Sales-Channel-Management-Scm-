import { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom';
// import Baseurl, { baseurlotp, Plansurl, Userurl } from '../../../Baseurl';
   import {getUserurl , getbaseurlotp , getPlansurl } from "../../../../ConfigLoader"; 
const  ModifyPrepaidFrc = ()  => { 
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
    const [circles, setCircles] = useState([]);
    const [selectedCircle, setSelectedCircle] = useState("");
    const [category1, setCategory] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [errors, setErrors] = useState("");
    const [showOtpPopup, setShowOtpPopup] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [modify, setModify] = useState("");
    const [inputs, setInputs] = useState({
   denomination:"",
   circleId : "",
   categoryId:"",
   commissionType:'1', 
   dtype:"" 
      })
 
      useEffect(() => {
        // fetchCircles();
        fetchCategory();
    
      }, [baseurlotp]);
 

        const zoneid = localStorage.getItem("zoneid");
  let zoneId = "";

  if (zoneid) {
    zoneId = zoneid.replace(/"/g, "");
  }
  const roleId = localStorage.getItem('roleId');
  const RoleId = roleId.replace(/"/g, '');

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
    
        const OPTIONS = {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        };
        
        try {
            const response = await fetch(`${Plansurl}/ctopup-product-api/fetchCommission?denomination=${inputs.denomination}
              &circleId=${inputs.circleId}
              &categoryId=${inputs.categoryId}&commissionType=${1}&username=${username}&dtype=${inputs.dtype}`, OPTIONS);
            const data = await response.json();
            console.log("modify  commisision response 33" +JSON.stringify(data))
            setModify(data.message);
            if (data.status == 200) {
                setShowPopup(true);
                setShowOtpPopup(true);
                history('/ModifyCommisionedit', { state: { apiData: data } });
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
      window.location.href = '/ModifyCommission';
      // history('/ModifyCommission');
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

  
    if (RoleId === "1"   ) {
       fetchCircless();
     
    } else {
      fetchCircles();
    }
  
  
}, [RoleId, zoneId, hrmsid , baseurlotp]);

 
const handleCancel = () => {
window.location.href="/ModifyCommission"
}
 
  return (
<>
    <div className="head mt-3 ">
    <h3>Modify Prepaid FRC   </h3>
  </div>
    <div className='card  me-3' style={{  backgroundColor: 'lightgray' }}>
  
    <form onSubmit={handleSubmit} >
    <div className='row m-2 mt-4'>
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
                      {Array.isArray(circles) && circles.map((circle) => (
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
          <label className='form-label col-4'>Denomination<span style={{ color: '#fc692a' }}>*</span>
            <input className='form-input' type="tel"
              pattern="[0-9]*"
              required
              disabled = {showOtpPopup}
  value={inputs.denomination}
  name="denomination"
onChange={handleChange}
            placeholder="Enter Denomination" ></input>
            
          </label>
 
          <label className='form-label col-4'>D-Type<span style={{ color: '#fc692a' }}>*</span>
       <select className="form-select" 
                id="circleDropdown"
                onChange={handleChange}
                disabled={ showPopup}
                name="dtype"
                value={inputs.dtype} > 
       <option>--Select--</option>
        <option value="1">M</option>
        <option value="3">N</option>
        <option value="2">NM</option>
    
       </select>
       {errors.dtype ? <p style={{ color: "#fc692a" }}>
            {"D-Type is required"}
              </p> : ''}
          </label>
        </div>
        <div className="row m-2">
       <button className='border-0 col-1 rounded py-1 text-white mt-3 ms-3 mb-2' type="submit">Submit</button>
                    <button className='border-0 col-1 rounded py-1 text-white mt-3 ms-3 mb-2'  type="button" onClick={handleCancel}>Cancel</button>
 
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
 
export default ModifyPrepaidFrc