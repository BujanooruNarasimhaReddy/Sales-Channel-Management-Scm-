import React, { useState, useEffect } from "react";
import { getbaseurlotp, getReconcillationUrl } from "../../ConfigLoader";

function PostpaidPyroInReconcillation() {
  const [baseurlotp, setBaseurlotp] = useState("");
  const [reconUrl, setReconUrl] = useState("");

  const [zones, setZones] = useState([]);
  const [zone, setZone] = useState("");
  const [date, setDate] = useState("");

  const [pendingData, setPendingData] = useState([]);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
console.log(pendingData.length);
  /* ---------------- FETCH BASE URLS ---------------- */
  useEffect(() => {
    const fetchUrls = async () => {
      try {
        setBaseurlotp(await getbaseurlotp());
        setReconUrl(await getReconcillationUrl());
      } catch (error) {
        console.error("Error fetching URLs:", error);
      }
    };
    fetchUrls();
  }, []);

  /* ---------------- FETCH ZONES ---------------- */
  useEffect(() => {
    if (!baseurlotp) return;

    const fetchZones = async () => {
      try {
        const response = await fetch(
          `${baseurlotp}/masterdata-db-api/zones`
        );
        const data = await response.json();
        setZones(data?.data || []);
      } catch (error) {
        console.error("Error fetching zones:", error);
      }
    };

    fetchZones();
  }, [baseurlotp]);

  /* ---------------- HANDLERS ---------------- */
  const handleZoneChange = (e) => {
    setZone(e.target.value);
    setErrors((prev) => ({ ...prev, zone: "" }));
  };

  const today = new Date().toISOString().split("T")[0];

  const handleDateChange = (e) => {
    setDate(e.target.value);
    setErrors((prev) => ({ ...prev, date: "" }));
  };

  /* ---------------- VALIDATION ---------------- */
  const validateForm = () => {
    const newErrors = {};
    if (!zone) newErrors.zone = "Zone is required";
    if (!date) newErrors.date = "Date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (e) => {
    const OPTIONS = {

    }
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await fetch(
        `${reconUrl}/ctopup-reconciliation-api/postpaid/reconciliation-report?zone=${zone}&date=${date}`
        
      );
      const data = await response.json();

      setMessage(data?.message || "");

      if (data.statusCode === 2000) {
          const normalizedData = data.data
    ? [data.data]   // 👈 wrap object into array
    : [];

  setPendingData(normalizedData);

      } else {
        setPendingData([]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="container">
      <div className="head mt-3">
        <h3>Postpaid Pyro / IN Reconciliation</h3>
      </div>

      <div className="card" style={{ background: "lightgray" }}>
        <form onSubmit={handleSubmit}>
          <div className="row m-2 mt-3">
            <label className="col-lg-4 form-label">
              Select Zone <span style={{ color: "#fc692a" }}>*</span>
              <select
                className="form-select"
                value={zone}
                onChange={handleZoneChange}
              >
                <option value="">Select Zone</option>
                {zones.map((z) => (
                  <option key={z.zoneId} value={z.zoneName}>
                    {z.zoneName}
                  </option>
                ))}
              </select>
              {errors.zone && (
                <p style={{ color: "#fc692a" }}>{errors.zone}</p>
              )}
            </label>

            <label className="col-lg-3 form-label">
              Date <span style={{ color: "#fc692a" }}>*</span>
              <input
                className="form-control"
                type="date"
                value={date}
                max={today}
                onChange={handleDateChange}
              />
              {errors.date && (
                <p style={{ color: "#fc692a" }}>{errors.date}</p>
              )}
            </label>
              <div className="col-2 mt-4 ms-4">
              <button
                className="btn text-white"
                style={{ backgroundColor: "#fc692a" }}
                type="submit"
              >
                Search
              </button>
           
          </div>
          </div>

         
          
        </form>

        {/* ---------------- TABLE ---------------- */}
        {pendingData.length > 0 && (
          <div className="scrollbar-visible  mt-3 p-3 " style={{ width: "100%", overflowX: "scroll" }}>
            <table className="table table-bordered" >
              <thead>
                <tr>
                  <th>ID</th>
                  <th>billingMatchedAmount</th>
                  <th>billingNotMatchedAmount</th>
                  <th>pyroMatchedAmount</th>
                  <th>tbillingSRecords</th>
                  <th>tbillingSRecordsMatched</th>
                  <th>reconciliationDate</th>
                  <th>tbillingSRecordsNotM</th>
                  <th>tfrecordsPyroMBilling</th>
                  <th>tgsmFailedRecords</th>
                  <th>tpgsmRecords</th>
                  <th>tpsgsmRecords</th>
                  <th>tpsrecordsNotM</th>
                </tr>
              </thead>
              <tbody>
                {pendingData.map((item, index) => (
                  <tr key={index}>
                    <td>{item.id ?? "-"}</td>
                    <td>{item.billingMatchedAmount ?? "-"}</td>
                    <td>{item.billingNotMatchedAmount ?? "-"}</td>
                    <td>{item.pyroMatchedAmount ?? "-"}</td>
                    <td>{item.tbillingSRecords ?? "-"}</td>
                    <td>{item.tbillingSRecordsMatched ?? "-"}</td>
                    <td>{item.datetime ?? "-"}</td>
                    <td>{item.tbillingSRecordsNotM ?? "-"}</td>
                    <td>{item.tfrecordsPyroMBilling ?? "-"}</td>
                    <td>{item.tgsmFailedRecords ?? "-"}</td>
                    <td>{item.tpgsmRecords ?? "-"}</td>
                    <td>{item.tpsgsmRecords ?? "-"}</td>
                      <td>{item.tpsrecordsNotM ?? "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* {message && <p className="m-3">{message}</p>} */}
      </div>
    </div>
  );
}

export default PostpaidPyroInReconcillation;
