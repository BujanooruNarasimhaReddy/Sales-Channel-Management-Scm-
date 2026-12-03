import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddTable from './AddTable';
import AddNewPlan from './AddNewPlan';

const AddPlanConfig = () => {
  const navigate = useNavigate();
  const [value, setValue] = useState({
    "Profile Name": "  "
  });
  const handleButtonClick =(e) =>{
    navigate('/AddNewPlan');
  }

  // const handleButtonClick = (e) => {
  //   e.preventDefault();
  //   if (value['Profile Name'] === "  ") {
  //     navigate('/AddNewPlan');
  //   } else {
  //     navigate('/AddNewPlan'); // Navigate to the desired route
  //   }
  // };

  return (
    <div>
      <button
        style={{ backgroundColor: "#fc692a" }}
        className="w-25  btn text-white m-3"
        type="button"
        onClick={handleButtonClick}
      >
       + Add Plan
      </button>
      <button
        style={{ backgroundColor: "#fc692a" }}
        className="w-25 buton btn text-white m-3"
        type="button"
        // onClick={handleButtonClick}
      >
        Download
      </button>
    <AddTable/>
    </div>
   
  );
};

export default AddPlanConfig;
