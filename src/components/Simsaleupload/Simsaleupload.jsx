import React, { useState,useEffect , useRef } from 'react';
 import {getSimUrl , getDealerUrl , getbaseurlotp } from "../../ConfigLoader"
 
const Simsaleupload = () => {
   const fileInputRef = useRef(null); 
  const [uploadtype, setUploadtype] = useState("");
   const [bulk, setBulk] = useState("");
   const [dupliccate, setDupliccate] = useState([]);
    const [filedupliccate, setFileDupliccate] = useState([]);
   
  const [showPopup1, setShowPopup1] = useState("");
  const [errors, setErrors] = useState({});
    const hrmsid = localStorage.getItem("hrmsid");
  const hrmsId = hrmsid.replace(/"/g, "");
  const RoleId = (localStorage.getItem("roleId") || "").replace(/"/g, "");

  const [showResPopup, setShowResPopup] = useState(false);
const [showProcPopup ,setShowProcPopup] = useState(false);
const [count, setCount] = useState([]);
const usercreated_by1 = localStorage.getItem('username');
  const gui_username = usercreated_by1.replace(/"/g, '');
    const [circles, setCircles] = useState([]);
   const [ssas, setSsas] = useState([]);
  const [baseurlotp, setbaseurlotp] = useState("");
  const [message,setmessage] = useState("");
   const [inputs, setInputs] = useState({
   username:gui_username,
 hrmsId :hrmsId,
 circleId :"", 
   });
   const [simUrl, setSiurl] = useState("");
   useEffect(() => {
     const fetchSimurl = async () => {
       try {
         const url = await getSimUrl();
         setSiurl(url);
       } catch (error) {
         console.error("Error fetching base URL:", error);
       }
     };
  
     fetchSimurl();
   }, []);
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
 
  const handleOkPopup1 = () => {
    setShowPopup1(false);
    setShowResPopup(false);
    window.location.reload();
  }
 
  const [selectedFile, setSelectedFile] = useState("");
 
  const handleCancelChange = () => {
      if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }

    setShowPopup1(false);
    setUploadtype("");
    setmessage("");
  setErrors("");

  }
  
  const handleSubmit = async (e) => {
    e.preventDefault();
  
  const newErrors = {};

if (!uploadtype) {
  newErrors.uploadtype = "Upload Type is required";
}

if (!selectedFile && !message) {
  newErrors.selectedFile = "File is required or Should be in Csv";
}

if (!inputs.circleId) {
  newErrors.circleId = "Circle is required";
}

if (!inputs.ssaId) {
  newErrors.ssaId = "SSA is required";
}

Object.keys(inputs).forEach((key) => {
  if (key === "circleId" || key === "ssaId") return;
  const value = inputs[key];

  if ((value ?? "").toString().trim() === "") {
    newErrors[key] = `${key} is required`;
  }
});

if (Object.keys(newErrors).length > 0) {
  setErrors(newErrors);
  return;
}

 const formsata = new FormData();
formsata.append('file', selectedFile);

// Append each key-value from inputs individually
for (const key in inputs) {
  if (inputs.hasOwnProperty(key)) {
    formsata.append(key, inputs[key]);
  }
}
 
 
 
    if (selectedFile !== '' && uploadtype == 1)
    {
      const OPTIONS = {
        method: 'POST',
        body: formsata
      };
 
      try {
        const response = await fetch(`${simUrl}/api/premium-numbers/upload`, OPTIONS);
        const data = await response.json();
        console.log(data);
        setShowProcPopup(true);
        if (data.success === true) {
          setBulk(data.message);
         setDupliccate(data.data?.duplicateNumbers || []);
         setFileDupliccate(data.data?.fileDuplicateNumbers || []);
         
          console.log("Bulk Recharge" + JSON.stringify(data.data));
          const formattedCount = {
            "Success Count": data.data.successCount,
            "Failed Count": data.data.failedCount
          };
          setCount(formattedCount); 
          setShowPopup1(true);
          setShowProcPopup(false)
        
        }
        else {
          setBulk(data.message);
         
          setShowPopup1(true);
          setShowProcPopup(false);
        }
      } catch (error) {
        console.error("Error fetching Bulk Recharge:", error);
      }
    }
      else if  (selectedFile !== '' && uploadtype == 2)
    {
      const OPTIONS = {
        method: 'POST',
        body: formsata
      };
 
      try {
        const response = await fetch(`${simUrl}/api/non-premium-numbers/upload`, OPTIONS);
        const data = await response.json();
        console.log(data);
        setShowProcPopup(true);
        if (data.success === true) {
          setBulk(data.message);
         setDupliccate(data.data?.duplicateNumbers || []);
          setFileDupliccate(data.data?.fileDuplicateNumbers || []);
          console.log("Bulk Recharge" + JSON.stringify(data.data));
          const formattedCount = {
            "Success Count": data.data.successCount,
            "Failed Count": data.data.failedCount
          };
          setCount(formattedCount); 
          setShowPopup1(true);
          setShowProcPopup(false)
        
        }
        else {
          setBulk(data.message);
        
          setShowPopup1(true);
          setShowProcPopup(false);
        }
      } catch (error) {
        console.error("Error fetching Bulk Recharge:", error);
      }
    }
  }
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs(prevState => ({
      ...prevState,
      [name]: value
    }));
    setErrors(prevErrors => ({
      ...prevErrors,
      [name]: value.trim() !== "" ? "" : `${name.charAt(0).toUpperCase() + name.slice(1)} is required`,
    }));
  };
 
  useEffect(() => {
 
    setInputs((prevInputs) => ({
      ...prevInputs,
      gui_username: gui_username,
    }));
 
  }, [gui_username]);
 


  const Circle = localStorage.getItem("circleId");
  const CircleName = Circle ? Circle.replace(/"/g, "") : "";

  useEffect(() => {
    if (!baseurlotp || !DealerUrl) return;

    const fetchData = async () => {
      try {
        let list = [];
        if (RoleId === "6") {
          const response = await fetch(`${baseurlotp}/masterdata-db-api/circles`);
          const data = await response.json();
          list = data || [];
        } else {
          const response = await fetch(
            `${DealerUrl}/ctopup-dealer-api/getCirclesInfo?hrmsId=${hrmsId}`
          );
          const data = await response.json();
          list = data?.data || [];
        }

        setCircles(list);

        const matchedCircle = list.find(
          (c) => String(c.circleId) === String(CircleName)
        );
        const selected = matchedCircle || list[0];
        if (selected) {
          setInputs((prev) => ({ ...prev, circleId: selected.circleId }));
        }
      } catch (error) {
        console.error("Error fetching circles:", error);
      }
    };

    fetchData();
  }, [RoleId, hrmsId, baseurlotp, DealerUrl]);
const handleOkPopup = () => {
      if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }

    setShowPopup1(false);
    setUploadtype("");
    setmessage("");
    // setSsas([]);
      setErrors("");
    setInputs((prev) => ({ ...prev, ssaId: "" }));
  }
 
const handleuploadtype = (e) => {
  setUploadtype(e.target.value);
  setErrors((prev) => ({ ...prev, uploadtype: "" }));
};

const fetchSsas = async (circleId) => {
  try {
    if (!circleId || !baseurlotp) return;
    const response = await fetch(
      `${baseurlotp}/masterdata-db-api/ssas?circleId=${circleId}`
    );
    const datacr = await response.json();
    setSsas(datacr?.data || []);
  } catch (error) {
    console.error("Error fetching ssas:", error);
  }
};

useEffect(() => {
  if (inputs.circleId && baseurlotp) {
    fetchSsas(inputs.circleId);
  }
}, [inputs.circleId, baseurlotp]);

const handleCircleChange = (e) => {
  const { value } = e.target;

  const selected = circles.find(
    (c) => String(c.circleId) === String(value)
  );

  if (selected) {
    setInputs((prev) => ({
      ...prev,
      circleId: selected.circleId,
      ssaId: "",
    }));
    setErrors((prev) => ({ ...prev, circleId: "", ssaId: "" }));
  }
};

const handleSsaChange = (e) => {
  const { value } = e.target;
  setInputs((prev) => ({ ...prev, ssaId: value }));
  setErrors((prev) => ({ ...prev, ssaId: "" }));
};

const isPremium = uploadtype == "1";
// or


const handleChange1 = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  setmessage("");
  setErrors((prev) => ({ ...prev, selectedFile: "" }));

  const fileExtension = file.name.split(".").pop().toLowerCase();

  if (fileExtension !== "csv") {
    setmessage("Please select a CSV file.");
    setSelectedFile("");
    return;
  }

  const reader = new FileReader();

  reader.onload = (event) => {
    let csvData = event.target.result;

    if (csvData.charCodeAt(0) === 0xFEFF) {
      csvData = csvData.slice(1);
    }

    const rows = csvData
      .split(/\r?\n/)
      .map((row) => row.trim())
      .filter((row) => row !== "");

    const mobileRegex = /^[6-9]\d{9}$/;
    const amountRegex = /^\d+(\.\d{1,2})?$/;

    const sanitizeMobile = (num) => {
      let cleaned = num.replace(/\D/g, '');
      if (cleaned.length === 12 && cleaned.startsWith('91')) {
        cleaned = cleaned.slice(2);
      } else if (cleaned.length === 11 && cleaned.startsWith('0')) {
        cleaned = cleaned.slice(1);
      }
      return cleaned;
    };

    let errorMessage = "";

    for (let index = 0; index < rows.length; index++) {
      const columns = rows[index].split(",").map((col) => col.trim().replace(/^"|"$/g, '')).filter((col) => col !== "");

      if (isPremium) {
        if (columns.length !== 2) {
          errorMessage = `Expected format Mobile Number,Amount.`;
          break;
        }

        const mobile = sanitizeMobile(columns[0]);
        const amount = columns[1];

        if (!mobileRegex.test(mobile)) {
          errorMessage = `Row ${index + 1}: Invalid Mobile Number.`;
          break;
        }

        if (!amountRegex.test(amount) || Number(amount) <= 0) {
          errorMessage = `Row ${index + 1}: Invalid Amount.`;
          break;
        }
      } else {
        if (columns.length !== 1) {
          errorMessage = `Row ${index + 1}: Expected format Only Mobile Number is allowed.`;
          break;
        }

        const mobile = sanitizeMobile(columns[0]);

        if (!mobileRegex.test(mobile)) {
          errorMessage = `Row ${index + 1}: Invalid Mobile Number.`;
          break;
        }
      }
    }

    if (errorMessage) {
      setmessage(errorMessage);
      setSelectedFile("");
      return;
    }

    setmessage("");
    setSelectedFile(file);
    setErrors((prev) => ({ ...prev, selectedFile: "" }));
    console.log("CSV Validated Successfully");
  };

  reader.readAsText(file);
};
  return (
    <div className="container ">
        <div className="head mt-3">
          <h3>CYMN Upload </h3>
        </div>
      <div className="card  " style={{ background: 'lightgray' }}>
      
        <form onSubmit={handleSubmit}>
          <div className='row m-2 mt-3'>
          
    
            <label className="form-label col-4" htmlFor="">
  Upload Type <span style={{ color: "#fc692a" }}>*</span>
  <select
    className="form-select"
    name="uploadtype"
    value={uploadtype}
      disabled = {showPopup1 || showProcPopup}
    onChange={handleuploadtype}
  >
    <option value="">Select</option>
    <option value="1">Premium Numbers</option>
    <option value="2">Non Premium Numbers</option>
  </select>
  {errors.uploadtype ? (
    <p className="error-message" style={{ color: "#fc692a" }}>
      Upload is required
    </p>
  ) : (
    ""
  )}
</label>
              <label className='form-label col-4'>
                Upload CYMN 
                <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className='form-control mt-1'
                  type="file"
                  accept=".csv"
                  placeholder="No file chosen"
                  disabled = {showPopup1 || showProcPopup}
                  name="selectedFile"
                    ref={fileInputRef} 
         
                  onChange={handleChange1}
                />
                {errors.selectedFile ? <p style={{ color: "#fc692a" }}>{errors.selectedFile}</p> : ''}
                {message && <p> {message} </p>}
              </label>
                  <label
                htmlFor="circleDropdown"
                className="form-label col-4"
              >
              Select-Circle<span style={{ color: "#FE7235"
}}>*</span>
                <select
                  className="form-select mt-1"
                  id="circleDropdown"
                  name="circleId"
                  value={inputs.circleId}
                  onChange={handleCircleChange}
                  disabled={showPopup1 || showProcPopup}>

                  <option value="">Select Circle </option>
                  {circles.map((circle) => (
                    <option key={circle.circleId} value={circle.circleId}>
                      {circle.circleName}
                    </option>
                  ))}
                </select>
                {errors.circleId ? <p style={{ color: "#fc692a" }}>
                  {errors.circleId}</p> : ''}
              </label>

              <label className='form-label col-4'>
                Select SSA
                <span style={{ color: '#FE7235' }}>*</span>
                <select
                  className="form-select mt-1"
                  id="ssaDropdown"
                  name="ssaId"
                  value={inputs.ssaId}
                  onChange={handleSsaChange}
                  disabled={showPopup1 || showProcPopup}
                >
                  <option value="">Select SSA </option>
                  {ssas.map((ssa) => (
                    <option key={ssa.ssaId} value={ssa.ssaId}>
                      {ssa.ssaName}
                    </option>
                  ))}
                </select>
                {errors.ssaId ? (
                  <p style={{ color: "#fc692a" }}>{errors.ssaId}</p>
                ) : (
                  ''
                )}
              </label>
            </div>
         
     
          <div className='row m-2 mt-1'>
           
          </div>
          <div className='row m-2'>
            <div className='col-12'>
              <button
                style={{ backgroundColor: '#fc692a' }}
                  disabled = {showPopup1 || showProcPopup}
                className="btn text-white my-2 me-4 ms-3"
                type="submit"
              >
                Upload
              </button>
              <button
                style={{ backgroundColor: '#fc692a' }}
                  disabled = {showPopup1 || showProcPopup}
                className="btn text-white my-2 me-4"
                type="button"
                onClick={handleCancelChange}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
 
{showPopup1 && (
  <div 
    className="popup-overlay position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-50" 
    style={{ zIndex: 1050 }}
  >
    <div 
      className="popup-content bg-white p-4 rounded-4 text-center shadow-lg" 
      style={{ 
        maxWidth: "440px", 
        width: "90%", 
        border: "1.5px solid #fc692a",
        boxShadow: "0px 20px 40px rgba(0, 0, 0, 0.15)"
      }}
    >
      {/* Header Message */}
      <h5 className="fw-bold mb-2 text-dark">
        {bulk || "Processing Summary"}
      </h5>

      {/* Duplicate Numbers Box */}
      {Array.isArray(dupliccate) && dupliccate.length > 0 ? (
        <div className="mt-3 p-3 rounded-3 bg-light border border-light-subtle">
          <small className="text-secondary d-block mb-2 fw-semibold">
           Excisting Duplicate Numbers ({dupliccate.length})
          </small>
          
          <div 
            className="d-flex flex-wrap justify-content-center gap-2"
            style={{ maxHeight: "150px", overflowY: "auto" }}
          >
            {dupliccate.map((num, index) => (
              <span 
                key={index} 
                className="badge rounded-pill px-3 py-2 fw-semibold"
                style={{ 
                  backgroundColor: "#fc692a", 
                  color: "#ffffff",
                  fontSize: "0.85rem"
                }}
              >
                {/* Handles string array OR object array gracefully */}
                {typeof num === 'object' ? (num.number || num.phone || JSON.stringify(num)) : num}
              </span>
            ))}
          </div>
        </div>
      ) : (
        /* Fallback if dupliccate is not an array or is empty */
        dupliccate && (
          <p className="mt-2 text-danger small font-monospace">
            {String(dupliccate)}
          </p>
        )
      )}
        {Array.isArray(filedupliccate) && filedupliccate.length > 0 ? (
        <div className="mt-3 p-3 rounded-3 bg-light border border-light-subtle">
          <small className="text-secondary d-block mb-2 fw-semibold">
           File Duplicate Numbers ({filedupliccate.length})
          </small>
          
          <div 
            className="d-flex flex-wrap justify-content-center gap-2"
            style={{ maxHeight: "150px", overflowY: "auto" }}
          >
            {filedupliccate.map((num, index) => (
              <span 
                key={index} 
                className="badge rounded-pill px-3 py-2 fw-semibold"
                style={{ 
                  backgroundColor: "#fc692a", 
                  color: "#ffffff",
                  fontSize: "0.85rem"
                }}
              >
                {/* Handles string array OR object array gracefully */}
                {typeof num === 'object' ? (num.number || num.phone || JSON.stringify(num)) : num}
              </span>
            ))}
          </div>
        </div>
      ) : (
        /* Fallback if dupliccate is not an array or is empty */
        dupliccate && (
          <p className="mt-2 text-danger small font-monospace">
            {String(dupliccate)}
          </p>
        )
      )}

      {/* Confirmation Button */}
      <div className="mt-4">
        <button
          className="btn text-white fw-semibold rounded-3 px-4 py-2 w-100 shadow-sm"
          style={{ backgroundColor: "#fc692a", borderColor: "#fc692a" }}
          onClick={handleOkPopup}
        >
          OK
        </button>
      </div>
    </div>
  </div>
)}
                   {showProcPopup && (
          <div className="popup">
            <div className="popup-content d-flex justify-content-center align-items-center"
            style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
             border: '1px solid #fc692a' }}>         
              <p>Processing ......</p>         
              <button
                className='border-0 rounded text-white m-3'
           
              >
               Please wait
              </button>
            </div>
          </div>
        )}
       
      </div>
    </div>
  );
}
 
export default Simsaleupload;