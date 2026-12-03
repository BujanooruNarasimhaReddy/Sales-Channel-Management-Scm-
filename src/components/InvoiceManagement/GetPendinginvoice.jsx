import React, { useEffect, useState } from "react";
import { getDeffered } from "../../ConfigLoader";
import "../InvoiceManagement/Differ.css";
import MessagePopup from "../common/MessagePopup";
import { val, rs } from "../common/displayValue";

function GetPendinginvoice() {
  const [showPopup, setShowPopup] = useState(false);
  const [invoiceGenerated, setInvoiceGenerated] = useState("");
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState("");
  const [alertPopupType, setAlertPopupType] = useState("success");
  const [errors, setErrors] = useState({});
  const [months, setMonths] = useState([]);
  const [franchise, setFranchise] = useState([]);
  const [cats, setCats] = useState([]);
  const [remarks, setRemarks] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedFranchise, setSelectedFranchise] = useState("");
  const [selectedcat, setSelectedCat] = useState("");

  const [workflow, setworkflow] = useState("");

  const [differurl, setDifferurl] = useState("");
  const [loading, setLoading] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);
  const [Insideinvoice, setInsideinvoice] = useState(null);

  const resetForm = () => {
    setSelectedMonth("");
    setSelectedFranchise("");
    setSelectedCat("");
    setRemarks("");
    setSelectedIds([]);
    setInvoiceData(null);
    setInsideinvoice(null);
    setErrors({});
    setworkflow("");
    setMonths([]);
    setFranchise([]);
  };

  const Ssaid = localStorage.getItem("ssaId")?.replace(/"/g, "") || "";
  const hrmsId = localStorage.getItem("hrmsid")?.replace(/"/g, "") || "";
  const username = localStorage.getItem("username")?.replace(/"/g, "") || "";

  useEffect(() => {
    const fetchDealerUrl = async () => {
      try {
        const url = await getDeffered();
        setDifferurl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
    fetchDealerUrl();
  }, []);

  useEffect(() => {
    if (!differurl) return;
    fetchCategory();
  }, [differurl]);

  const fetchPendingMonths = async (selectedcat) => {
    try {
      const response = await fetch(
        `${differurl}/api/v1/ssa/pending-months?ssaId=${Ssaid}&categoryId=${selectedcat}`
      );
      const data = await response.json();
      setMonths(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching months:", error);
    }
  };

  const fetchCategory = async () => {
    try {
      const response = await fetch(
        `${differurl}/api/v1/ssa/categories?ssaId=${Ssaid}`
      );
      const data = await response.json();
      setCats(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handlecatchange = (e) => {
    const value = e.target.value;
    setSelectedCat(value);
    setSelectedMonth("");
    setSelectedFranchise("");

    if (value) {
      fetchPendingMonths(value);
    } else {
      setMonths([]);
      setFranchise([]);
    }

    setErrors((prev) => ({
      ...prev,
      selectedcat: "",
    }));
  };

  const HandlemonthChange = (e) => {
    const value = e.target.value;
    setSelectedMonth(value);

    if (value) {
      fetchPendingFranchise(value, selectedcat);
    } else {
      setFranchise([]);
      setSelectedFranchise("");
    }
  };

  const handleLinkclick = async (workflowId, franchiseMsisdn) => {
    try {
      setLoading(true);
      const response = await fetch(
        `${differurl}/ssa/reviews/${workflowId}/details/${franchiseMsisdn}`,
        { method: "GET" }
      );
      const deData = await response.json();

      if (response.ok) {
        const dataArray = Array.isArray(deData) ? deData : [deData];
        setInsideinvoice(dataArray);
      } else {
        setInvoiceGenerated(deData.message);
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setShowPopup(true);
      setInvoiceGenerated("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const fetchPendingFranchise = async (selectedMonth, selectedcat) => {
    try {
      const response = await fetch(
        `${differurl}/api/v1/ssa/pending-franchises?ssaId=${Ssaid}&month=${selectedMonth}&categoryId=${selectedcat}`
      );
      const data = await response.json();
      setFranchise(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching franchises:", error);
    }
  };

  const handleCheckboxChange = (contributor, contributorsList) => {
    const allIds = contributorsList.map((c) => c.summaryId);

    if (contributor.entityRole === "FRANCHISE") {
      const allSelected = allIds.every((id) => selectedIds.includes(id));
      if (allSelected) {
        setSelectedIds([]);
      } else {
        setSelectedIds(allIds);
      }
      return;
    }

    let updatedIds;
    if (selectedIds.includes(contributor.summaryId)) {
      updatedIds = selectedIds.filter((id) => id !== contributor.summaryId);
    } else {
      updatedIds = [...selectedIds, contributor.summaryId];
    }

    const nonFranchiseIds = contributorsList
      .filter((c) => c.entityRole !== "FRANCHISE")
      .map((c) => c.summaryId);

    const allChildrenSelected = nonFranchiseIds.every((id) =>
      updatedIds.includes(id)
    );

    const franchiseEntity = contributorsList.find(
      (c) => c.entityRole === "FRANCHISE"
    );

    if (franchiseEntity) {
      if (allChildrenSelected) {
        updatedIds = [...new Set([...updatedIds, franchiseEntity.summaryId])];
      } else {
        updatedIds = updatedIds.filter((id) => id !== franchiseEntity.summaryId);
      }
    }

    setSelectedIds(updatedIds);
  };

  const Billapproval = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${differurl}/ssa/reviews/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "APPROVED",
          remarks: remarks,
          franchiseMsisdn: selectedFranchise,
          ssaId: parseInt(Ssaid),
          month: selectedMonth,
          categoryId: selectedcat,
          summaryIds: selectedIds,
          initialSsaUserHrmsId: hrmsId,
          initialSsaUsername: username
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setAlertPopupMsg(data.message);
        setAlertPopupType("success");
        setShowAlertPopup(true);
        resetForm();
      } else {
        setAlertPopupMsg(data.message);
        setAlertPopupType("error");
        setShowAlertPopup(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setAlertPopupMsg("Server error");
      setAlertPopupType("error");
      setShowAlertPopup(true);
    } finally {
      setLoading(false);
    }
  };

  const Totalapproval = async () => {
    if (!workflow) {
      setAlertPopupMsg("Workflow ID not found");
      setAlertPopupType("warning");
      setShowAlertPopup(true);
      return;
    }
    try {
      setLoading(true);
      const response = await fetch(`${differurl}/ssa/reviews/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "APPROVED",
          remarks: remarks,
          franchiseMsisdn: selectedFranchise,
          ssaId: parseInt(Ssaid),
          month: selectedMonth,
          categoryId: selectedcat,
          summaryIds:
            selectedIds.length > 0
              ? selectedIds
              : invoiceData?.flatMap((wf) =>
                  wf.contributors?.map((c) => c.summaryId) || []
                ),
          initialSsaUserHrmsId: hrmsId,
          initialSsaUsername: username
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setAlertPopupMsg(data.message);
        setAlertPopupType("success");
        setShowAlertPopup(true);
        resetForm();
      } else {
        setAlertPopupMsg(data.message);
        setAlertPopupType("error");
        setShowAlertPopup(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setAlertPopupMsg("Server error");
      setAlertPopupType("error");
      setShowAlertPopup(true);
    } finally {
      setLoading(false);
    }
  };

  const handleButtonClick = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!selectedcat) newErrors.selectedcat = "Category is required";
    if (!selectedMonth) newErrors.selectedMonth = "Month is required";
    if (!selectedFranchise) newErrors.selectedFranchise = "Franchise is required";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      setInvoiceData([]);
      setInsideinvoice([]);
      return;
    }
    setErrors({});

    try {
      setLoading(true);

      const response = await fetch(
        `${differurl}/ssa/reviews?commissionMonth=${selectedMonth}&ssaId=${Ssaid}&franchiseMsisdn=${selectedFranchise}&categoryId=${selectedcat}`,
        { method: "GET" }
      );

      const deData = await response.json();

      if (response.ok) {
        const dataArray = Array.isArray(deData) ? deData : [deData];
        setInvoiceData(dataArray);

        if (dataArray.length > 0) {
          const wfId = dataArray[0].workflowId ?? dataArray[0].id ?? "";
          if (!wfId) console.error("No workflow ID in response:", dataArray[0]);
          setworkflow(wfId);
        }
      } else {
        setInvoiceGenerated(deData.message);
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setShowPopup(true);
      setInvoiceGenerated("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setInvoiceGenerated("");
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>Deferred Commission Bill Approval</h3>
      </div>

      <div
        className="card p-4"
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
        }}
      >
        <form onSubmit={handleButtonClick}>
          <div className="row mb-3">
            <div className="col-md-4 mb-3">
              <label className="form-label fw-bold">
                Select Category <span style={{ color: "#FE7235" }}>*</span>
              </label>
              <select
                className="form-select"
                value={selectedcat}
                onChange={handlecatchange}
              >
                <option value="">Select Category</option>
                {cats?.length > 0 ? (
                  cats.map((item) => (
                    <option key={item.categoryId} value={item.categoryId}>
                      {item.categoryShortname}
                    </option>
                  ))
                ) : (
                  <option disabled>No Category</option>
                )}
              </select>
              {errors.selectedcat && (
                <p style={{ color: "#fc692a" }}>{errors.selectedcat}</p>
              )}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label fw-bold">
                Select Month <span style={{ color: "#FE7235" }}>*</span>
              </label>
              <select
                className="form-select"
                value={selectedMonth}
                onChange={(e) => {
                  HandlemonthChange(e);
                  setErrors((prev) => ({ ...prev, selectedMonth: "" }));
                }}
              >
                <option value="">Select Month</option>
                {months?.length > 0 ? (
                  months.map((item, index) => (
                    <option key={index} value={item}>
                      {item}
                    </option>
                  ))
                ) : (
                  <option disabled>No Pending Months</option>
                )}
              </select>
              {errors.selectedMonth && (
                <p style={{ color: "#fc692a" }}>{errors.selectedMonth}</p>
              )}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label fw-bold">
                Select Franchise <span style={{ color: "#FE7235" }}>*</span>
              </label>
              <select
                className="form-select"
                value={selectedFranchise}
                onChange={(e) => {
                  setSelectedFranchise(e.target.value);
                  setErrors((prev) => ({ ...prev, selectedFranchise: "" }));
                }}
              >
                <option value="">Select Franchise</option>
                {franchise?.length > 0 ? (
                  franchise.map((item, index) => (
                    <option key={index} value={item.msisdn}>
                      {item.name} - {item.msisdn}
                    </option>
                  ))
                ) : (
                  <option disabled>No Franchise</option>
                )}
              </select>
              {errors.selectedFranchise && (
                <p style={{ color: "#fc692a" }}>{errors.selectedFranchise}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="btn text-white"
            style={{
              backgroundColor: "#FE7235",
              minWidth: "120px",
            }}
            disabled={loading || Boolean(Insideinvoice)}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>
      </div>

      {showPopup && (
        <div className="popup">
          <div className="popup-content p-4 text-center">
            <p className="mb-4">{invoiceGenerated}</p>
            <center>
              <button
                className="btn text-white"
                style={{ backgroundColor: "#FE7235" }}
                onClick={handleClosePopup}
              >
                OK
              </button>
            </center>
          </div>
        </div>
      )}

      {/* MAIN INVOICE BREAKDOWN TABLE */}
      {invoiceData && invoiceData.length > 0 && !Insideinvoice?.length ? (
        invoiceData.map((wf, index) => (
          <div
            className="card shadow-sm mb-5 mt-3 border-0 bg-white"
            key={index}
            style={{ borderRadius: "16px" }}
          >
            <div className="card-header bg-white pt-4 px-4 d-flex justify-content-between align-items-center border-bottom-0">
              <div>
                <span className="text-uppercase text-muted tracking-wider small fw-bold">
                  Invoice / Statement
                </span>
                <h3 className="text-dark fw-bold mt-1">
                  Month: <span className="text-primary">{wf.elgMonth}</span>
                </h3>
              </div>
            </div>

            <div className="card-body px-4 pb-4">
              <div className="row g-3 p-4 bg-light rounded-4 mb-4 border align-items-center">
                <div className="col-md-6 border-end">
                  <h6 className="text-muted text-uppercase fw-bold small mb-3">
                    Franchise Details
                  </h6>
                  <h5 className="fw-bold text-dark mb-1">{wf.franchiseName}</h5>
                  <p className="text-muted mb-0">
                    <span className="fw-semibold">MSISDN:</span> {wf.franchiseMsisdn}
                  </p>
                </div>
                <div className="col-md-6 ps-md-4">
                  <h6 className="text-muted text-uppercase fw-bold small mb-3">
                    Quick Actions
                  </h6>
                  <button
                    className="btn btn-success btn-md px-4 py-2 fw-semibold rounded-3 shadow-sm d-flex align-items-center"
                    onClick={Totalapproval}
                  >
                    <span className="me-2">✓</span> Approve Entire Invoice
                  </button>
                </div>
              </div>

              <h6 className="text-muted text-uppercase fw-bold small mb-3 tracking-wide">
                Contributors Breakdown
              </h6>

              {/* RESPONSIVE TABLE CONTAINER */}
              <div className="table-responsive rounded-3 border" style={{ width: "100%", overflowX: "auto" }}>
                <table className="table table-striped table-hover align-middle mb-0 defer-table" style={{ minWidth: "1100px" }}>
                  <thead className="table-light">
                    <tr>
                      <th className="ps-3" style={{ width: "60px" }}>Select</th>
                      <th className="text-nowrap">Bill Number</th>
                      <th className="text-nowrap">Entity / Contributor</th>
                      <th className="text-nowrap">MSISDN</th>
                      <th className="text-nowrap">Role</th>
                      <th className="text-nowrap text-end">Actual Amount</th>
                      <th className="text-nowrap text-end">Recovery Amount</th>
                      <th className="text-nowrap text-end">Gross Amount</th>
                      <th className="text-nowrap ">TDS</th>
                      <th className="text-nowrap text-end">Commission Amount</th>
                      <th className="text-nowrap text-center">View Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wf.contributors?.map((contributors, idx) => (
                      <tr key={idx}>
                        <td className="ps-3 text-center">
                          <input
                            type="checkbox"
                            className="form-check-input border-secondary custom-checkbox"
                            style={{ transform: "scale(1.15)", cursor: "pointer" }}
                            checked={selectedIds.includes(contributors.summaryId)}
                            onChange={() =>
                              handleCheckboxChange(contributors, wf.contributors)
                            }
                          />
                        </td>
                        <td>
                          {contributors.billNo}
                        </td>
                        <td>
                          <div
                            className="text-truncate text-dark"
                            style={{ maxWidth: "200px" }}
                            title={`${contributors.entityName} (${contributors.dealerCode})`}
                          >
                            {contributors.entityName} ({contributors.dealerCode})
                          </div>
                        </td>
                        <td>{contributors.entityMsisdn}</td>
                        <td>
                          <span
                            className={`badge ${
                              contributors.entityRole === "FRANCHISE"
                                ? "bg-warning text-dark"
                                : contributors.entityRole === "SUB"
                                ? "bg-secondary"
                                : "bg-dark"
                            } px-2.5 py-1.5 rounded-2`}
                          >
                            {contributors.entityRole}
                          </span>
                        </td>
                        <td className="col-amount text-dark pe-3">
                          {rs(contributors.commissionAmount)}
                        </td>
                        <td className="col-amount text-dark pe-3">₹0</td>
                        <td className="col-amount text-dark pe-3">
                          {rs(contributors.grossAmount)}
                        </td>
                        <td className="col-amount text-dark pe-3">
                          {rs(contributors.tdsAmount)}
                        </td>
                        <td className="col-amount text-dark pe-3">
                          {rs(contributors.commAmount)}
                        </td>
                        <td className="text-center">
                          <button
                            type="button"
                            className="btn btn-link p-0 text-decoration-none"
                            onClick={() =>
                              handleLinkclick(wf.workflowId, contributors.entityMsisdn)
                            }
                          >
                            Click Here
                          </button>
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan="11" className="p-3">
                        <label className="form-label fw-bold">Enter your Remarks</label>
                        <textarea
                          className="form-control"
                          value={remarks}
                          onChange={(e) => setRemarks(e.target.value)}
                          rows="3"
                          placeholder="Enter customer remarks"
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="text-center mt-4 pt-3 border-top">
                <button
                  type="button"
                  className="btn text-white fw-bold shadow-sm px-5 py-2.5"
                  style={{
                    backgroundColor: "#FE7235",
                    minWidth: "180px",
                    borderRadius: "12px",
                    fontSize: "15px"
                  }}
                  onClick={Billapproval}
                  disabled={loading || selectedIds.length === 0}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Submitting Selections...
                    </>
                  ) : (
                    "Submit Selected Items"
                  )}
                </button>
              </div>
            </div>
          </div>
        ))
      ) : invoiceGenerated && !showPopup ? (
        <div className="alert alert-danger shadow-sm rounded-3">
          <p className="mb-0 fw-medium">{invoiceGenerated}</p>
        </div>
      ) : null}

      {/* DRILL-DOWN INVOICE DETAILS TABLE */}
      {Insideinvoice && Insideinvoice.length > 0 ? (
        <div>
          <button
            className="btn btn-outline-secondary btn-sm mb-3 mt-3 fw-semibold"
            onClick={() => setInsideinvoice(null)}
          >
            ← Back to Invoice
          </button>
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden my-4">
            <div className="table-responsive" style={{ maxHeight: "500px", overflowY: "auto" }}>
              <table className="table table-hover align-middle mb-0 defer-table" style={{ minWidth: "1200px" }}>
                <thead className="table-dark sticky-top" style={{ zIndex: 1 }}>
                  <tr>
                    <th className="py-3 px-3">Dealer Code</th>
                    <th className="py-3 px-3">GSM Number</th>
                    <th className="py-3 px-3">SIM Number</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3 text-end">Denomination</th>
                    <th className="py-3 px-3 text-end">Commission</th>
                    <th className="py-3 px-3">Franchisee Code</th>
                    <th className="py-3 px-3">Activation Month</th>
                    <th className="py-3 px-3">CAF Type</th>
                    <th className="py-3 px-3">Eligible Month</th>
                    <th className="py-3 px-4">Commission Type</th>
                  </tr>
                </thead>
                <tbody>
                  {Insideinvoice.map((item, index) => (
                    <tr key={index} className="border-bottom border-light">
                      <td className="py-3 px-3">
                        <div
                          className="text-truncate text-dark"
                          style={{ maxWidth: "160px" }}
                          title={item.dealerCode}
                        >
                          {item.dealerCode}
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div
                          className="text-truncate"
                          style={{ maxWidth: "130px" }}
                          title={item.gsmNumber}
                        >
                          {item.gsmNumber}
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div
                          className="text-truncate"
                          style={{ maxWidth: "150px" }}
                          title={item.simNumber}
                        >
                          {item.simNumber}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-nowrap">
                        <span className="badge bg-light text-dark border px-2.5 py-1.5 rounded-pill">
                          {val(item.category)}
                        </span>
                      </td>
                      <td className="col-amount py-3 px-3 pe-3 text-dark">
                        {rs(item.denomination)}
                      </td>
                      <td className="col-amount py-3 px-3 pe-3 text-dark">
                        {rs(item.calculatedComm)}
                      </td>
                      <td className="py-3 px-3">
                        <div
                          className="text-truncate"
                          style={{ maxWidth: "150px" }}
                          title={item.franchiseDealerCode}
                        >
                          {item.franchiseDealerCode}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-nowrap">{item.activationMonth}</td>
                      <td className="py-3 px-3 text-nowrap">{item.cafType}</td>
                      <td className="py-3 px-3 text-nowrap">{item.elgMonth}</td>
                      <td className="py-3 px-4 text-nowrap">
                        <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-1 rounded">
                          {item.commType}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : invoiceGenerated && !showPopup ? (
        <div
          className="alert alert-danger border-0 shadow-sm rounded-3 d-flex align-items-center p-3"
          role="alert"
        >
          <svg
            className="bi flex-shrink-0 me-2"
            width="24"
            height="24"
            role="img"
            aria-label="Danger:"
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
          </svg>
          <div className="mb-0 fw-medium">{invoiceGenerated}</div>
        </div>
      ) : null}

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={() => {
          setShowAlertPopup(false);
          resetForm();
          window.location.reload();
        }}
      />
    </div>
  );
}

export default GetPendinginvoice;
