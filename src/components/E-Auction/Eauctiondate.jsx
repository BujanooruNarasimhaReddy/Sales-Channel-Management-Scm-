import React, { useState, useEffect, useRef } from "react";
import { getDealerUrl, getbaseurlotp , getEauctionurl } from "../../ConfigLoader";
import DatePicker, { CalendarContainer } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./Eauctiondate.css";
import { format } from "date-fns";

const datepickerActionsRef = {
  clear: null,
  apply: null,
  extend: null,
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

const toDatetimeLocal = (value) => {
  if (!value) return "";
  const hasTimezone =
    /[zZ]$/.test(value) || /[+-]\d{2}:\d{2}$/.test(value);
  if (!hasTimezone) return value.slice(0, 16);
  const date = new Date(value);
  if (isNaN(date.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const formatDateTime = (value) => {
  if (!value) return "-";
  return value.replace("T", " ");
};

const isCompleteDatetime = (value) =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value);

function Eauctiondate() {
  const hrmsId = (localStorage.getItem("hrmsid") || "").replace(/"/g, "");
  const RoleId = (localStorage.getItem("roleId") || "").replace(/"/g, "");
  const UserName = (localStorage.getItem("username") || "").replace(/"/g, "");
const [auctionData, setAuctionData] = useState([]);
const [message, setmessage] = useState("");
  const [circle, setCircle] = useState("");
  const [circles, setCircles] = useState([]);
  const [showCircle, setShowCircle] = useState(true);
    const [showmsgpop, setShowmsgpop] = useState(false);
  const [showExtendPopup, setShowExtendPopup] = useState(false);
  const [extendAuctionId, setExtendAuctionId] = useState("");
  const [extendAuction, setExtendAuction] = useState(null);
  const [extendStartDatetime, setExtendStartDatetime] = useState("");
  const [extendEndDatetime, setExtendEndDatetime] = useState("");
  const [originalExtendEndDatetime, setOriginalExtendEndDatetime] = useState("");
  const [extendError, setExtendError] = useState("");
  const [extendLoading, setExtendLoading] = useState(false);
  const extendEditedRef = useRef(false);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  
  const [baseurlotp, setbaseurlotp] = useState("");
  const [DealerUrl, setDealerurl] = useState("");
   const [EauctionUrl, setEauctionUrl] = useState("");

   const [tempEndDatetime, setTempEndDatetime] = useState(null);
const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const [inputs, setInputs] = useState({
     auctionType: "mobile",
  status: "upcoming",
  auctionPhase: "phase1",
  startDatetime:"",
  endDatetime:"",
 createdBy: UserName
  });

 const handleCircleChange = (e) => {
  const { value } = e.target;

  const selected = circles.find(
    (c) => String(c.circleId) === String(value)
  );

  if (selected) {
    setInputs((prev) => ({
      ...prev,
      circleId: selected.circleId,
      circle: selected.circleName,
    }));
  }
};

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

  // Fetch Circles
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
            setCircle(data.data[0].circleName);
            setInputs({ circleId: data.data[0].circleId });
            setShowCircle(false);
          }
        }
      } catch (error) {
        console.error("Error fetching circles:", error);
      }
    };

    fetchData();
  }, [RoleId, hrmsId, baseurlotp, DealerUrl]);


    const handleExtendAuction = async (auction) => {
        setExtendAuctionId(auction.auctionId);
        setExtendAuction(auction);
        setExtendError("");
        extendEditedRef.current = false;
        setExtendLoading(true);
        setShowExtendPopup(true);

        try {
          const response = await fetch(
            `${EauctionUrl}/api/auctions/active?circleId=${inputs.circleId}`,
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          const result = await response.json();
          const fetchedAuction = (result.data || []).find(
            (item) => String(item.auctionId) === String(auction.auctionId)
          );

          if (!extendEditedRef.current) {
            const endVal = fetchedAuction
              ? toDatetimeLocal(fetchedAuction.endDatetime)
              : toDatetimeLocal(auction.endDatetime);
            setExtendStartDatetime(
              toDatetimeLocal(fetchedAuction ? fetchedAuction.startDatetime : auction.startDatetime)
            );
            setExtendEndDatetime(endVal);
            setOriginalExtendEndDatetime(endVal);
            setTempEndDatetime(endVal ? new Date(endVal) : null);
          }
        } catch (error) {
          console.error(error);
          setShowExtendPopup(false);
          setmessage("Something went wrong while fetching auction details.");
          setShowmsgpop(true);
        } finally {
          setExtendLoading(false);
        }
  }

  const validateAndProceed = (endValue) => {
    const end = endValue || extendEndDatetime;
    if (!extendStartDatetime || !end) {
      setExtendError("Please select both Start Date and End Date.");
      return;
    }

    if (end <= extendStartDatetime) {
      setExtendError("End Date and Time must be later than Start Date and Time.");
      return;
    }

    setExtendError("");
    setShowConfirmPopup(true);
  };

  const handleExtendSubmit = (e) => {
    e.preventDefault();
    validateAndProceed();
  };

  datepickerActionsRef.clear = () => setTempEndDatetime(null);
  datepickerActionsRef.apply = () => {
    if (!tempEndDatetime) return;
    const formattedDateTime = format(tempEndDatetime, "yyyy-MM-dd'T'HH:mm");
    setExtendEndDatetime(formattedDateTime);
    setIsDatePickerOpen(false);
    setExtendError("");
    console.log("Applied Date Time:", formattedDateTime);
  };
  datepickerActionsRef.extend = null;
  datepickerActionsRef.cancel = () => {
    setIsDatePickerOpen(false);
    setShowExtendPopup(false);
    setExtendError("");
    setTempEndDatetime(null);
  };

  const handleExtendConfirm = async () => {
    if (!extendAuctionId) return;
    setExtendLoading(true);
    try {
      const response = await fetch(
        `${EauctionUrl}/api/admin/auction/update-times`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            auctionId: extendAuctionId,
            endDatetime: `${extendEndDatetime}:00`,
            createdBy: UserName           
          }),
        }
      );

      const result = await response.json();

      setShowConfirmPopup(false);
      setShowExtendPopup(false);
      setExtendError("");
      setTempEndDatetime(null);
      setAuctionData([]);

      setmessage(result.message);
      setShowmsgpop(true);
    } catch (error) {
      console.error(error);
      setShowConfirmPopup(false);
      setmessage("Something went wrong.");
      setShowmsgpop(true);
    } finally {
      setExtendLoading(false);
    }
  };


  
  

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      `${EauctionUrl}/api/auctions/active?circleId=${inputs.circleId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const result = await response.json();

    if (result.statusCode === 2000) {
      setAuctionData(result.data);
      setmessage(result.message);
    } else {
       setShowmsgpop(true);
      setAuctionData([]);
      setmessage(result.message);
    }

   
  } catch (error) {
    console.error(error);
    setmessage("Something went wrong.");
    setShowmsgpop(true);
  }
};

const handleOkPopup = () => {
  setShowmsgpop(false);

  setInputs({
      circleId: "",
    auctionType: "mobile",
    status: "upcoming",
    auctionPhase: "phase1",
    startDatetime: "",
    endDatetime: ""
  });
};
const handleDatechange = (e) => {
  const {name,type,value} = e.target;

  setInputs((prev) => ({
      ...prev,
    [name]:value
    }));
}


  return (
    <div className="container">
      <div className="head mt-3">
        <h3>E-Auction Extension & Closure</h3>
      </div>

      <div className="card p-3" style={{ background: "lightgray" }}>
        <form onSubmit={handleSubmit}>
          <div className="row align-items-end">

            {/* Circle Dropdown */}
            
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
              </div>
            

           

            {/* From Date
            <div className="col-4">
              <label className="form-label">
                From Date <span style={{ color: "#FE7235" }}>*</span>
              </label>
              <input className="form-control"
                  type="datetime-local"
               onChange={handleDatechange}
               name="startDatetime"
              value={inputs.startDatetime} />
            </div> */}

            {/* To Date */}
            {/* <div className="col-4 mt-2">
              <label className="form-label">
                To Date <span style={{ color: "#FE7235" }}>*</span>
              </label>
              <input className="form-control" 
                type="datetime-local"
              onChange={handleDatechange}
              name="endDatetime"
              value={inputs.endDatetime}
              />
            </div> */}

            {/* Button */}
            <div className="col-2 mt-3">
              <button
                className="btn text-white w-100"
                style={{ backgroundColor: "#FE7235" }}
                type="submit"
              >
                Submit
              </button>
            </div>

          </div>
        </form>



        {showExtendPopup && (
          <div className="popup">
            <div
              className="popup-content"
              style={{
                boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                border: "1px solid #fc692a",
                padding: "20px",
              }}
            >
              <h6 className="fw-semibold mb-3">Extend Auction Duration</h6>
              <p className="text-muted small mb-3">
                Auction ID: #{extendAuctionId}
              </p>

              {extendLoading && (
                <p className="text-muted small mb-3">
                  Loading current auction dates...
                </p>
              )}

              <div className="text-start mb-3">
                <label className="form-label">
                  Start Date & Time 
                </label>
                <div className="extend-datetime-wrap">
                <input
                  className="form-control"
                  type="datetime-local"
                  name="extendStartDatetime"
                  disabled
                  value={extendStartDatetime}
                  onChange={(e) => {
                    const newStart = e.target.value;
                    setExtendStartDatetime(newStart);
                    if (extendEndDatetime && newStart && extendEndDatetime <= newStart) {
                      setExtendEndDatetime(newStart);
                    }
                    setExtendError("");
                  }}
                />
                </div>
              </div>

              <div className="text-start mb-3">
                <label className="form-label">
                  End Date & Time <span style={{ color: "#FE7235" }}>*</span>
                </label><br/>
                <div className="extend-datetime-wrap">
                 <DatePicker
    selected={tempEndDatetime}
    onChange={(date) => {
      setTempEndDatetime(date);
      setExtendError("");
    }}
    showTimeSelect
    timeIntervals={1}
    timeCaption="Time"
    dateFormat="dd/MM/yyyy h:mm aa"
    timeFormat="h:mm aa"
    minDate={extendStartDatetime ? new Date(extendStartDatetime) : new Date()}
    minTime={
      extendStartDatetime &&
      tempEndDatetime &&
      new Date(tempEndDatetime).toDateString() ===
        new Date(extendStartDatetime).toDateString()
        ? new Date(extendStartDatetime)
        : new Date(0, 0, 0, 0, 0)
    }
    maxTime={new Date(0, 0, 0, 23, 59)}
    placeholderText="Select date and time"
    className="form-control"
    disabled={extendLoading}
    open={isDatePickerOpen}
    onInputClick={() => setIsDatePickerOpen(true)}
    onClickOutside={() => setIsDatePickerOpen(false)}
    portalId="root"
    popperPlacement="bottom-start"
    showPopperArrow={false}
    calendarContainer={CustomCalendarContainer}

    renderCustomHeader={({
      monthDate,
      decreaseMonth,
      increaseMonth,
    }) => (
      <div className="custom-datepicker-header">
        <button
          type="button"
          onClick={decreaseMonth}
          className="month-nav-btn"
        >
          ‹
        </button>

        <span>
          {monthDate.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </span>

        <button
          type="button"
          onClick={increaseMonth}
          className="month-nav-btn"
        >
          ›
        </button>
      </div>
    )}
  />
  </div>
                
              </div>

              {extendError && (
                <p className="text-danger small">{extendError}</p>
              )}

              <div className="d-flex justify-content-center gap-2 mt-2">
                <button
                  type="button"
                  className="btn text-white fw-medium"
                  style={{ backgroundColor: "#FE7235", borderColor: "#FE7235" }}
                  disabled={extendLoading}
                  onClick={handleExtendSubmit}
                >
                  {extendLoading ? "Loading..." : "Extend"}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary fw-medium"
                  disabled={extendLoading}
                  onClick={() => {
                    setShowExtendPopup(false);
                    setExtendError("");
                    setTempEndDatetime(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {showConfirmPopup && (
          <div className="popup">
            <div
              className="popup-content"
              style={{
                boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                border: "1px solid #fc692a",
                padding: "20px",
              }}
            >
              <h6 className="fw-semibold mb-3 text-danger">
                Confirm Edit Auction
              </h6>

              <table className="table table-sm table-bordered align-middle mb-3 text-start">
                <tbody>
                  <tr>
                    <td className="fw-semibold text-muted">Auction ID</td>
                    <td>#{extendAuctionId}</td>
                  </tr>
                  <tr>
                    <td className="fw-semibold text-muted">Circle</td>
                    <td>{extendAuction?.circle}</td>
                  </tr>

                  <tr>
                    <td className="fw-semibold text-muted">Current End Date</td>
                    <td>{formatDateTime(originalExtendEndDatetime)}</td>
                  </tr>

                  <tr>
                    <td className="fw-semibold text-muted">New End Date</td>
                    <td>{formatDateTime(extendEndDatetime)}</td>
                  </tr>
                </tbody>
              </table>

              <b className="text-muted small mb-3">
                Are you sure you want to edit the auction end date from{" "}
                {formatDateTime(originalExtendEndDatetime)} to{" "}
                {formatDateTime(extendEndDatetime)}?
              </b>

              <div className="d-flex justify-content-center gap-2">
                <button
                  type="button"
                  className="btn text-white fw-medium"
                  style={{ backgroundColor: "#FE7235", borderColor: "#FE7235" }}
                  disabled={extendLoading}
                  onClick={handleExtendConfirm}
                >
                  {extendLoading ? "Updating..." : "Confirm Update"}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary fw-medium"
                  disabled={extendLoading}
                  onClick={() => {
                    setShowConfirmPopup(false);
                    setExtendError("");
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {showmsgpop &&(
 <div className="popup ">
              <div
                className="popup-content  d-flex justify-content-center align-items-center"
                style={{
                  boxShadow: "10px 40px 60px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #fc692a",
                }}
              >
                <p>{message}</p>
                <button
                  className="border-0 rounded text-white m-3 "
                  onClick={handleOkPopup}
                >
                  OK
                </button>
              </div>
            </div>
        )}
      </div>
{auctionData.length > 0 && (
  <div className="card shadow-sm border-0 mt-4 rounded-3">
    <div className="card-header bg-white border-bottom py-3">
      <h5 className="mb-0 fw-semibold text-dark">Active Auctions</h5>
    </div>

    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead
          className="table-light"
          style={{ position: "sticky", top: 0, zIndex: 1 }}
        >
          <tr className="text-uppercase small text-secondary">
            <th className="ps-4">#</th>
            <th>Auction ID</th>
            <th>Circle</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th className="text-center">Status</th>
            <th className="text-center">Phase</th>
            <th>Created By</th>
            <th className="text-end pe-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {auctionData.map((auction, index) => (
            <tr key={auction.auctionId}>
              <td className="ps-4 fw-semibold text-muted">
                {index + 1}
              </td>

              <td>
                <span className="fw-bold text-primary">
                  #{auction.auctionId}
                </span>
              </td>

              <td className="fw-medium">{auction.circle}</td>

              <td className="text-nowrap">
                {new Date(auction.startDatetime).toLocaleString()}
              </td>

              <td className="text-nowrap">
                {new Date(auction.endDatetime).toLocaleString()}
              </td>

              <td className="text-center">
                <span
                  className={`badge rounded-pill px-3 py-2 ${
                    auction.status === "ACTIVE"
                      ? "bg-success"
                      : auction.status === "UPCOMING"
                      ? "bg-warning text-dark"
                      : auction.status === "ENDED"
                      ? "bg-danger"
                      : "bg-secondary"
                  }`}
                >
                  {auction.status}
                </span>
              </td>

              <td className="text-center">
                <span className="badge bg-info text-dark px-3 py-2">
                  {auction.auctionPhase}
                </span>
              </td>

              <td>{auction.createdBy}</td>

              <td className="text-end pe-4">
               <div className="btn-group btn-group-sm" role="group">
  <button
    type="button"
    className="btn btn-sm fw-medium"
    style={{
      color: '#FE7235',
      backgroundColor: '#FE723515', // 15% opacity tint
      border: '1px solid #FE723540'
    }}
    title="Extend Auction Duration"
    onClick={() => handleExtendAuction(auction)}
  >
    Edit Auction
  </button>
</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}
    </div>
  );
}

export default Eauctiondate;
