import React, { useState , useEffect } from 'react';
// import Baseurl, { DealerUrl, Userurl } from '../Baseurl';
import {getUserurl  } from "../../ConfigLoader"
import { useNavigate } from 'react-router-dom';
const ModifyPermissions = () => {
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



  const username3 = localStorage.getItem("username");
  const username1 = username3.replace(/"/g, "");


  const [username, setUsername] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  const history = useNavigate();
 
  const handleUsername = (e) => {
    setUsername(e.target.value);
  }
  const handleOkPopup = () => {
    window.location.href = '/ModifyPermissions'
  }
 
  const handleSearch = async (event) => {
    event.preventDefault();
 
    const OPTIONS = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    };
 
    try {
      const response = await fetch(`${Userurl}/ctopup-user-api/getUserPermissionwithHrmsIdandUsername?hrmsId=${inputs.hrms_id}&username=${username}&guiUsername=${username1}`, OPTIONS);

      const data = await response.json();

console.log(data);
setPopupMessage(data.message);
      if (data.status === 200) {
  console.log("14" + data.status )
        console.log("Modify User:", data.username);
        history('/ModifyPermissionsEdit', { state: { apiData: data, modifyUser: data.username } });
 } 
      else {
        setShowPopup(true);

      }
    } 
    catch (error) {
      console.error("Error fetching permissions:", error);
    }
  };
  const [inputs,setInputs] = useState({
    hrms_id:'',
    username:''
  })
const handlehrmsid = (event) => {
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
  return (
    <div className='container mt-3'>
<div className="head">
          <h3>Search Criteria</h3>
        </div>
      <div className='card ' style={{ backgroundColor: 'lightgray'}}>
       
        <form className='row m-2' onSubmit={handleSearch}>
          <label className='form-label mt-2  col-4'>HRMS Id <span style={{ color: '#fc692a' }}>*</span>
<input className='form-input '
                      type="tel"
                       placeholder="Enter Hrms Id"
                       maxLength={10}
                      required
                      disabled={showPopup}
                      name="hrms_id"
                    onChange={handlehrmsid}
                      value={inputs.hrms_id}
                  
></input>
</label>
          <label className='form-label col-4 m-4 me-2 mt-2 p-1'>
            User Name<span style={{ color: '#fc692a' }}>*</span> <br />
            <input
              className='form-input'
              type="text"
              name="username"
              value={username}
              required
            disabled= {showPopup}
              onChange={handleUsername}
              placeholder="Enter User Name"
            />
          </label>
       <div className='row m-2 ms-0 mt-0'>
          <div className='col'>
<button
              className='border-0 rounded px-3 py-1 text-white ms-0  me-2'
              type='submit'
                disabled={showPopup}
              >Submit</button>
            <button className='border-0 rounded px-3 py-1 text-white  m-2'
             type='button'
                   disabled={showPopup}
             onClick={handleOkPopup}   
                  >Cancel</button>
</div>
</div>
     
          
        </form>

     {showPopup && (
            <div className="popup">
              <div className="popup-content d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                <p>{popupMessage}</p>
                <button
                  className='border-0 rounded text-white m-3'
                  onClick={handleOkPopup}>OK</button>
              </div>
            </div>
          )}

      </div>
    </div>
  );
}
 
export default ModifyPermissions;
