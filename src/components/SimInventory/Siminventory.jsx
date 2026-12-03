import React, { useState, useEffect, useRef } from 'react';
import { getbaseurlotp, getSimUrl, getDealerUrl } from '../../ConfigLoader';

const Siminventory = () => {
  const fileInputRef = useRef(null);

  const [errors, setErrors] = useState({});
  const [ssas, setSsas] = useState([]);
  const [circles, setCircles] = useState([]);
  const [selectedFile, setSelectedFile] = useState("");
  const [message, setmessage] = useState("");
  const [bulk, setBulk] = useState("");
  const [dupliccate, setDupliccate] = useState([]);
  const [showPopup1, setShowPopup1] = useState(false);
  const [showProcPopup, setShowProcPopup] = useState(false);

  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "");
  const gui_username = localStorage.getItem("username")?.replace(/"/g, "");
  const CircleName = localStorage.getItem("circleId")?.replace(/"/g, "");

  const [inputs, setInputs] = useState({
  
    username: gui_username,
    circleId: CircleName,
    ssaId: "",
    status:''
  });

  const [SimUrl, setSimurl] = useState("");
  const [DealerUrl, setDealerurl] = useState("");
  const [baseurlotp, setbaseurlotp] = useState("");

  // ✅ Fetch URLs (FIXED)
  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const sim = await getSimUrl();
        const dealer = await getDealerUrl();
        const otp = await getbaseurlotp();

        setSimurl(sim);
        setDealerurl(dealer);
        setbaseurlotp(otp);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUrls();
  }, []);

  // ✅ Fetch Circles
  useEffect(() => {
    if (!DealerUrl) return;

    const Fetchcircles = async () => {
      try {
        const res = await fetch(
          `${DealerUrl}/ctopup-dealer-api/getCirclesInfo?hrmsId=${hrmsId}`
        );
        const data = await res.json();

        if (data?.data) {
          setCircles(data.data);

          const matched = data.data.find(
            (c) => String(c.circleId) === String(CircleName)
          );

          if (matched) {
            setInputs((prev) => ({
              ...prev,
              circleId: matched.circleId
            }));
          }
        }
      } catch (err) {
        console.error(err);
      }
    };

    Fetchcircles();
  }, [DealerUrl]);

  // ✅ Fetch SSA based on circle
  useEffect(() => {
    if (!inputs.circleId || !baseurlotp) return;

    const fetchSsas = async () => {
      try {
        const res = await fetch(
          `${baseurlotp}/masterdata-db-api/ssas?circleId=${inputs.circleId}`
        );
        const data = await res.json();
        setSsas(data.data || []);
      } catch (err) {
        console.error(err);
      }
    };

    setInputs((prev) => ({ ...prev, ssaId: "" }));
    fetchSsas();
  }, [inputs.circleId, baseurlotp]);

  // ✅ File Change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const ext = file.name.split('.').pop().toLowerCase();

    if (ext !== "csv") {
      setSelectedFile("");
      setmessage("Only .CSV file allowed");
      return;
    }

    setSelectedFile(file);
    setmessage("");
    setErrors((prev) => ({ ...prev, selectedFile: "" }));
  };
  const handleStatusChange = (e) => {
  setInputs({
    ...inputs,
    status: e.target.value,
  });
};

  // ✅ Dropdown change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setInputs((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: value ? "" : `${name} is required`
    }));
  };

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = ["circleId", "ssaId"];
    const newErrors = {};

    requiredFields.forEach((key) => {
      if (!inputs[key]) {
        newErrors[key] = `${key} is required`;
      }
    });

    if (!selectedFile) {
      newErrors.selectedFile = "CSV file is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    Object.keys(inputs).forEach((key) => {
      formData.append(key, inputs[key]);
    });

    try {
      setShowProcPopup(true);

      const res = await fetch(`${SimUrl}/api/bsnl/upload`, {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      setBulk(data.message);
      setDupliccate(data.data?.duplicateNumbers || []);
      setShowPopup1(true);
    } catch (err) {
      console.error(err);
    } finally {
      setShowProcPopup(false);
    }
  };

  // ✅ Reset
  const handleOkPopup = () => {
    setShowPopup1(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setSelectedFile("");
    setInputs({
      hrmsId,
      username: gui_username,
      circleId: CircleName,
      ssaId: ""
    });
  };

  return (
    <div className="container mt-3">
      <h3 className="mt-3">Sim Inventory</h3>

      <form onSubmit={handleSubmit} className="card p-3 bg-light">

       <div className='row'>
  <div className=" col-4 mb-3">
          <label>Upload CSV *</label>
          <input
            type="file"
            accept=".csv"
            ref={fileInputRef}
            className="form-control"
            onChange={handleFileChange}
          />
          {errors.selectedFile && <p className="text-danger">{errors.selectedFile}</p>}
          {message && <p className="text-danger">{message}</p>}
        </div>

        {/* Circle */}
        <div className="col-4 mb-3">
          <label>Circle *</label>
          <select
            className="form-select"
            name="circleId"
            value={inputs.circleId}
            disabled
          >
            <option value="">Select Circle</option>
            {circles.map((c) => (
              <option key={c.circleId} value={c.circleId}>
                {c.circleName}
              </option>
            ))}
          </select>
        </div>

        {/* SSA */}
        <div className=" col-4 mb-3">
          <label>SSA *</label>
          <select
            className="form-select"
            name="ssaId"
            value={inputs.ssaId}
            onChange={handleChange}
          >
            <option value="">Select SSA</option>
            {ssas.map((s) => (
              <option key={s.ssaId} value={s.ssaId}>
                {s.ssaName}
              </option>
            ))}
          </select>
          {errors.ssaId && <p className="text-danger">{errors.ssaId}</p>}
        </div>
       </div>
        <div className='row'>
<div className='col-4 mb-3'>
<label className="form-label">Inventory Type</label>

<select
  className="form-control"
  name="status"
  value={inputs.status || ""}   // ✅ controlled
  onChange={handleStatusChange}
>
  <option value="" disabled>
    Select Inventory Type
  </option>
  <option value="Paired">Paired</option>
  <option value="UnPaired">UnPaired</option>
</select>
</div>
          
        </div>

<div className="d-flex justify-content-center mt-3">
  <button
    className="btn btn-primary px-5"
    disabled={showProcPopup}
    style={{ backgroundColor: '#fc692a', border: "none" }}
  >
    {showProcPopup ? "Uploading..." : "Upload"}
  </button>
</div>
      </form>

      {/* Success Popup */}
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
            <h5 className="fw-bold mb-2 text-dark">
              {bulk || "Processing Summary"}
            </h5>

            {Array.isArray(dupliccate) && dupliccate.length > 0 ? (
              <div className="mt-3 p-3 rounded-3 bg-light border border-light-subtle">
                <small className="text-secondary d-block mb-2 fw-semibold">
                  Duplicate Numbers ({dupliccate.length})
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
                      {typeof num === 'object' ? (num.number || num.phone || JSON.stringify(num)) : num}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              dupliccate && (
                <p className="mt-2 text-danger small font-monospace">
                  {String(dupliccate)}
                </p>
              )
            )}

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

      {/* Processing */}
      {showProcPopup && (
        <div className="popup">
          <div className="popup-content">
            <p>Processing...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Siminventory;