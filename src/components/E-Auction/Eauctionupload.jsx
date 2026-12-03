import React from 'react'
import {useState , useEffect , useRef } from 'react';
import { getDealerUrl, getbaseurlotp , getEauctionurl } from "../../ConfigLoader";
import DatePicker, { CalendarContainer } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import "./Eauctiondate.css";

const datepickerActionsRef = {
  clear: null,
  apply: null,
  cancel: null,
};

const CustomCalendarContainer = ({ className, children }) => (
  <CalendarContainer className={className}>
    {children}

    <div className="datepicker-footer">
      <div className="left-buttons">
        <button
          type="button"
          className="datepicker-btn cancel-btn"
          onClick={() => datepickerActionsRef.cancel && datepickerActionsRef.cancel()}
        >
          Cancel
        </button>
      </div>

      <div className="right-buttons">
        <button
          type="button"
          className="datepicker-btn clear-btn"
          onClick={() => datepickerActionsRef.clear && datepickerActionsRef.clear()}
        >
          Clear
        </button>
        <button
          type="button"
          className="datepicker-btn apply-btn"
          onClick={() => datepickerActionsRef.apply && datepickerActionsRef.apply()}
        >
          Apply
        </button>
      </div>
    </div>
  </CalendarContainer>
);

const renderCustomHeader = ({ monthDate, decreaseMonth, increaseMonth }) => (
  <div className="custom-datepicker-header">
    <button type="button" onClick={decreaseMonth} className="month-nav-btn">
      ‹
    </button>

    <span>
      {monthDate.toLocaleString("default", { month: "long", year: "numeric" })}
    </span>

    <button type="button" onClick={increaseMonth} className="month-nav-btn">
      ›
    </button>
  </div>
);

const toDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return isNaN(date.getTime()) ? null : date;
};
function Eauctionupload() {
      const [circles, setCircles] = useState([]);
      const [message, setmessage] = useState("");
      const [showmsgpop, setShowmsgpop] = useState(false);
      const [circle, setCircle] = useState("");
       const [baseurlotp, setbaseurlotp] = useState("");
       const [errorMessage, seterrorMessage] = useState("");
         const [ssas, setSsas] = useState([]);
           const [selectedSsa, setSelectedSsa] = useState("");
       const [errors, setErrors] = useState({});
       const [selectedFile, setSelectedFile] = useState("");
        const [DealerUrl, setDealerurl] = useState("");
         const [EauctionUrl, setEauctionUrl] = useState("");
      const UserName = (localStorage.getItem("username") || "").replace(/"/g, "");
      const RoleId = (localStorage.getItem("roleId") || "").replace(/"/g, "");
      const hrmsId = (localStorage.getItem("hrmsid") || "").replace(/"/g, "");
    const [inputs, setInputs] = useState({ 
  auctionPhase: "phase1",
  circleId: "",
  circleName: "",  
  startDate:"" ,
  endDate:"",
  ssaId:"",
  createdBy:UserName

});

const now = new Date(Date.now() + 60000);
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 16);

        // Fetch baseurlotp
        useEffect(() => {
          const fetchbaseurlotp = async () => {
            try {
              const url = await getbaseurlotp();
              setbaseurlotp(url);
              const aucurl = await getEauctionurl();
              setEauctionUrl(aucurl);
            } catch (error) {
              console.error("Error fetching base URL:", error);
            }
          };
          fetchbaseurlotp();
        }, []);
      
        // Fetch Dealer URL
        useEffect(() => {
          const fetchDealerUrl = async () => {
            try {
              const url = await getDealerUrl();
              setDealerurl(url);
            } catch (error) {
              console.error("Error fetching Dealer URL:", error);
            }
          };
          fetchDealerUrl();
        }, []);


        useEffect(() => {
          if (!baseurlotp || !DealerUrl) return;
      
          const fetchData = async () => {
            try {
              if (RoleId === "6") {
                const response = await fetch(
                  `${baseurlotp}/masterdata-db-api/circles`
                );
                const data = await response.json();
                setCircles(data || []);
              } else {
                const response = await fetch(
                  `${DealerUrl}/ctopup-dealer-api/getCirclesInfo?hrmsId=${hrmsId}`
                );
                const data = await response.json();
                setCircles(data?.data || []);
      
  if (RoleId === "2" && data?.data?.length > 0) {
  const storedCircleId = (localStorage.getItem("circleId") || "").replace(/"/g, "");
  const selected =
    data.data.find((c) => String(c.circleId) === String(storedCircleId)) ||
    data.data[0];
  setInputs((prev) => ({
    ...prev,
    circleId: selected.circleId,
    circleName: selected.circleName,
  }));
  fetchSsas(selected.circleId);
}
              }
            } catch (error) {
              console.error("Error fetching circles:", error);
            }
          };
      
          fetchData();
        }, [RoleId, hrmsId, baseurlotp, DealerUrl]);

const handleSubmit = async (e) => {
  e.preventDefault();

  const newErrors = {};
  if (!selectedFile) newErrors.selectedFile = "File is required";
  if (!inputs.circleId) newErrors.circleId = "Circle is required";
  if (!inputs.ssaId) newErrors.ssaId = "SSA is required";
  if (!inputs.startDate) newErrors.startDate = "From Date is required";
  if (!inputs.endDate) newErrors.endDate = "To Date is required";
  if (Object.keys(newErrors).length) {
    setErrors(newErrors);
    return;
  }
  setErrors({});

  try {
    const formData = new FormData();

    // Append file
    if (selectedFile) {
      formData.append("file", selectedFile);
    }

    // Append all inputs
    for (const key in inputs) {
      formData.append(key, inputs[key]);
    }

    const response = await fetch(
      `${EauctionUrl}/api/admin/auction/uploadWithDates`,
      {
        method: "POST",
        body: formData, // 🔥 Send formData here
      }
    );

    const data = await response.json();
    setmessage(data.message);

    if (data.status === 200) {
      setShowmsgpop(true);
    } else {
      setShowmsgpop(true);
    }

  } catch (error) {
    console.error("Upload Error:", error);
  }
};


const handleCircleChange = (e) => {
  const { value } = e.target;

  const selected = circles.find(
    (c) => String(c.circleId) === String(value)
  );

  if (selected) {
    setInputs((prev) => ({
      ...prev,
      circleId: selected.circleId,
      circleName: selected.circleName,  // ✅ match state key
      ssaId: "",
    }));
    setSelectedSsa("");
    setErrors((prev) => ({ ...prev, circleId: "" }));
    fetchSsas(selected.circleId);
  }
};

const fetchSsas = async (circleId) => {
  try {
    if (!circleId) {
      console.error("Selected circle is empty");
      return;
    } 
    const response = await fetch(`${baseurlotp}/masterdata-db-api/ssas?circleId=${circleId}`);
    const datacr = await response.json();
    setSsas(datacr?.data || []);
  } catch (error) {
    console.error("Error fetching ssas:", error);
  }
};



const handleOkPopup = () => {
  setShowmsgpop(false);
    if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }
  setInputs({
  auctionPhase: "phase1",
  circleId: "",
  circleName: "",
  ssaId: "",
   startDate:"" ,
  endDate:"",
  createdBy:UserName
});
  setSelectedSsa("");
  setSsas([]);
  setTempStart(null);
  setTempEnd(null);
}

const fileInputRef = useRef(null);
      const [tempStart, setTempStart] = useState(null);
      const [tempEnd, setTempEnd] = useState(null);
      const [pickerOpen, setPickerOpen] = useState("");
      const activeFieldRef = useRef("");

  datepickerActionsRef.clear = () => {
    if (activeFieldRef.current === "start") {
      setTempStart(null);
      setInputs((prev) => ({ ...prev, startDate: "" }));
    } else if (activeFieldRef.current === "end") {
      setTempEnd(null);
      setInputs((prev) => ({ ...prev, endDate: "" }));
    }
    setErrors((prev) => ({ ...prev, startDate: "", endDate: "" }));
    setPickerOpen("");
    activeFieldRef.current = "";
  };
  datepickerActionsRef.apply = () => {
    setPickerOpen("");
    activeFieldRef.current = "";
  };
  datepickerActionsRef.cancel = () => {
    setTempStart(null);
    setTempEnd(null);
    setPickerOpen("");
    activeFieldRef.current = "";
  };
  const handleChange1 = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    setErrors((prev) => ({ ...prev, selectedFile: "" }));
    const fileName = file.name;
    const ext = fileName.split('.').pop().toLowerCase();
    if (ext !== 'csv') {
      seterrorMessage("Selected File should be in .CSV");
    } else {
      seterrorMessage("");
    }
  };
  const handleSsaChange = (event) => {
    let selectedSsaId = event.target.value;
    setSelectedSsa(selectedSsaId);
    setInputs((inputs) => ({
      ...inputs,
      ssaId: selectedSsaId
    }));
    const { name, value } = event.target;

    setErrors({
      ...errors,
      [name]: (value && typeof value === 'string' && value.trimStart()) ? "" : "SSA is required",
    });
    

  };
  const handleDatechange = (e) => {
  const {name,type,value} = e.target;

  const minDate = name === "startDate" ? today : (inputs.startDate || today);
  if (value && value < minDate) return;

  setInputs((prev) => ({
      ...prev,
    [name]:value
    }));
  setErrors((prev) => ({ ...prev, [name]: "" }));
}


  return (
       <div className="container">
      <div className="head mt-3">
        <h3>Upload E-Auction</h3>
      </div>

      <div className="card" style={{ background: 'lightgray' }}>
        <form onSubmit={handleSubmit}>
          <div className='row m-2 mt-3'>
          

            <div className='col-4'>
              <label className='form-label'>
                Upload File <span style={{ color: '#fc692a' }}>*</span>
              <input
  className='form-control mt-1'
  type="file"
  accept=".csv"
  name="selectedFile"
  // required
  onChange={handleChange1}
  ref={fileInputRef}
/>

                {/* {errors.selectedFile && <p style={{ color: "#fc692a" }}>{errors.selectedFile}</p>}
                {message && <p>{message}</p>} */}
              </label>
              {errors.selectedFile && <p style={{ color: "#fc692a" }}>{errors.selectedFile}</p>}
            </div>
               <div className="col-4">
                <label htmlFor="circleDropdown" className="form-label">
                  Select Circle <span style={{ color: "#FE7235" }}>*</span>
                </label>
                <select
                  className="form-select"
                  id="circleDropdown"
                  name="circleId"
                  value={inputs.circleId}
                  onChange={handleCircleChange}
                >
                  <option value="">Select Circle</option>
                  {circles.map((c) => (
                    <option key={c.circleId} value={c.circleId}>
                      {c.circleName}
                    </option>
                  ))}
                </select>
                {errors.circleId && <p style={{ color: "#fc692a" }}>{errors.circleId}</p>}
              </div>

                <div className="col-4">
              <label className="form-label">
                From Date <span style={{ color: "#FE7235" }}>*</span>
              </label>
              <div className="extend-datetime-wrap">
                <DatePicker
                  selected={tempStart || toDate(inputs.startDate)}
                  readOnly
                  onChange={(date) => {
                    setTempStart(date);
                    setInputs((prev) => ({
                      ...prev,
                      startDate: date ? format(date, "yyyy-MM-dd'T'HH:mm") : "",
                    }));
                    setErrors((prev) => ({ ...prev, startDate: "" }));
                  }}
                  showTimeSelect
                  timeIntervals={1}
                  timeCaption="Time"
                  dateFormat="dd/MM/yyyy h:mm aa"
                  timeFormat="h:mm aa"
                  minDate={toDate(today)}
                  minTime={new Date(0, 0, 0, 0, 0)}
                  maxTime={new Date(0, 0, 0, 23, 59)}
                  placeholderText="Select from date and time"
                  className="form-control"
                  open={pickerOpen === "start"}
                  onInputClick={() => {
                    activeFieldRef.current = "start";
                    setTempStart((prev) => prev || toDate(inputs.startDate));
                    setPickerOpen("start");
                  }}
                  onClickOutside={() => {
                    setPickerOpen("");
                    activeFieldRef.current = "";
                  }}
                  portalId="root"
                  popperPlacement="bottom-start"
                  showPopperArrow={false}
                  calendarContainer={CustomCalendarContainer}
                  renderCustomHeader={renderCustomHeader}
                />
              </div>
              {errors.startDate && <p style={{ color: "#fc692a" }}>{errors.startDate}</p>}
            </div>

            {/* To Date */}
      
          </div>

           <div className='row m-2 mt-3'>
      <div className="col-4 mt-2">
              <label className="form-label">
                To Date <span style={{ color: "#FE7235" }}>*</span>
              </label>
              <div className="extend-datetime-wrap">
                <DatePicker
                  selected={tempEnd || toDate(inputs.endDate)}
                  readOnly
                  onChange={(date) => {
                    setTempEnd(date);
                    setInputs((prev) => ({
                      ...prev,
                      endDate: date ? format(date, "yyyy-MM-dd'T'HH:mm") : "",
                    }));
                    setErrors((prev) => ({ ...prev, endDate: "" }));
                  }}
                  showTimeSelect
                  timeIntervals={1}
                  timeCaption="Time"
                  dateFormat="dd/MM/yyyy h:mm aa"
                  timeFormat="h:mm aa"
                  minDate={toDate(inputs.startDate) || toDate(today)}
                  minTime={
                    toDate(inputs.startDate) &&
                    tempEnd &&
                    new Date(tempEnd).toDateString() ===
                      toDate(inputs.startDate).toDateString()
                      ? toDate(inputs.startDate)
                      : new Date(0, 0, 0, 0, 0)
                  }
                  maxTime={new Date(0, 0, 0, 23, 59)}
                  placeholderText="Select to date and time"
                  className="form-control"
                  open={pickerOpen === "end"}
                  onInputClick={() => {
                    activeFieldRef.current = "end";
                    setTempEnd((prev) => prev || toDate(inputs.endDate));
                    setPickerOpen("end");
                  }}
                  onClickOutside={() => {
                    setPickerOpen("");
                    activeFieldRef.current = "";
                  }}
                  portalId="root"
                  popperPlacement="bottom-start"
                  showPopperArrow={false}
                  calendarContainer={CustomCalendarContainer}
                  renderCustomHeader={renderCustomHeader}
                />
              </div>
              {errors.endDate && <p style={{ color: "#fc692a" }}>{errors.endDate}</p>}
            </div>
   <div className="col-4">
  <label htmlFor="nameDropdown" className="form-label">
    SSA <span style={{ color: "#fc692a" }}>*</span>
  </label>

  <select
    className="form-select"
    id="nameDropdown"
    name="ssaId"
    value={inputs.ssaId}
    onChange={handleSsaChange}
  >
    <option value="">Select SSA</option>

    {ssas.map((ssa) => (
      <option key={ssa.ssaId} value={ssa.ssaId}>
        {ssa.ssaName}
      </option>
    ))}
  </select>

  {errors.ssaId && (
    <p
      style={{
        color: "#fc692a",
        fontSize: "13px",
        marginTop: "5px",
        marginBottom: "0"
      }}
    >
      {errors.ssaId}
    </p>
  )}
</div>
           </div>

        
          <div className='row m-2'>
            <div className='col-12'>
              <button
                style={{ backgroundColor: '#fc692a' }}
                className="btn text-white my-2 me-4 ms-3"
                type="submit"
              >
                Upload
              </button>
              <button
                style={{ backgroundColor: '#fc692a' }}
                className="btn text-white my-2 me-4"
                type="button"
                // onClick={handleCancelChange}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>

        {/* ✅ Popup after upload */}
        {showmsgpop && (
          <div className="popup">
            <div className="popup-content d-flex justify-content-center align-items-center"
              style={{ boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
              <div>
                <p>{message}</p>
               
                <button className='border-0 rounded text-white m-3' onClick={handleOkPopup}>OK</button>
              </div>
            </div>
          </div>
        )}

        {/* {showProcPopup && (
          <div className="popup">
            <div className="popup-content d-flex justify-content-center align-items-center"
              style={{
                boxShadow: '10px 40px 60px rgba(0, 0, 0, 0.1)',
                border: '1px solid #fc692a'
              }}>
              <p>Processing ......</p>
              <button className='border-0 rounded text-white m-3'>Please wait</button>
            </div>
          </div>
        )} */}
      </div>
    </div>
  )
}

export default Eauctionupload
