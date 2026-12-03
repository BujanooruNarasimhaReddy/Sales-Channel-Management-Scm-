import React, { useState , useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import Baseurl, { baseurlotp, DealerUrl, Userurl } from '../Baseurl';
import {getUserurl  } from "../../ConfigLoader"
const  ModifyUser = ()  =>{
  const username1 = localStorage.getItem("username");
  const GUIusername = username1 ? String(username1).replace(/"/g, '') : '';
  const history = useNavigate();
const [ShowOtpPopup,setShowOtpPopup] = useState(false);
const [showPopup,setShowPopup] = useState(false);
const[modifyuser,setModifyuser] = useState("");
const [inputs,setInputs] = useState({
  hrms_id:'',
  username:''
})
 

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

// Modify User api //
 
const handleMobileNumberSubmit = async (e) => {
  e.preventDefault();
  const OPTIONS = {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  };
 
  try {
  const response = await fetch(`${Userurl}/ctopup-user-api/getUserwithHrmsIdandUsername?hrmsId=${inputs.hrms_id}&username=${inputs.username}&guiUsername=${GUIusername}`, OPTIONS);
    const data = await response.json();

    console.log(data);
    if (data.status === 200) {
      setShowOtpPopup(true);
      history('/ModifyUseredit', { state: { apiData: data } });
    } else {
      setShowOtpPopup(true);
      setShowPopup(true);
      setModifyuser(data.message);
    }
  } catch (error) {
    console.error('Error fetching circles:', error);
  }
};
 
 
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

const handleUsernameChange = (event) => {
  const { value } = event.target;
  setInputs({
    ...inputs,
    username: value
  });
};
const handleCancelChange = () => {
window.location.href = '/ModifyUser'
}
 
 
const handleClosePopup = () => {

window.location.href = '/ModifyUser'
}
 
  return (
    <>
    <div className='heading-wallet mt-3'>
<h4> Modify User</h4>
</div>
 
<form className='card  me-3'
     onSubmit={handleMobileNumberSubmit}
       style={{ background: 'lightgray'}} >

<div className='row m-2'>
<label className='form-label col-4'>HRMS Id <span style={{ color: '#fc692a' }}>*</span>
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
 <label className='form-label col-4'>Username<span style={{ color: '#fc692a' }}>*</span>
<input className='form-input '
                      type="text"
                       placeholder="Enter Username"
                      required
                      disabled={showPopup}
                      name="username"
                    onChange={handleUsernameChange}
                      value={inputs.username || ''}
                  
></input>
</label>
 
        </div>
<div className='row m-2'>
          <div className='col'>
<button
              className='border-0 rounded px-3 py-1 text-white  m-2'
              type='submit'
                // disabled={showPopup}
              >Submit</button>
            <button className='border-0 rounded px-3 py-1 text-white  m-2'
             type='button'
             onClick={handleCancelChange}   
                  >Cancel</button>
</div>
</div>
{showPopup && (
                    <div className="popup ">
                        <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
                            <p>{modifyuser}</p>
                            <button
                                className='border-0 rounded text-white m-3 '
                                onClick={handleClosePopup}>OK</button>
                        </div>
                    </div>
                )}
</form>
</>
  )
}
 
export default ModifyUser